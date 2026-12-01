import { screen } from 'electron'
import type { InputActivityEvent } from '../shared/types.ts'
import { getAsyncKeyState, isWin32Available } from './win32-bridge.ts'

// Full 65% Windows VK set + modifiers & navigation keys for KuroCatEngine (no text/content recorded)
const TRACKED_VKS: readonly number[] = [
  0x1b, 0x09, 0x14, 0x20, 0x08, 0x0d, // Esc, Tab, Caps, Space, Backspace, Enter
  0xa0, 0xa1, 0xa2, 0xa3, 0xa4, 0xa5, 0x5b, 0x5c, // L/R Shift, L/R Ctrl, L/R Alt, L/R Win
  0x2d, 0x2e, 0x24, 0x23, 0x21, 0x22, // Ins, Del, Home, End, PgUp, PgDn
  0x25, 0x26, 0x27, 0x28, // Left, Up, Right, Down
  // 0-9
  0x30, 0x31, 0x32, 0x33, 0x34, 0x35, 0x36, 0x37, 0x38, 0x39,
  // A-Z
  0x41, 0x42, 0x43, 0x44, 0x45, 0x46, 0x47, 0x48, 0x49, 0x4a, 0x4b, 0x4c, 0x4d,
  0x4e, 0x4f, 0x50, 0x51, 0x52, 0x53, 0x54, 0x55, 0x56, 0x57, 0x58, 0x59, 0x5a,
  // Punctuation
  0xba, 0xbb, 0xbc, 0xbd, 0xbe, 0xbf, 0xc0, 0xdb, 0xdc, 0xdd, 0xde,
]

const MOUSE_BUTTONS: ReadonlyArray<{ vk: number; button: 'left' | 'right' | 'middle' }> = [
  { vk: 0x01, button: 'left' },
  { vk: 0x02, button: 'right' },
  { vk: 0x04, button: 'middle' },
]

export class InputMonitor {
  private enabled = false
  private mouseTimer: NodeJS.Timeout | null = null
  private keyTimer: NodeJS.Timeout | null = null
  private listener: ((evt: InputActivityEvent) => void) | null = null
  private lastMouseX = -9999
  private lastMouseY = -9999
  private prevDown = new Uint8Array(256)
  private keySweepInitialized = false

  start(listener: (evt: InputActivityEvent) => void): void {
    this.listener = listener
    if (this.enabled) {
      this.ensureTimers()
    }
  }

  setEnabled(enabled: boolean): void {
    if (this.enabled === enabled) return
    this.enabled = enabled
    if (enabled) {
      this.ensureTimers()
    } else {
      this.clearTimers()
    }
  }

  stop(): void {
    this.enabled = false
    this.clearTimers()
    this.listener = null
  }

  private clearTimers(): void {
    if (this.mouseTimer) {
      clearInterval(this.mouseTimer)
      this.mouseTimer = null
    }
    if (this.keyTimer) {
      clearInterval(this.keyTimer)
      this.keyTimer = null
    }
    this.keySweepInitialized = false
    this.prevDown.fill(0)
  }

  private ensureTimers(): void {
    if (!this.listener || !this.enabled) return

    if (!this.mouseTimer) {
      this.mouseTimer = setInterval(() => {
        if (!this.enabled || !this.listener) return
        try {
          const pt = screen.getCursorScreenPoint()
          if (Math.abs(pt.x - this.lastMouseX) < 3 && Math.abs(pt.y - this.lastMouseY) < 3) {
            return
          }
          this.lastMouseX = pt.x
          this.lastMouseY = pt.y
          const display = screen.getDisplayNearestPoint(pt)
          const { x, y, width, height } = display.bounds
          const nx = width > 0 ? Math.min(1, Math.max(0, (pt.x - x) / width)) : 0.5
          const ny = height > 0 ? Math.min(1, Math.max(0, (pt.y - y) / height)) : 0.5
          this.listener({ type: 'mouse', nx, ny })
        } catch {
          // Ignore transient cursor query errors
        }
      }, 50)
    }

    if (!this.keyTimer && isWin32Available()) {
      this.keySweepInitialized = false
      this.prevDown.fill(0)
      this.keyTimer = setInterval(() => {
        if (!this.enabled || !this.listener) return

        for (let i = 0; i < TRACKED_VKS.length; i += 1) {
          const vk = TRACKED_VKS[i]
          const state = getAsyncKeyState(vk)
          const isDown = (state & 0x8000) !== 0
          const toggledSinceLast = (state & 0x0001) !== 0
          const wasDown = this.prevDown[vk] === 1
          this.prevDown[vk] = isDown ? 1 : 0

          if (!this.keySweepInitialized) continue

          if (isDown && !wasDown) {
            this.listener({ type: 'keyDown', vk, repeat: false })
          } else if (!isDown && wasDown) {
            this.listener({ type: 'keyUp', vk })
          } else if (!isDown && toggledSinceLast) {
            // Very fast tap that pressed and released between two poll ticks
            this.listener({ type: 'keyDown', vk, repeat: false })
            this.listener({ type: 'keyUp', vk })
          }
        }

        for (let i = 0; i < MOUSE_BUTTONS.length; i += 1) {
          const { vk, button } = MOUSE_BUTTONS[i]
          const state = getAsyncKeyState(vk)
          const isDown = (state & 0x8000) !== 0
          const wasDown = this.prevDown[vk] === 1
          this.prevDown[vk] = isDown ? 1 : 0

          if (!this.keySweepInitialized) continue

          if (isDown && !wasDown) {
            this.listener({ type: 'mouseDown', button })
          } else if (!isDown && wasDown) {
            this.listener({ type: 'mouseUp', button })
          }
        }

        if (!this.keySweepInitialized) {
          this.keySweepInitialized = true
        }
      }, 35)
    }
  }
}
