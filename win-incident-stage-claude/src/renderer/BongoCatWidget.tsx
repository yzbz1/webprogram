/**
 * BongoCatWidget (stationary meme cat + Stage-Manager holographic mini todo card)
 * and HoloTodoStageCard (foreground sci-fi holographic todo management screen).
 */

import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import type { InputActivityEvent, TodoItem } from '../shared/types.ts'
import { CheckIcon, CloseIcon, PlusIcon, TrashIcon } from './icons.tsx'

export interface BongoCatWidgetProps {
  readonly todos: readonly TodoItem[]
  readonly todoIntervalMinutes: number
  readonly playerVisible: boolean
  readonly stageOpen: boolean
  readonly selectedTodoIndex: number
  readonly previewSignal: number
  readonly onSelectTodoIndex: (idx: number) => void
  readonly onToggleStage: () => void
}

export interface HoloTodoStageCardProps {
  readonly todos: readonly TodoItem[]
  readonly todoIntervalMinutes: number
  readonly selectedTodoIndex: number
  readonly onSelectTodoIndex: (idx: number) => void
  readonly onUpdateTodos: (nextTodos: TodoItem[], nextInterval?: number) => void
  readonly onClose: () => void
}

const ROTATE_MS = 6000
const PAW_DOWN_MS = 115
const HOLO_FLASH_MS = 3200
const FAST_TYPING_WINDOW_MS = 1100
const FAST_TYPING_THRESHOLD = 4
const FAST_TYPING_DECAY_MS = 950

const RIGHT_HAND_KEYS = new Set([
  'y',
  'u',
  'i',
  'o',
  'p',
  'h',
  'j',
  'k',
  'l',
  'n',
  'm',
  'Enter',
  'Backspace',
  'Shift',
  'Control',
])

