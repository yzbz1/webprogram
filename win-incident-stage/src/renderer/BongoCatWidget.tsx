import { useEffect, useMemo, useRef, useState } from 'react'
import type { InputActivityEvent, TodoItem } from '../shared/types.ts'
import { CheckIcon, CloseIcon, PlusIcon, TrashIcon } from './icons.tsx'
import { SELECTABLE_KURO_CATS } from './kurocat/builtinCats.ts'
import { KuroCatEngine } from './kurocat/catEngine.ts'
import { castDuration, isCastSkin } from './kurocat/handoverLite/cast.ts'
import { prepareActorScene, type ActorScene } from './kurocat/handoverLite/scene.ts'

interface BongoCatWidgetProps {
  readonly todos: readonly TodoItem[]
  readonly todoIntervalMinutes: number
  readonly playerVisible: boolean
  readonly stageOpen: boolean
  readonly selectedTodoIndex: number
  readonly previewSignal: number
  readonly catSkin: string
  readonly resolvedTheme: 'light' | 'dark'
  readonly onChangeCatSkin: (skinId: string) => void
  readonly onSelectTodoIndex: (idx: number) => void
  readonly onToggleStage: () => void
}

interface HoloTodoStageCardProps {
  readonly todos: readonly TodoItem[]
  readonly todoIntervalMinutes: number
  readonly selectedTodoIndex: number
  readonly onSelectTodoIndex: (idx: number) => void
  readonly onUpdateTodos: (nextTodos: TodoItem[], nextInterval?: number) => void
  readonly onClose: () => void
}

const ROTATE_MS = 6000
const HANDOVER_STAGE_W = 1536
const HANDOVER_STAGE_H = 592
const HANDOVER_SCALE = 0.5

function resolveKuroCatSkin(skinId: string) {
  return SELECTABLE_KURO_CATS.find(s => s.id === skinId) ?? SELECTABLE_KURO_CATS[0]
}

