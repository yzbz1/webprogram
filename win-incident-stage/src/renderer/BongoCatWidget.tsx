import { useEffect, useMemo, useRef, useState } from 'react'
import type { CatSize, InputActivityEvent, TodoItem } from '../shared/types.ts'
import { CheckIcon, CloseIcon, PlusIcon, TrashIcon } from './icons.tsx'
import { SELECTABLE_KURO_CATS } from './kurocat/builtinCats.ts'
import { KuroCatEngine } from './kurocat/catEngine.ts'
import { castDuration, isCastSkin } from './kurocat/handoverLite/cast.ts'
import { prepareActorScene, type ActorScene } from './kurocat/handoverLite/scene.ts'

export const TODO_URGENT_THRESHOLD_MS = 30 * 60_000

export function parseTodoDueMs(dueAt?: string): number | null {
  if (!dueAt) return null
  const normalized = dueAt.trim().replace(' ', 'T')
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(normalized)
  if (!match) return null
  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  const hour = Number(match[4])
  const minute = Number(match[5])
  const dt = new Date(year, month - 1, day, hour, minute, 0, 0)
  return Number.isFinite(dt.getTime()) ? dt.getTime() : null
}

export function formatTodoRemaining(dueMs: number, nowMs: number): {
  urgent: boolean
  shortLabel: string
  badgeLabel: string
} {
  const diffMs = dueMs - nowMs
  const urgent = diffMs < TODO_URGENT_THRESHOLD_MS
  if (diffMs <= 0) {
    return { urgent: true, shortLabel: '已超时', badgeLabel: '已超时' }
  }
  const remainMin = Math.max(1, Math.ceil(diffMs / 60_000))
  if (remainMin < 60) {
    return { urgent, shortLabel: `剩 ${remainMin}m`, badgeLabel: `剩 ${remainMin}m` }
  }
  const remainHours = diffMs / 3_600_000
  if (remainHours < 24) {
    const label = `剩 ${remainHours.toFixed(1)}h`
    return { urgent: false, shortLabel: label, badgeLabel: label }
  }
  const days = Math.floor(remainHours / 24)
  const label = `剩 ${days}d`
  return { urgent: false, shortLabel: label, badgeLabel: label }
}