export function BongoCatWidget({
  todos,
  todoIntervalMinutes,
  playerVisible,
  stageOpen,
  selectedTodoIndex,
  previewSignal,
  onSelectTodoIndex,
  onToggleStage,
}: BongoCatWidgetProps) {
  const rawId = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const uid = `st-cat-${rawId}`

  const [cardHovered, setCardHovered] = useState(false)
  const [holoPulse, setHoloPulse] = useState(false)

  const [leftPawDown, setLeftPawDown] = useState(false)
  const [rightPawDown, setRightPawDown] = useState(false)
  const [fastTyping, setFastTyping] = useState(false)
  const [mousePos, setMousePos] = useState<{ nx: number; ny: number }>({ nx: 0.5, ny: 0.5 })
  const [keyPulseIdx, setKeyPulseIdx] = useState(0)

  const leftTimerRef = useRef<number | null>(null)
  const rightTimerRef = useRef<number | null>(null)
  const pulseTimerRef = useRef<number | null>(null)
  const fastTimerRef = useRef<number | null>(null)
  const keyTimestampsRef = useRef<number[]>([])

  const pendingTodos = useMemo(() => todos.filter((t) => !t.done), [todos])
  const pendingCount = pendingTodos.length

  // Keyboard + Mouse live tracking from Main process (cat itself never shifts on hover/click)
  useEffect(() => {
    const triggerHand = (hand: 'left' | 'right' | 'both') => {
      if (hand === 'left' || hand === 'both') {
        setLeftPawDown(true)
        if (leftTimerRef.current !== null) window.clearTimeout(leftTimerRef.current)
        leftTimerRef.current = window.setTimeout(() => {
          setLeftPawDown(false)
          leftTimerRef.current = null
        }, PAW_DOWN_MS)
      }
      if (hand === 'right' || hand === 'both') {
        setRightPawDown(true)
        if (rightTimerRef.current !== null) window.clearTimeout(rightTimerRef.current)
        rightTimerRef.current = window.setTimeout(() => {
          setRightPawDown(false)
          rightTimerRef.current = null
        }, PAW_DOWN_MS)
      }

      setKeyPulseIdx((n) => (n + 1) % 7)

      const now = Date.now()
      const recent = keyTimestampsRef.current.filter((t) => now - t < FAST_TYPING_WINDOW_MS)
      recent.push(now)
      keyTimestampsRef.current = recent

      if (recent.length >= FAST_TYPING_THRESHOLD) {
        setFastTyping(true)
        if (fastTimerRef.current !== null) window.clearTimeout(fastTimerRef.current)
        fastTimerRef.current = window.setTimeout(() => {
          setFastTyping(false)
          fastTimerRef.current = null
        }, FAST_TYPING_DECAY_MS)
      }
    }

    const offInput = window.stageApi.onInputActivity((evt: InputActivityEvent) => {
      if (evt.type === 'key') {
        triggerHand(evt.hand)
      } else {
        setMousePos({ nx: evt.nx, ny: evt.ny })
      }
    })

    const onLocalKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return
      triggerHand(RIGHT_HAND_KEYS.has(e.key) ? 'right' : 'left')
    }
    window.addEventListener('keydown', onLocalKeyDown)

    return () => {
      offInput()
      window.removeEventListener('keydown', onLocalKeyDown)
      if (leftTimerRef.current !== null) window.clearTimeout(leftTimerRef.current)
      if (rightTimerRef.current !== null) window.clearTimeout(rightTimerRef.current)
      if (pulseTimerRef.current !== null) window.clearTimeout(pulseTimerRef.current)
      if (fastTimerRef.current !== null) window.clearTimeout(fastTimerRef.current)
    }
  }, [])

  const triggerHoloFlash = useCallback(() => {
    setHoloPulse(true)
    if (pulseTimerRef.current !== null) window.clearTimeout(pulseTimerRef.current)
    pulseTimerRef.current = window.setTimeout(() => {
      setHoloPulse(false)
      pulseTimerRef.current = null
    }, HOLO_FLASH_MS)
  }, [])

  // Auto-rotate highlight across pending todos on interval
  useEffect(() => {
    if (todoIntervalMinutes <= 0 || pendingCount === 0) return
    const ms = todoIntervalMinutes * 60_000
    const timer = window.setInterval(() => {
      onSelectTodoIndex((selectedTodoIndex + 1) % pendingCount)
      triggerHoloFlash()
    }, ms)
    return () => window.clearInterval(timer)
  }, [todoIntervalMinutes, pendingCount, selectedTodoIndex, onSelectTodoIndex, triggerHoloFlash])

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
  }, [previewSignal, pendingCount, selectedTodoIndex, onSelectTodoIndex, triggerHoloFlash])

  const safeIdx = pendingCount > 0 ? selectedTodoIndex % pendingCount : 0
  const currentTodo = pendingTodos[safeIdx] ?? null
  const isTyping = leftPawDown || rightPawDown
  const eyeDx = (mousePos.nx - 0.5) * 2.2
  const eyeDy = (mousePos.ny - 0.5) * 1.6

  const previewKey = currentTodo ? `${currentTodo.id}-${safeIdx}` : 'all-done'
  const keyUpActive = leftPawDown && keyPulseIdx === 0
  const keyLeftActive = leftPawDown && keyPulseIdx === 1
  const keyDownActive = leftPawDown && keyPulseIdx === 2
  const keyRightActive = leftPawDown && keyPulseIdx === 3
  const keyRActive = isTyping && keyPulseIdx === 4
  const keyCtrlActive = rightPawDown && keyPulseIdx === 5
  const keyShiftActive = rightPawDown && keyPulseIdx === 6

  return (
    <div className="st-cat-dock" data-player={playerVisible ? 'true' : 'false'}>
      {/* Stage-Manager Holographic Mini Todo Card right in front of the Bongo Cat */}
      <div className="st-holo-rail">
        <div
          className="st-holo-mini-card"
          role="button"
          tabIndex={0}
          data-interactive="true"
          data-active={stageOpen ? 'true' : undefined}
          data-hovered={cardHovered ? 'true' : undefined}
          data-pulse={holoPulse ? 'true' : undefined}
          title={
            currentTodo
              ? `待办 (${safeIdx + 1}/${pendingCount}): ${currentTodo.text}\n点击展开全息待办面板`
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
          {/* Clipped holo surface layers: fine scanlines + slow light sweep */}
          <span className="st-holo-mini-fx" aria-hidden="true">
            <span className="st-holo-mini-scan" />
            <span className="st-holo-mini-sweep" />
          </span>

          {/* Faint volumetric projector beam connecting down toward Bongo Cat's keyboard */}
          <span className="st-holo-beam" aria-hidden="true" />

          <span className="st-holo-corner-badge" data-empty={pendingCount === 0 ? 'true' : undefined}>
            {pendingCount > 0 ? pendingCount : '0'}
          </span>

          <div className="st-holo-mini-top">
            <span className="st-holo-mini-tag">
              {pendingCount > 0 ? `待办 ${safeIdx + 1}/${pendingCount}` : '待办清单'}
            </span>
            <span className="st-holo-mini-dot" data-active={pendingCount > 0 ? 'true' : undefined} />
          </div>

          <div className="st-holo-mini-preview">
            <span key={previewKey} className="st-holo-mini-preview-text">
              {currentTodo ? currentTodo.text : '全部完成 · 点击管理待办'}
            </span>
          </div>
        </div>
      </div>

      {/* Stationary Classic Meme Bongo Cat (never shifts or rotates on hover/click) */}
      <button
        type="button"
        className="st-cat-trigger"
        data-interactive="true"
        data-typing={isTyping ? 'true' : undefined}
        data-fast={fastTyping ? 'true' : undefined}
        data-holo={holoPulse || stageOpen ? 'true' : undefined}
        title="键盘小猫 · 点击展开或收起面前全息待办卡片"
        onClick={onToggleStage}
      >
        <svg className="st-cat-svg" viewBox="0 0 96 82" width="88" height="75" aria-hidden="true">
          <defs>
            <clipPath id={`${uid}-body-clip`}>
              <path d="M16.5 45 C20.5 30, 29.5 21, 39 17.5 C46 14.5, 62 13.5, 74 18 C82 22, 89 33, 90.5 55.3 L15 44.8 Z" />
            </clipPath>

            <clipPath id={`${uid}-desk-clip`}>
              <path d="M3.5 42.5 L92.5 55.5 L92.5 79.5 L5.2 76.2 Q3.5 76 3.5 74.2 Z" />
            </clipPath>

            <linearGradient id={`${uid}-body-shade`} x1="0%" y1="0%" x2="85%" y2="100%">
              <stop offset="0%" className="st-cat-stop-fur" stopOpacity="0" />
              <stop offset="68%" className="st-cat-stop-fur" stopOpacity="0" />
              <stop offset="100%" className="st-cat-stop-shade" stopOpacity="0.22" />
            </linearGradient>

            <linearGradient id={`${uid}-desk-top`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" className="st-cat-stop-fur" />
              <stop offset="62%" className="st-cat-stop-desk-mid" />
              <stop offset="100%" className="st-cat-stop-desk-edge" />
            </linearGradient>

            <linearGradient id={`${uid}-desk-bevel`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" className="st-cat-stop-desk-edge" />
              <stop offset="100%" className="st-cat-stop-desk-bevel" />
            </linearGradient>

            <linearGradient id={`${uid}-holo-spill`} x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" className="st-cat-stop-holo" stopOpacity="0.34" />
              <stop offset="100%" className="st-cat-stop-holo" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Chubby white cat head & torso (continuous dome under articulated ears) */}
          <path
            d="M16.5 45 C20.5 30, 29.5 21, 39 17.5 C46 14.5, 62 13.5, 74 18 C82 22, 89 33, 90.5 55.3 L15 44.8 Z"
            className="st-cat-fur-fill st-cat-ink-stroke"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Subtle fur volume shading along lower-right contour */}
          <rect
            x="14"
            y="12"
            width="78"
            height="46"
            fill={`url(#${uid}-body-shade)`}
            clipPath={`url(#${uid}-body-clip)`}
          />

          {/* Left pointy ear (articulates with occasional subtle twitch) */}
          <g className="st-cat-ear-l">
            <path
              d="M39.3 18.6 L37 6.4 C36.8 3.9, 40.2 3.9, 42.2 6.8 L48.4 15.8 C45.2 16.5, 42.1 17.4, 39.3 18.6 Z"
              className="st-cat-fur-fill"
            />
            <path d="M40.7 15.4 L39.2 8.9 L44.9 14.4 Z" className="st-cat-ear-inner" />
            <path
              d="M39.3 17.8 L37 6.4 C36.8 3.9, 40.2 3.9, 42.2 6.8 L48.3 15.2"
              fill="none"
              className="st-cat-ink-stroke"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Right pointy ear (gentle counter-twitch) */}
          <g className="st-cat-ear-r">
            <path
              d="M73.2 18.3 L81.8 8.8 C83.8 6.4, 86.8 7.6, 85.8 11.6 L81.6 25.0 C79.0 21.8, 76.2 19.8, 73.2 18.3 Z"
              className="st-cat-fur-fill"
            />
            <path d="M76.5 17.9 L82.2 11.4 L80.5 20.6 Z" className="st-cat-ear-inner" />
            <path
              d="M73.5 17.8 L81.8 8.8 C83.8 6.4, 86.8 7.6, 85.8 11.6 L81.8 24.4"
              fill="none"
              className="st-cat-ink-stroke"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Solid black dot eyes with mouse glance + natural idle blink */}
          <g style={{ transform: `translate(${eyeDx.toFixed(2)}px, ${eyeDy.toFixed(2)}px)` }}>
            <g className="st-cat-eye st-cat-eye-l">
              <circle cx="47" cy="31.5" r="2.65" className="st-cat-ink-fill" />
              <circle cx="46.1" cy="30.5" r="0.65" className="st-cat-fur-fill" opacity="0.82" />
            </g>
            <g className="st-cat-eye st-cat-eye-r">
              <circle cx="67" cy="35" r="2.65" className="st-cat-ink-fill" />
              <circle cx="66.1" cy="34" r="0.65" className="st-cat-fur-fill" opacity="0.82" />
            </g>
          </g>

          {/* Cute rosy blush when typing fast */}
          <g className="st-cat-blush-group" data-fast={fastTyping ? 'true' : undefined}>
            <ellipse
              cx="41.4"
              cy="35.8"
              rx="3.7"
              ry="1.95"
              transform="rotate(8 41.4 35.8)"
              className="st-cat-blush"
            />
            <ellipse
              cx="71.2"
              cy="39.5"
              rx="3.7"
              ry="1.95"
              transform="rotate(8 71.2 39.5)"
              className="st-cat-blush"
            />
          </g>

          {/* Classic :3 / w cat mouth */}
          <path
            d={
              isTyping
                ? 'M51.5 33.8 Q54 38.0 56.8 34.4 Q58.8 38.8 62.2 35.2'
                : 'M51.5 33.6 Q54.2 36.8 56.8 34.2 Q59 37.4 62.2 34.8'
            }
            fill="none"
            className="st-cat-ink-stroke"
            strokeWidth={isTyping ? '2.1' : '2.0'}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Compact tilted white desk with gradient + 3D perspective bevel */}
          <path
            d="M3.5 42.5 L92.5 55.5 L92.5 79.5 L5.2 76.2 Q3.5 76 3.5 74.2 Z"
            fill={`url(#${uid}-desk-top)`}
          />
          <path
            d="M3.5 71.8 L92.5 75.8 L92.5 79.5 L5.2 76.2 Q3.5 76 3.5 74.2 Z"
            fill={`url(#${uid}-desk-bevel)`}
          />

          {/* Soft contact shadows & holo beam spill clipped inside the desk */}
          <g clipPath={`url(#${uid}-desk-clip)`}>
            {/* Cat chest contact shadow along upper desk edge */}
            <path
              d="M15 44.5 L90 55.2 L89 58.2 L14 47.2 Z"
              className="st-cat-desk-shadow"
              opacity="0.12"
            />
            {/* Faint holo projection glow pool on the desk surface */}
            <ellipse
              cx="49"
              cy="56"
              rx="28"
              ry="9"
              transform="rotate(8.5 49 56)"
              fill={`url(#${uid}-holo-spill)`}
              className="st-cat-desk-holo-pool"
            />
            {/* Left and right paw shadows onto the desk */}
            <ellipse
              cx="24.5"
              cy="53.8"
              rx="10.2"
              ry="3.1"
              className="st-cat-paw-shadow st-cat-paw-shadow-l"
              data-down={leftPawDown ? 'true' : undefined}
            />
            <ellipse
              cx="69.5"
              cy="60.6"
              rx="10.2"
              ry="3.1"
              className="st-cat-paw-shadow st-cat-paw-shadow-r"
              data-down={rightPawDown ? 'true' : undefined}
            />
          </g>

          {/* Desk outer ink border */}
          <path
            d="M3.5 42.5 L92.5 55.5 L92.5 79.5 L5.2 76.2 Q3.5 76 3.5 74.2 Z"
            fill="none"
            className="st-cat-ink-stroke"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />

          {/* Slanted hand-drawn keycaps: arrows ← ↑ ↓ → + round R + ctrl/shift */}
          <g transform="translate(6, 45.8) rotate(8.5)">
            {/* Up arrow */}
            <g className="st-cat-key-wrap">
              <rect x="13" y="3.3" width="9.5" height="6.8" rx="1.8" className="st-cat-key-skirt" />
              <rect
                x="11.5"
                y="0.6"
                width="12.5"
                height="9.8"
                rx="3.2"
                className="st-cat-key-ripple"
                data-pressed={keyUpActive ? 'true' : undefined}
              />
              <g className="st-cat-key" data-pressed={keyUpActive ? 'true' : undefined}>
                <rect x="13" y="2" width="9.5" height="6.8" rx="1.8" className="st-cat-keycap" />
                <path
                  d="M16.2 6.1 L17.75 4.4 L19.3 6.1"
                  fill="none"
                  className="st-cat-key-glyph"
                  strokeWidth="1.05"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            </g>

            {/* Left arrow */}
            <g className="st-cat-key-wrap">
              <rect x="2" y="11.5" width="9.5" height="6.8" rx="1.8" className="st-cat-key-skirt" />
              <rect
                x="0.5"
                y="8.8"
                width="12.5"
                height="9.8"
                rx="3.2"
                className="st-cat-key-ripple"
                data-pressed={keyLeftActive ? 'true' : undefined}
              />
              <g className="st-cat-key" data-pressed={keyLeftActive ? 'true' : undefined}>
                <rect x="2" y="10.2" width="9.5" height="6.8" rx="1.8" className="st-cat-keycap" />
                <path
                  d="M7.6 12.1 L5.7 13.6 L7.6 15.1"
                  fill="none"
                  className="st-cat-key-glyph"
                  strokeWidth="1.05"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            </g>

            {/* Down arrow */}
            <g className="st-cat-key-wrap">
              <rect x="13" y="11.5" width="9.5" height="6.8" rx="1.8" className="st-cat-key-skirt" />
              <rect
                x="11.5"
                y="8.8"
                width="12.5"
                height="9.8"
                rx="3.2"
                className="st-cat-key-ripple"
                data-pressed={keyDownActive ? 'true' : undefined}
              />
              <g className="st-cat-key" data-pressed={keyDownActive ? 'true' : undefined}>
                <rect x="13" y="10.2" width="9.5" height="6.8" rx="1.8" className="st-cat-keycap" />
                <path
                  d="M16.2 12.6 L17.75 14.5 L19.3 12.6"
                  fill="none"
                  className="st-cat-key-glyph"
                  strokeWidth="1.05"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            </g>

            {/* Right arrow */}
            <g className="st-cat-key-wrap">
              <rect x="24" y="11.5" width="9.5" height="6.8" rx="1.8" className="st-cat-key-skirt" />
              <rect
                x="22.5"
                y="8.8"
                width="12.5"
                height="9.8"
                rx="3.2"
                className="st-cat-key-ripple"
                data-pressed={keyRightActive ? 'true' : undefined}
              />
              <g className="st-cat-key" data-pressed={keyRightActive ? 'true' : undefined}>
                <rect x="24" y="10.2" width="9.5" height="6.8" rx="1.8" className="st-cat-keycap" />
                <path
                  d="M27.8 12.1 L29.7 13.6 L27.8 15.1"
                  fill="none"
                  className="st-cat-key-glyph"
                  strokeWidth="1.05"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            </g>

            {/* Round R key */}
            <g className="st-cat-key-wrap">
              <ellipse cx="45.5" cy="12.9" rx="7.6" ry="5.8" className="st-cat-key-skirt" />
              <ellipse
                cx="45.5"
                cy="11.5"
                rx="9.4"
                ry="7.4"
                className="st-cat-key-ripple"
                data-pressed={keyRActive ? 'true' : undefined}
              />
              <g className="st-cat-key" data-pressed={keyRActive ? 'true' : undefined}>
                <ellipse cx="45.5" cy="11.5" rx="7.6" ry="5.8" className="st-cat-keycap st-cat-keycap-r" />
                <text
                  x="45.5"
                  y="14"
                  textAnchor="middle"
                  fontSize="7.4"
                  fontWeight="800"
                  className="st-cat-ink-fill st-cat-key-text"
                >
                  R
                </text>
              </g>
            </g>

            {/* ctrl key */}
            <g className="st-cat-key-wrap">
              <rect x="57.5" y="5.5" width="19" height="7" rx="1.8" className="st-cat-key-skirt" />
              <rect
                x="56"
                y="2.8"
                width="22"
                height="10"
                rx="3.2"
                className="st-cat-key-ripple"
                data-pressed={keyCtrlActive ? 'true' : undefined}
              />
              <g className="st-cat-key" data-pressed={keyCtrlActive ? 'true' : undefined}>
                <rect x="57.5" y="4.2" width="19" height="7" rx="1.8" className="st-cat-keycap" />
                <text
                  x="67"
                  y="9.7"
                  textAnchor="middle"
                  fontSize="5.4"
                  fontWeight="700"
                  className="st-cat-ink-fill st-cat-key-text"
                >
                  ctrl
                </text>
              </g>
            </g>

            {/* shift key */}
            <g className="st-cat-key-wrap">
              <rect x="57.5" y="14.3" width="21.5" height="7" rx="1.8" className="st-cat-key-skirt" />
              <rect
                x="56"
                y="11.6"
                width="24.5"
                height="10"
                rx="3.2"
                className="st-cat-key-ripple"
                data-pressed={keyShiftActive ? 'true' : undefined}
              />
              <g className="st-cat-key" data-pressed={keyShiftActive ? 'true' : undefined}>
                <rect x="57.5" y="13" width="21.5" height="7" rx="1.8" className="st-cat-keycap" />
                <text
                  x="68.2"
                  y="18.4"
                  textAnchor="middle"
                  fontSize="5.2"
                  fontWeight="700"
                  className="st-cat-ink-fill st-cat-key-text"
                >
                  shift
                </text>
              </g>
            </g>
          </g>

          {/* Left raised paw with pink toe beans (squash-and-stretch spring slam) */}
          <g className="st-cat-paw st-cat-paw-left" data-down={leftPawDown ? 'true' : undefined}>
            <path
              d="M17.5 44.5 C15.5 31.5, 22.5 24.5, 29.5 25.5 C36.5 26.5, 39.5 34.5, 36.5 47.5 Z"
              className="st-cat-fur-fill st-cat-ink-stroke"
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <ellipse cx="27.5" cy="38.7" rx="3.1" ry="2.4" className="st-cat-bean" />
            <circle cx="23.5" cy="33.1" r="1.35" className="st-cat-bean" />
            <circle cx="27.7" cy="31.5" r="1.35" className="st-cat-bean" />
            <circle cx="31.7" cy="33.4" r="1.35" className="st-cat-bean" />
          </g>

          {/* Right raised paw with pink toe beans (squash-and-stretch spring slam) */}
          <g className="st-cat-paw st-cat-paw-right" data-down={rightPawDown ? 'true' : undefined}>
            <path
              d="M62.5 50.5 C61.5 36.5, 68.5 30.5, 75.5 32.5 C82.5 34.5, 84.5 42.5, 80.5 53.5 Z"
              className="st-cat-fur-fill st-cat-ink-stroke"
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <ellipse cx="72.5" cy="45.3" rx="3.1" ry="2.4" className="st-cat-bean" />
            <circle cx="68.5" cy="39.7" r="1.35" className="st-cat-bean" />
            <circle cx="72.9" cy="38.2" r="1.35" className="st-cat-bean" />
            <circle cx="77.0" cy="40.3" r="1.35" className="st-cat-bean" />
          </g>
        </svg>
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
  const pendingCount = useMemo(() => todos.filter((t) => !t.done).length, [todos])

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
    <div className="st-holo-screen" data-interactive="true">
      {/* Holographic surface fx layers: animated conic border, grid + scanlines, corner brackets */}
      <span className="st-holo-border" aria-hidden="true" />
      <span className="st-holo-grid" aria-hidden="true" />
      <span className="st-holo-corners" aria-hidden="true">
        <i className="st-holo-corner st-holo-corner-tl" />
        <i className="st-holo-corner st-holo-corner-tr" />
        <i className="st-holo-corner st-holo-corner-bl" />
        <i className="st-holo-corner st-holo-corner-br" />
      </span>

      <div className="st-holo-stage-head">
        <span className="st-chip st-holo-chip">
          <span className="st-holo-chip-dot" aria-hidden="true" />
          HOLO
        </span>
        <span className="st-holo-stage-title">
          待办全息屏幕 · 未完成 {pendingCount}/{todos.length}
        </span>
        <button
          type="button"
          className="st-icon-btn"
          data-variant="ghost"
          title="收起全息待办屏幕"
          aria-label="收起全息待办屏幕"
          onClick={onClose}
        >
          <CloseIcon />
        </button>
      </div>

      <div className="st-holo-stage-body">
        <div className="st-holo-input-row">
          <input
            type="text"
            className="st-input"
            value={newTodoText}
            placeholder="输入新的待办事项，回车投射到全息卡片..."
            onChange={(e) => setNewTodoText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleAdd()
            }}
          />
          <button
            type="button"
            className="st-btn"
            data-variant="primary"
            onClick={handleAdd}
          >
            <PlusIcon />
            <span>添加</span>
          </button>
        </div>

        <div className="st-holo-todo-list">
          {todos.length === 0 && (
            <div className="st-holo-empty">
              暂无待办事项，添加一条就会显示在小猫面前的全息小卡上
            </div>
          )}
          {todos.map((item, idx) => {
            if (!item.done) pendingCursor += 1
            const idxForPending = !item.done ? pendingCursor : -1
            const isPinned =
              idxForPending >= 0 &&
              pendingCount > 0 &&
              idxForPending === selectedTodoIndex % pendingCount

            const rowStyle = {
              '--st-row-delay': `${Math.min(idx, 8) * 28}ms`,
            } as CSSProperties

            return (
              <div
                key={item.id}
                className="st-holo-row"
                style={rowStyle}
                data-done={item.done ? 'true' : undefined}
                data-pinned={isPinned ? 'true' : undefined}
                onClick={() => {
                  if (idxForPending >= 0) onSelectTodoIndex(idxForPending)
                }}
              >
                <button
                  type="button"
                  className="st-check"
                  data-done={item.done ? 'true' : undefined}
                  title={item.done ? '标为未完成' : '标为已完成'}
                  aria-label={item.done ? '标为未完成' : '标为已完成'}
                  onClick={(e) => {
                    e.stopPropagation()
                    onUpdateTodos(
                      todos.map((t) => (t.id === item.id ? { ...t, done: !t.done } : t)),
                    )
                  }}
                >
                  {item.done && <CheckIcon />}
                </button>
                <span className="st-holo-todo-text" title={item.text}>
                  {item.text}
                </span>
                {isPinned && <span className="st-chip st-holo-pin">当前展示</span>}
                <button
                  type="button"
                  className="st-icon-btn st-holo-del-btn"
                  data-variant="danger"
                  title="删除"
                  aria-label="删除待办"
                  onClick={(e) => {
                    e.stopPropagation()
                    onUpdateTodos(todos.filter((t) => t.id !== item.id))
                  }}
                >
                  <TrashIcon />
                </button>
              </div>
            )
          })}
        </div>

        <div className="st-holo-stage-foot">
          <span className="st-holo-hint">点击未完成项可切换小猫面前小卡展示</span>
          <select
            className="st-select st-holo-interval-select"
            aria-label="待办轮播间隔"
            value={todoIntervalMinutes}
            onChange={(e) => onUpdateTodos([...todos], Number(e.target.value))}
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