export function BongoCatWidget({
  todos,
  todoIntervalMinutes,
  playerVisible,
  stageOpen,
  selectedTodoIndex,
  previewSignal,
  catSkin,
  resolvedTheme,
  onChangeCatSkin,
  onSelectTodoIndex,
  onToggleStage,
}: BongoCatWidgetProps) {
  const [cardHovered, setCardHovered] = useState(false)
  const [holoPulse, setHoloPulse] = useState(false)

  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const handoverCanvasRef = useRef<HTMLCanvasElement | null>(null)
  const engineRef = useRef<KuroCatEngine | null>(null)
  const prevSkinIdRef = useRef<string>(resolveKuroCatSkin(catSkin).id)
  const handoverSeqRef = useRef(0)
  const pulseTimerRef = useRef<number | null>(null)

  const pendingTodos = useMemo(() => todos.filter(t => !t.done), [todos])
  const pendingCount = pendingTodos.length

  // Mount KuroCat Canvas 2D engine & bind global Win32 key/mouse tracking
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const engine = new KuroCatEngine(canvas, { embedded: true })
    engineRef.current = engine
    engine.setFpsCap(60)
    engine.setEyeGazeMode('screen')
    engine.setMouseVisible(true)
    engine.setKeyboardConfig('65', 'viewer', resolvedTheme === 'light')
    const initialSkin = resolveKuroCatSkin(catSkin)
    prevSkinIdRef.current = initialSkin.id
    engine.setCatAppearance(initialSkin.id, initialSkin)
    engine.resize()
    engine.start()

    const offInput = window.stageApi.onInputActivity((evt: InputActivityEvent) => {
      switch (evt.type) {
        case 'keyDown':
          engine.onKeyDown(evt.vk, evt.repeat)
          break
        case 'keyUp':
          engine.onKeyUp(evt.vk)
          break
        case 'mouseDown':
          engine.onMouseDown(evt.button)
          break
        case 'mouseUp':
          engine.onMouseUp(evt.button)
          break
        case 'mouse':
          engine.onGlobalMouseMove(evt.nx, evt.ny)
          break
      }
    })

    return () => {
      offInput()
      handoverSeqRef.current += 1
      engine.setHideCatForHandover(false)
      engine.stop()
      engine.releaseCachedResources()
      if (engineRef.current === engine) {
        engineRef.current = null
      }
      if (pulseTimerRef.current !== null) {
        window.clearTimeout(pulseTimerRef.current)
        pulseTimerRef.current = null
      }
    }
  }, [])

  // Play KuroCat's two-cat shift-change handover animation when switching skins
  useEffect(() => {
    const engine = engineRef.current
    if (!engine) return
    const nextSkin = resolveKuroCatSkin(catSkin)
    const fromId = prevSkinIdRef.current
    const toId = nextSkin.id
    if (fromId === toId) return
    prevSkinIdRef.current = toId

    const prevSkin = resolveKuroCatSkin(fromId)
    if (!isCastSkin(prevSkin) || !isCastSkin(nextSkin)) {
      engine.setHideCatForHandover(false)
      engine.setCatAppearance(nextSkin.id, nextSkin)
      return
    }

    const seq = ++handoverSeqRef.current
    let cancelled = false
    let rafId = 0
    let scene: ActorScene | null = null

    const cleanupOverlay = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId)
        rafId = 0
      }
      const hc = handoverCanvasRef.current
      if (hc) {
        const ctx = hc.getContext('2d')
        if (ctx) {
          ctx.setTransform(1, 0, 0, 1, 0, 0)
          ctx.clearRect(0, 0, hc.width, hc.height)
        }
        hc.style.display = 'none'
      }
      if (scene) {
        scene.dispose()
        scene = null
      }
    }

    void prepareActorScene(prevSkin.id, nextSkin.id, undefined, () => cancelled || handoverSeqRef.current !== seq)
      .then((prepared) => {
        if (cancelled || handoverSeqRef.current !== seq) {
          prepared.dispose()
          return
        }
        scene = prepared
        const hc = handoverCanvasRef.current
        if (!hc) {
          engine.setHideCatForHandover(false)
          engine.setCatAppearance(nextSkin.id, nextSkin)
          cleanupOverlay()
          return
        }
        hc.width = Math.ceil(HANDOVER_STAGE_W * HANDOVER_SCALE)
        hc.height = Math.ceil(HANDOVER_STAGE_H * HANDOVER_SCALE)
        hc.style.display = 'block'
        const ctx = hc.getContext('2d')
        if (!ctx) {
          engine.setHideCatForHandover(false)
          engine.setCatAppearance(nextSkin.id, nextSkin)
          cleanupOverlay()
          return
        }

        engine.setHideCatForHandover(true)
        const startAt = performance.now()
        const tick = (now: number) => {
          if (cancelled || handoverSeqRef.current !== seq || !scene) {
            cleanupOverlay()
            return
          }
          const elapsed = (now - startAt) / 1000
          if (elapsed >= castDuration) {
            cleanupOverlay()
            engine.setCatAppearance(nextSkin.id, nextSkin)
            engine.setHideCatForHandover(false)
            return
          }
          ctx.setTransform(HANDOVER_SCALE, 0, 0, HANDOVER_SCALE, 0, 0)
          ctx.clearRect(0, 0, HANDOVER_STAGE_W, HANDOVER_STAGE_H)
          scene.pumpWarmup?.(2)
          scene.paintCats(ctx, elapsed)
          rafId = window.requestAnimationFrame(tick)
        }
        rafId = window.requestAnimationFrame(tick)
      })
      .catch((err) => {
        console.warn('[KuroCat] Handover failed:', err)
        if (!cancelled && handoverSeqRef.current === seq) {
          cleanupOverlay()
          engine.setCatAppearance(nextSkin.id, nextSkin)
          engine.setHideCatForHandover(false)
        }
      })

    return () => {
      cancelled = true
      cleanupOverlay()
    }
  }, [catSkin])

  // Sync keyboard theme finish (white vs dark) with app theme
  useEffect(() => {
    const engine = engineRef.current
    if (!engine) return
    engine.setKeyboardConfig('65', 'viewer', resolvedTheme === 'light')
  }, [resolvedTheme])

  const triggerHoloFlash = () => {
    setHoloPulse(true)
    if (pulseTimerRef.current !== null) window.clearTimeout(pulseTimerRef.current)
    pulseTimerRef.current = window.setTimeout(() => {
      setHoloPulse(false)
      pulseTimerRef.current = null
    }, 3200)
  }

  // Hourly auto-rotate highlight across pending todos
  useEffect(() => {
    if (todoIntervalMinutes <= 0 || pendingCount === 0) return
    const ms = todoIntervalMinutes * 60_000
    const timer = window.setInterval(() => {
      onSelectTodoIndex((selectedTodoIndex + 1) % pendingCount)
      triggerHoloFlash()
    }, ms)
    return () => window.clearInterval(timer)
  }, [todoIntervalMinutes, pendingCount, selectedTodoIndex, onSelectTodoIndex])

  // Gentle rotation when user triggers preview from settings
  useEffect(() => {
    if (previewSignal <= 0) return
    triggerHoloFlash()
    if (pendingCount > 1) {
      const rot = window.setInterval(() => {
        onSelectTodoIndex((selectedTodoIndex + 1) % pendingCount)
      }, ROTATE_MS)
      const stop = window.setTimeout(() => window.clearInterval(rot), ROTATE_MS * 2)
      return () => {
        window.clearInterval(rot)
        window.clearTimeout(stop)
      }
    }
  }, [previewSignal, pendingCount, selectedTodoIndex, onSelectTodoIndex])

  const safeIdx = pendingCount > 0 ? selectedTodoIndex % pendingCount : 0
  const currentTodo = pendingTodos[safeIdx] ?? null
  const activeSkin = resolveKuroCatSkin(catSkin)

  return (
    <div className="stg-cat-dock" data-player={playerVisible ? 'true' : 'false'}>
      {/* Stage-Manager Holographic Mini Todo Card right above KuroCat */}
      <div className="stg-holo-rail">
        <div
          className="stg-holo-mini-card"
          role="button"
          tabIndex={0}
          data-interactive="true"
          data-active={stageOpen ? 'true' : undefined}
          data-hovered={cardHovered ? 'true' : undefined}
          data-pulse={holoPulse ? 'true' : undefined}
          title={currentTodo ? `待办 (${safeIdx + 1}/${pendingCount}): ${currentTodo.text}\n点击展开全息待办面板` : '点击添加或管理待办事项'}
          onMouseEnter={() => setCardHovered(true)}
          onMouseLeave={() => setCardHovered(false)}
          onClick={onToggleStage}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              onToggleStage()
            }
          }}
        >
          <span className="stg-holo-corner-badge">
            {pendingCount > 0 ? pendingCount : '0'}
          </span>

          <div className="stg-holo-mini-top">
            <span className="stg-holo-mini-tag">
              {pendingCount > 0 ? `待办 ${safeIdx + 1}/${pendingCount}` : '待办清单'}
            </span>
            <span className="stg-holo-mini-dot" />
          </div>

          <div className="stg-holo-mini-preview">
            {currentTodo ? currentTodo.text : '全部完成 · 点击管理待办'}
          </div>
        </div>
      </div>

      {/* KuroCat (qianyiai/KuroCat, MIT) Canvas 2D Companion + Two-Cat Handover Stage */}
      <button
        type="button"
        className="stg-cat-trigger"
        data-interactive="true"
        title={`KuroCat (${activeSkin.emoji ?? '🐱'} ${activeSkin.name}) · 左键展开待办，右键换猫（含交接动画）`}
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect()
          engineRef.current?.onWindowCursor(e.clientX - rect.left, e.clientY - rect.top, true)
        }}
        onPointerLeave={() => {
          engineRef.current?.onWindowCursor(0, 0, false)
        }}
        onClick={(e) => {
          engineRef.current?.onCatTapAtClientPoint(e.clientX, e.clientY)
          onToggleStage()
        }}
        onContextMenu={(e) => {
          e.preventDefault()
          const idx = SELECTABLE_KURO_CATS.findIndex(s => s.id === activeSkin.id)
          const next = SELECTABLE_KURO_CATS[(idx + 1) % SELECTABLE_KURO_CATS.length]
          onChangeCatSkin(next.id)
        }}
      >
        <canvas ref={handoverCanvasRef} className="stg-kurocat-handover" />
        <canvas ref={canvasRef} className="stg-kurocat-canvas" />
      </button>
    </div>
  )
}