interface BongoCatWidgetProps {
  readonly todos: readonly TodoItem[]
  readonly todoIntervalMinutes: number
  readonly playerVisible: boolean
  readonly stageOpen: boolean
  readonly selectedTodoIndex: number
  readonly previewSignal: number
  readonly catSkin: string
  readonly catSize: CatSize
  readonly monthlyFzl?: string | null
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
  catSize,
  monthlyFzl,
  resolvedTheme,
  onChangeCatSkin,
  onSelectTodoIndex,
  onToggleStage,
}: BongoCatWidgetProps) {
  const [cardHovered, setCardHovered] = useState(false)
  const [holoPulse, setHoloPulse] = useState(false)
  const [nowMs, setNowMs] = useState(() => Date.now())

  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const handoverCanvasRef = useRef<HTMLCanvasElement | null>(null)
  const engineRef = useRef<KuroCatEngine | null>(null)
  const prevSkinIdRef = useRef<string>(resolveKuroCatSkin(catSkin).id)
  const handoverSeqRef = useRef(0)
  const pulseTimerRef = useRef<number | null>(null)

  useEffect(() => {
    const timer = window.setInterval(() => setNowMs(Date.now()), 15_000)
    return () => window.clearInterval(timer)
  }, [])

  const pendingTodos = useMemo(() => todos.filter(t => !t.done), [todos])
  const pendingCount = pendingTodos.length

  const urgentInfo = useMemo(() => {
    let best: {
      todo: TodoItem
      pendingIndex: number
      dueMs: number
      remaining: ReturnType<typeof formatTodoRemaining>
    } | null = null
    for (let i = 0; i < pendingTodos.length; i += 1) {
      const todo = pendingTodos[i]
      const dueMs = parseTodoDueMs(todo.dueAt)
      if (dueMs === null) continue
      const remaining = formatTodoRemaining(dueMs, nowMs)
      if (!remaining.urgent) continue
      if (!best || dueMs < best.dueMs) {
        best = { todo, pendingIndex: i, dueMs, remaining }
      }
    }
    return best
  }, [pendingTodos, nowMs])

  // Auto-switch selected index to the urgent todo and pause rotation
  useEffect(() => {
    if (urgentInfo && selectedTodoIndex !== urgentInfo.pendingIndex) {
      onSelectTodoIndex(urgentInfo.pendingIndex)
    }
  }, [urgentInfo, selectedTodoIndex, onSelectTodoIndex])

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
    engine.setKeyboardDisplayText(monthlyFzl ? `FZL:${monthlyFzl}` : null)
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

  // Resize KuroCat canvas crisply when catSize changes
  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      engineRef.current?.resize()
    })
    return () => window.cancelAnimationFrame(raf)
  }, [catSize])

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

  // Sync keyboard mini OLED display readout (FZL)
  useEffect(() => {
    const engine = engineRef.current
    if (!engine) return
    engine.setKeyboardDisplayText(monthlyFzl ? `FZL:${monthlyFzl}` : null)
  }, [monthlyFzl])

  const triggerHoloFlash = () => {
    setHoloPulse(true)
    if (pulseTimerRef.current !== null) window.clearTimeout(pulseTimerRef.current)
    pulseTimerRef.current = window.setTimeout(() => {
      setHoloPulse(false)
      pulseTimerRef.current = null
    }, 3200)
  }

  // Hourly auto-rotate highlight across pending todos (paused automatically when an urgent todo <30m exists)
  useEffect(() => {
    if (urgentInfo || todoIntervalMinutes <= 0 || pendingCount === 0) return
    const ms = todoIntervalMinutes * 60_000
    const timer = window.setInterval(() => {
      onSelectTodoIndex((selectedTodoIndex + 1) % pendingCount)
      triggerHoloFlash()
    }, ms)
    return () => window.clearInterval(timer)
  }, [urgentInfo, todoIntervalMinutes, pendingCount, selectedTodoIndex, onSelectTodoIndex])

  // Gentle rotation when user triggers preview from settings (paused when urgent)
  useEffect(() => {
    if (previewSignal <= 0 || urgentInfo) return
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
  }, [previewSignal, urgentInfo, pendingCount, selectedTodoIndex, onSelectTodoIndex])

  const safeIdx = urgentInfo
    ? urgentInfo.pendingIndex
    : pendingCount > 0
      ? selectedTodoIndex % pendingCount
      : 0
  const currentTodo = urgentInfo ? urgentInfo.todo : (pendingTodos[safeIdx] ?? null)
  const currentDueMs = currentTodo ? parseTodoDueMs(currentTodo.dueAt) : null
  const currentDueMeta = currentDueMs !== null ? formatTodoRemaining(currentDueMs, nowMs) : null
  const isUrgent = Boolean(urgentInfo)
  const activeSkin = resolveKuroCatSkin(catSkin)

  return (
    <div className="stg-cat-dock" data-player={playerVisible ? 'true' : 'false'} data-size={catSize}>
      {/* Stage-Manager Holographic Mini Todo Card right above KuroCat */}
      <div className="stg-holo-rail">
        <div
          className="stg-holo-mini-card"
          role="button"
          tabIndex={0}
          data-interactive="true"
          data-active={stageOpen ? 'true' : undefined}
          data-hovered={cardHovered || isUrgent ? 'true' : undefined}
          data-urgent={isUrgent ? 'true' : undefined}
          data-pulse={holoPulse ? 'true' : undefined}
          title={
            currentTodo
              ? `待办 (${safeIdx + 1}/${pendingCount}): ${currentTodo.text}${currentDueMeta ? ` (${currentDueMeta.shortLabel})` : ''}\n点击展开全息待办面板`
              : '点击添加或管理待办事项'
          }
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
            {isUrgent ? '!' : (pendingCount > 0 ? pendingCount : '0')}
          </span>

          <div className="stg-holo-mini-top">
            <span className="stg-holo-mini-tag">
              {isUrgent
                ? `即将到期 · ${urgentInfo!.remaining.shortLabel}`
                : pendingCount > 0
                  ? `待办 ${safeIdx + 1}/${pendingCount}${currentDueMeta ? ` · ${currentDueMeta.shortLabel}` : ''}`
                  : '待办清单'}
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
  const [newTodoDueAt, setNewTodoDueAt] = useState('')
  const [nowMs, setNowMs] = useState(() => Date.now())
  const pendingCount = useMemo(() => todos.filter(t => !t.done).length, [todos])

  useEffect(() => {
    const timer = window.setInterval(() => setNowMs(Date.now()), 15_000)
    return () => window.clearInterval(timer)
  }, [])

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
    const cleanDue = newTodoDueAt.trim()
    onUpdateTodos([
      ...todos,
      {
        id: `todo-${Date.now().toString(36)}`,
        text: trimmed.slice(0, 120),
        done: false,
        ...(cleanDue ? { dueAt: cleanDue } : {}),
      },
    ])
    setNewTodoText('')
    setNewTodoDueAt('')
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
        <div className="stg-settings-input-row" style={{ flexWrap: 'wrap' }}>
          <input
            type="text"
            className="stg-input"
            style={{ flex: '1 1 160px' }}
            value={newTodoText}
            placeholder="输入待办事项，回车添加..."
            onChange={e => setNewTodoText(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter') handleAdd()
            }}
          />
          <input
            type="datetime-local"
            className="stg-input stg-todo-due-input"
            title="可选结束时间（剩余 <30 分钟时自动标红展开提醒）"
            value={newTodoDueAt}
            onChange={e => setNewTodoDueAt(e.target.value)}
          />
          <button type="button" className="stg-btn" data-primary="true" onClick={handleAdd}>
            <PlusIcon />
            <span>添加</span>
          </button>
        </div>

        <div className="stg-holo-todo-list">
          {todos.length === 0 && (
            <div className="stg-todo-empty">暂无待办事项，添加一条就会显示在小猫上方的全息小卡上</div>
          )}
          {todos.map((item) => {
            if (!item.done) pendingCursor += 1
            const idxForPending = !item.done ? pendingCursor : -1
            const isPinned = idxForPending >= 0 && pendingCount > 0 && idxForPending === selectedTodoIndex % pendingCount
            const dueMs = !item.done ? parseTodoDueMs(item.dueAt) : null
            const dueMeta = dueMs !== null ? formatTodoRemaining(dueMs, nowMs) : null

            return (
              <div
                key={item.id}
                className="stg-holo-todo-row"
                data-done={item.done ? 'true' : undefined}
                data-pinned={isPinned ? 'true' : undefined}
                data-urgent={dueMeta?.urgent ? 'true' : undefined}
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
                <input
                  type="datetime-local"
                  className="stg-todo-row-due"
                  data-urgent={dueMeta?.urgent ? 'true' : undefined}
                  title={dueMeta ? `结束时间 (${dueMeta.badgeLabel})，清空可取消定时` : '点击设置结束时间'}
                  value={item.dueAt ?? ''}
                  onClick={(e) => e.stopPropagation()}
                  onChange={(e) => {
                    const nextVal = e.target.value.trim()
                    onUpdateTodos(
                      todos.map(t => (t.id === item.id ? { ...t, dueAt: nextVal || undefined } : t)),
                    )
                  }}
                />
                {dueMeta && (
                  <span className="stg-todo-due-badge" data-urgent={dueMeta.urgent ? 'true' : undefined}>
                    {dueMeta.badgeLabel}
                  </span>
                )}
                {isPinned && !dueMeta?.urgent && <span className="stg-holo-Pin">当前展示</span>}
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
          <span className="stg-holo-hint">结束时间 &lt;30m 自动标红置顶并暂停轮播</span>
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