export function HoloTodoStageCard({
  todos,
  todoIntervalMinutes,
  selectedTodoIndex,
  onSelectTodoIndex,
  onUpdateTodos,
  onClose,
}: HoloTodoStageCardProps) {
  const [newTodoText, setNewTodoText] = useState('')
  const pendingCount = useMemo(() => todos.filter(t => !t.done).length, [todos])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  const handleAdd = () => {
    const trimmed = newTodoText.trim()
    if (!trimmed) return
    onUpdateTodos([
      ...todos,
      { id: `todo-${Date.now().toString(36)}`, text: trimmed.slice(0, 120), done: false },
    ])
    setNewTodoText('')
  }

  let pendingCursor = -1

  return (
    <div className="stg-holo-stage-card" data-interactive="true">
      <div className="stg-holo-scanlines" aria-hidden="true" />

      <div className="stg-holo-stage-head">
        <span className="stg-holo-chip">HOLO</span>
        <span className="stg-holo-stage-title">
          待办全息屏幕 · 未完成 {pendingCount}/{todos.length}
        </span>
        <button
          type="button"
          className="stg-icon-btn"
          title="收起全息待办屏幕"
          onClick={onClose}
        >
          <CloseIcon />
        </button>
      </div>

      <div className="stg-holo-stage-body">
        <div className="stg-settings-input-row">
          <input
            type="text"
            className="stg-input"
            value={newTodoText}
            placeholder="输入新的待办事项，回车投射到全息卡片..."
            onChange={e => setNewTodoText(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter') handleAdd()
            }}
          />
          <button type="button" className="stg-btn" data-primary="true" onClick={handleAdd}>
            <PlusIcon />
            <span>添加</span>
          </button>
        </div>

        <div className="stg-holo-todo-list">
          {todos.length === 0 && (
            <div className="stg-todo-empty">暂无待办事项，添加一条就会显示在小猫面前的全息小卡上</div>
          )}
          {todos.map((item) => {
            if (!item.done) pendingCursor += 1
            const idxForPending = !item.done ? pendingCursor : -1
            const isPinned = idxForPending >= 0 && pendingCount > 0 && idxForPending === selectedTodoIndex % pendingCount

            return (
              <div
                key={item.id}
                className="stg-holo-todo-row"
                data-done={item.done ? 'true' : undefined}
                data-pinned={isPinned ? 'true' : undefined}
                onClick={() => {
                  if (idxForPending >= 0) onSelectTodoIndex(idxForPending)
                }}
              >
                <button
                  type="button"
                  className="stg-todo-check"
                  data-done={item.done ? 'true' : undefined}
                  title={item.done ? '标为未完成' : '标为已完成'}
                  onClick={(e) => {
                    e.stopPropagation()
                    onUpdateTodos(todos.map(t => (t.id === item.id ? { ...t, done: !t.done } : t)))
                  }}
                >
                  {item.done && <CheckIcon />}
                </button>
                <span className="stg-todo-text" title={item.text}>
                  {item.text}
                </span>
                {isPinned && <span className="stg-holo-Pin">当前展示</span>}
                <button
                  type="button"
                  className="stg-bubble-icon-btn"
                  title="删除"
                  onClick={(e) => {
                    e.stopPropagation()
                    onUpdateTodos(todos.filter(t => t.id !== item.id))
                  }}
                >
                  <TrashIcon />
                </button>
              </div>
            )
          })}
        </div>

        <div className="stg-holo-stage-foot">
          <span className="stg-holo-hint">点击未完成项可切换小猫面前小卡展示</span>
          <select
            className="stg-select"
            style={{ width: 136 }}
            value={todoIntervalMinutes}
            onChange={e => onUpdateTodos([...todos], Number(e.target.value))}
          >
            <option value={60}>每 60 分钟轮播</option>
            <option value={30}>每 30 分钟轮播</option>
            <option value={15}>每 15 分钟轮播</option>
            <option value={120}>每 120 分钟轮播</option>
            <option value={0}>仅手动切换</option>
          </select>
        </div>
      </div>
    </div>
  )
}
