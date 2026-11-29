import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react'
import { flushSync } from 'react-dom'
import type {
  CellEdit,
  DesktopPreferences,
  DrawerSnapshot,
  IncidentRow,
  MusicSourceMode,
  SaveResult,
  ShortcutActionType,
  StatusCheckResult,
  TodoItem,
  TrafficLightShortcut,
} from '../shared/types.ts'
import { BongoCatWidget, HoloTodoStageCard } from './BongoCatWidget.tsx'
import {
  CatGlyphIcon,
  CheckIcon,
  CloseIcon,
  CollapseRightIcon,
  EqualizerIcon,
  ExternalLinkIcon,
  FolderIcon,
  GlobeIcon,
  GripIcon,
  KeyboardIcon,
  OrbGlyphIcon,
  PeekLeftIcon,
  PlusIcon,
  RefreshIcon,
  SaveCheckIcon,
  SettingsIcon,
  SheetIcon,
  SparkIcon,
  TrafficLightGlyph,
  TrashIcon,
  WarnIcon,
} from './icons.tsx'
import { MusicOrb } from './MusicOrb.tsx'

const POLL_INTERVAL_MS = 4000
const HOVER_IN_DELAY_MS = 90
const HOVER_OUT_DELAY_MS = 160
const MIN_STAGE_WIDTH = 300
const MAX_STAGE_WIDTH = 540
const MAX_TEXTAREA_HEIGHT = 280
const MORPH_NAME = 'st-morph'

type FieldSaveState = 'saving' | 'saved' | 'error'
type SettingsTab = 'general' | 'shortcuts' | 'todos'
type Tone = 'ok' | 'err' | 'warn' | 'accent'

const SETTINGS_TABS: ReadonlyArray<{ id: SettingsTab; label: string }> = [
  { id: 'general', label: '表格与挂件' },
  { id: 'shortcuts', label: '红绿灯快捷' },
  { id: 'todos', label: '待办提醒' },
]

const DEFAULT_SHORTCUTS: readonly TrafficLightShortcut[] = [
  { id: 'red', label: '区域截屏', actionType: 'hotkey', target: 'Win+Shift+S' },
  { id: 'yellow', label: '显示桌面', actionType: 'hotkey', target: 'Win+D' },
  { id: 'green', label: '剪贴板历史', actionType: 'hotkey', target: 'Win+V' },
]

const HOTKEY_PRESETS: readonly string[] = ['Win+Shift+S', 'Win+D', 'Win+V', 'Win+E', 'Alt+Tab', 'Ctrl+Shift+Esc']

const ACTION_OPTIONS: ReadonlyArray<{ value: ShortcutActionType; label: string }> = [
  { value: 'hotkey', label: '触发快捷键组合' },
  { value: 'url', label: '打开网址' },
  { value: 'path', label: '打开应用/文件' },
  { value: 'open-excel', label: '打开当前 Excel' },
  { value: 'settings', label: '打开设置面板' },
  { value: 'todos', label: '打开待办提醒' },
  { value: 'refresh', label: '刷新表格数据' },
  { value: 'toggle-hide', label: '贴边收起窗口' },
]

const INTERVAL_OPTIONS: ReadonlyArray<{ value: number; label: string }> = [
  { value: 60, label: '每 60 分钟自动轮播' },
  { value: 30, label: '每 30 分钟自动轮播' },
  { value: 15, label: '每 15 分钟自动轮播' },
  { value: 120, label: '每 120 分钟自动轮播' },
  { value: 0, label: '仅手动切换' },
]

const MUSIC_SOURCES: ReadonlyArray<{ value: MusicSourceMode; title: string; sub: string; icon: ReactNode }> = [
  { value: 'smtc', title: '系统媒体', sub: 'Windows SMTC', icon: <EqualizerIcon /> },
  { value: 'local', title: '本地文件夹', sub: 'MP3 / FLAC …', icon: <FolderIcon /> },
  { value: 'web', title: '网页音乐', sub: '球内登录后台播', icon: <GlobeIcon /> },
]

const LIGHT_TITLES: Record<string, string> = { red: '红灯 · 左', yellow: '黄灯 · 中', green: '绿灯 · 右' }

function formatRecordedHotkey(e: ReactKeyboardEvent<HTMLInputElement>): string | null {
  const ignoreOnly = new Set(['Control', 'Shift', 'Alt', 'Meta', 'OS'])
  if (ignoreOnly.has(e.key)) return null

  const parts: string[] = []
  if (e.ctrlKey) parts.push('Ctrl')
  if (e.altKey) parts.push('Alt')
  if (e.shiftKey) parts.push('Shift')
  if (e.metaKey) parts.push('Win')

  const specialMap: Record<string, string> = {
    ' ': 'Space',
    Escape: 'Esc',
    ArrowUp: 'Up',
    ArrowDown: 'Down',
    ArrowLeft: 'Left',
    ArrowRight: 'Right',
    Delete: 'Delete',
    Insert: 'Insert',
    Backspace: 'Backspace',
    Enter: 'Enter',
    Tab: 'Tab',
  }

  let keyName = specialMap[e.key] ?? (e.key.length === 1 ? e.key.toUpperCase() : e.key)
  if (e.code === 'PrintScreen') keyName = 'PrintScreen'
  if (parts.length === 0 && !/^F([1-9]|1\d|2[0-4])$/i.test(keyName) && keyName !== 'PrintScreen') {
    return null
  }
  parts.push(keyName)
  return parts.join('+')
}

function cellKey(rowNumber: number, colIndex: number): string {
  return `${rowNumber}:${colIndex}`
}

function shortenTicketId(idText: string): string {
  const trimmed = idText.trim()
  if (trimmed.length <= 8) return trimmed
  const tailMatch = /(?:^|[-_#])([A-Za-z]?\d{1,4})$/.exec(trimmed)
  if (tailMatch) return `#${tailMatch[1]}`
  return trimmed.slice(-7)
}

function getStatusTone(row: IncidentRow): Tone {
  const text = row.cells.join(' ')
  if (/已完成|已关闭|已解决|done|closed|resolved/i.test(text)) return 'ok'
  if (/p0|p1|紧急|严重|critical|urgent|blocker/i.test(text)) return 'err'
  if (/p2|高|待处理|待确认|high|pending/i.test(text)) return 'warn'
  return 'accent'
}

function collectDirtyEdits(snapshot: DrawerSnapshot | null, drafts: Record<string, string>): CellEdit[] {
  if (!snapshot) return []
  const edits: CellEdit[] = []
  for (const row of snapshot.rows) {
    for (let colOffset = 0; colOffset < row.cells.length; colOffset += 1) {
      const colIndex = colOffset + 2
      const key = cellKey(row.rowNumber, colIndex)
      if (Object.hasOwn(drafts, key) && drafts[key] !== row.cells[colOffset]) {
        edits.push({ rowNumber: row.rowNumber, colIndex, value: drafts[key] })
      }
    }
  }
  return edits
}

function rowIsDirty(row: IncidentRow, drafts: Record<string, string>): boolean {
  return row.cells.some((cellVal, colOffset) => {
    const k = cellKey(row.rowNumber, colOffset + 2)
    return Object.hasOwn(drafts, k) && drafts[k] !== cellVal
  })
}

function blurActiveTextarea(): void {
  if (document.activeElement instanceof HTMLTextAreaElement) {
    document.activeElement.blur()
  }
}

type ViewTransitionDoc = Document & {
  startViewTransition?: (cb: () => void) => { finished: Promise<void> }
}

/** Runs a React state update inside a View Transition (shared-element morph) when supported. */
function runViewTransition(update: () => void, after?: () => void): void {
  const doc = document as ViewTransitionDoc
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (typeof doc.startViewTransition !== 'function' || reduced) {
    update()
    after?.()
    return
  }
  try {
    const transition = doc.startViewTransition(() => {
      flushSync(update)
    })
    void transition.finished.finally(() => after?.())
  } catch {
    update()
    after?.()
  }
}

function syncTextareaHeight(el: HTMLTextAreaElement): void {
  el.style.height = '0px'
  const rawHeight = el.scrollHeight
  const nextHeight = Math.min(Math.max(rawHeight, 30), MAX_TEXTAREA_HEIGHT)
  el.style.height = `${nextHeight}px`
  el.style.overflowY = rawHeight > MAX_TEXTAREA_HEIGHT ? 'auto' : 'hidden'
}

function AutoTextarea({
  value,
  flash,
  placeholder,
  ariaLabel,
  onChange,
  onBlur,
  onKeyDown,
}: {
  value: string
  flash?: 'saved' | 'error'
  placeholder?: string
  ariaLabel: string
  onChange: (next: string) => void
  onBlur: (currentValue: string) => void
  onKeyDown: (e: ReactKeyboardEvent<HTMLTextAreaElement>) => void
}) {
  const ref = useRef<HTMLTextAreaElement | null>(null)

  useLayoutEffect(() => {
    if (ref.current) syncTextareaHeight(ref.current)
  }, [value])

  useEffect(() => {
    const el = ref.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(() => syncTextareaHeight(el))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <textarea
      ref={ref}
      rows={1}
      className="st-textarea"
      aria-label={ariaLabel}
      data-flash={flash}
      value={value}
      placeholder={placeholder}
      spellCheck={false}
      onChange={e => onChange(e.target.value)}
      onBlur={e => onBlur(e.currentTarget.value)}
      onKeyDown={onKeyDown}
    />
  )
}

/** Smoothly animates its width whenever the inner content changes size (Dynamic-Island style). */
function MorphWidth({ children, className }: { children: ReactNode; className?: string }) {
  const innerRef = useRef<HTMLSpanElement | null>(null)
  const [width, setWidth] = useState<number | null>(null)

  useLayoutEffect(() => {
    const el = innerRef.current
    if (!el) return
    const measure = () => setWidth(Math.ceil(el.getBoundingClientRect().width))
    measure()
    if (typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <span className={`st-morph-width ${className ?? ''}`} style={width === null ? undefined : { width }}>
      <span ref={innerRef} className="st-morph-inner">
        {children}
      </span>
    </span>
  )
}

function Switch({ on, onToggle, label }: { on: boolean; onToggle: () => void; label: string }) {
  return (
    <button
      type="button"
      className="st-switch"
      role="switch"
      aria-label={label}
      aria-checked={on}
      data-on={on ? 'true' : undefined}
      onClick={e => {
        e.stopPropagation()
        onToggle()
      }}
    >
      <span className="st-switch-thumb" />
    </button>
  )
}

export function StageWorkspace() {
  const [snapshot, setSnapshot] = useState<DrawerSnapshot | null>(null)
  const [loading, setLoading] = useState(true)
  const [prefs, setPrefs] = useState<DesktopPreferences>({
    theme: 'system',
    resolvedTheme: 'light',
    alwaysOnTop: true,
    displayId: null,
    hidden: false,
    stageWidth: 344,
    showCat: true,
    showPlayer: true,
    musicSource: 'smtc',
    musicFolder: '',
    musicWebUrl: '',
    musicVolume: 65,
    trafficLights: DEFAULT_SHORTCUTS,
    todos: [],
    todoIntervalMinutes: 60,
  })
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [settingsTab, setSettingsTab] = useState<SettingsTab>('general')
  const [pathInput, setPathInput] = useState('')
  const [webMusicUrlInput, setWebMusicUrlInput] = useState('')
  const [shortcutDrafts, setShortcutDrafts] = useState<TrafficLightShortcut[]>([...DEFAULT_SHORTCUTS])
  const [recordingIdx, setRecordingIdx] = useState<number | null>(null)
  const [hoveredLightId, setHoveredLightId] = useState<string | null>(null)
  const [lightsExpanded, setLightsExpanded] = useState(false)
  const [firedLightId, setFiredLightId] = useState<string | null>(null)
  const [todoStageOpen, setTodoStageOpen] = useState(false)
  const [selectedTodoIndex, setSelectedTodoIndex] = useState(0)
  const [bubblePreviewSignal, setBubblePreviewSignal] = useState(0)
  const [settingsTodoInput, setSettingsTodoInput] = useState('')

  const [activeRowNumber, setActiveRowNumber] = useState<number | null>(null)
  const [hoveredRow, setHoveredRow] = useState<number | null>(null)
  const [stageWidth, setStageWidth] = useState(344)
  const [resizing, setResizing] = useState(false)

  const [drafts, setDrafts] = useState<Record<string, string>>({})
  const [fieldStatus, setFieldStatus] = useState<Record<string, FieldSaveState>>({})
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const [stale, setStale] = useState(false)
  const [conflict, setConflict] = useState(false)
  const [confirmRefresh, setConfirmRefresh] = useState(false)
  const [bannerError, setBannerError] = useState<string | null>(null)
  const [globalSavedPulse, setGlobalSavedPulse] = useState(false)
  const [shortcutsSavedPulse, setShortcutsSavedPulse] = useState(false)

  const snapshotRef = useRef<DrawerSnapshot | null>(null)
  const draftsRef = useRef<Record<string, string>>({})
  const versionRef = useRef<string | null>(null)
  const conflictRef = useRef(false)
  const resizingRef = useRef(false)
  const saveQueueRef = useRef<Promise<unknown>>(Promise.resolve())
  const hoverInTimerRef = useRef<number | null>(null)
  const hoverOutTimerRef = useRef<number | null>(null)
  const lightsLeaveTimerRef = useRef<number | null>(null)
  const flashTimersRef = useRef<Map<string, number>>(new Map())
  const savedPulseTimerRef = useRef<number | null>(null)
  const firedTimerRef = useRef<number | null>(null)
  const miniCardRefs = useRef<Map<number, HTMLDivElement>>(new Map())

  snapshotRef.current = snapshot
  draftsRef.current = drafts
  conflictRef.current = conflict
  resizingRef.current = resizing

  const dirtyEdits = useMemo(() => collectDirtyEdits(snapshot, drafts), [snapshot, drafts])
  const hasDirty = dirtyEdits.length > 0
  const hasSaving = Object.values(fieldStatus).some(s => s === 'saving')
  const hasFieldError = Object.values(fieldStatus).some(s => s === 'error')
  const activeRow = useMemo(
    () => (activeRowNumber === null ? null : snapshot?.rows.find(r => r.rowNumber === activeRowNumber) ?? null),
    [activeRowNumber, snapshot],
  )

  const clearHoverTimers = useCallback(() => {
    if (hoverInTimerRef.current !== null) {
      window.clearTimeout(hoverInTimerRef.current)
      hoverInTimerRef.current = null
    }
    if (hoverOutTimerRef.current !== null) {
      window.clearTimeout(hoverOutTimerRef.current)
      hoverOutTimerRef.current = null
    }
  }, [])

  const setLightsHoverWithGrace = useCallback((enter: boolean) => {
    if (lightsLeaveTimerRef.current !== null) {
      window.clearTimeout(lightsLeaveTimerRef.current)
      lightsLeaveTimerRef.current = null
    }
    if (enter) {
      setLightsExpanded(true)
    } else {
      lightsLeaveTimerRef.current = window.setTimeout(() => {
        lightsLeaveTimerRef.current = null
        setLightsExpanded(false)
        setHoveredLightId(null)
      }, 200)
    }
  }, [])

  useEffect(() => () => {
    clearHoverTimers()
    if (lightsLeaveTimerRef.current !== null) window.clearTimeout(lightsLeaveTimerRef.current)
    for (const timer of flashTimersRef.current.values()) window.clearTimeout(timer)
    if (savedPulseTimerRef.current !== null) window.clearTimeout(savedPulseTimerRef.current)
    if (firedTimerRef.current !== null) window.clearTimeout(firedTimerRef.current)
  }, [clearHoverTimers])

  // Global transparent click-through hit-testing
  useEffect(() => {
    let lastInteractive: boolean | null = null
    const pushInteractive = (next: boolean) => {
      if (lastInteractive === next) return
      lastInteractive = next
      window.stageApi.setInteractive(next)
    }

    const onPointerMove = (e: PointerEvent) => {
      if (resizingRef.current) {
        pushInteractive(true)
        return
      }
      const el = document.elementFromPoint(e.clientX, e.clientY)
      pushInteractive(Boolean(el?.closest('[data-interactive="true"]')))
    }

    const onMouseLeave = () => {
      if (!resizingRef.current) pushInteractive(false)
    }

    const offBlur = window.stageApi.onWindowBlur(() => {
      lastInteractive = null
    })

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('mouseleave', onMouseLeave)
    return () => {
      offBlur()
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('mouseleave', onMouseLeave)
    }
  }, [])

  const triggerGlobalSavedPulse = useCallback(() => {
    setGlobalSavedPulse(true)
    if (savedPulseTimerRef.current !== null) window.clearTimeout(savedPulseTimerRef.current)
    savedPulseTimerRef.current = window.setTimeout(() => {
      setGlobalSavedPulse(false)
      savedPulseTimerRef.current = null
    }, 2600)
  }, [])

  const markFieldSaved = useCallback((key: string) => {
    const prevTimer = flashTimersRef.current.get(key)
    if (prevTimer !== undefined) window.clearTimeout(prevTimer)
    setFieldStatus(prev => ({ ...prev, [key]: 'saved' }))
    const timer = window.setTimeout(() => {
      flashTimersRef.current.delete(key)
      setFieldStatus(prev => {
        if (prev[key] !== 'saved') return prev
        const next = { ...prev }
        delete next[key]
        return next
      })
    }, 1400)
    flashTimersRef.current.set(key, timer)
  }, [])

  const applySnapshot = useCallback((next: DrawerSnapshot) => {
    snapshotRef.current = next
    versionRef.current = next.version
    setSnapshot(next)
    setPathInput(next.excelPath)
    setDrafts({})
    setFieldStatus({})
    setFieldErrors({})
    setStale(false)
    setConflict(false)
    setConfirmRefresh(false)
    setBannerError(null)
    setActiveRowNumber(prev => (prev !== null && next.rows.some(r => r.rowNumber === prev) ? prev : null))
  }, [])

  const loadData = useCallback(async (sheetName?: string) => {
    setLoading(true)
    setBannerError(null)
    try {
      const next = await window.stageApi.invoke<DrawerSnapshot>('load', sheetName ? { sheetName } : {})
      applySnapshot(next)
    } catch (err) {
      setBannerError(err instanceof Error ? err.message : '加载事件单失败')
    } finally {
      setLoading(false)
    }
  }, [applySnapshot])

  useEffect(() => {
    const syncPrefs = (p: DesktopPreferences) => {
      setPrefs(p)
      setStageWidth(p.stageWidth)
      setWebMusicUrlInput(p.musicWebUrl)
      setShortcutDrafts(p.trafficLights.map(item => ({ ...item })))
    }
    void window.stageApi.getPrefs().then(syncPrefs)
    void loadData()

    const offPrefs = window.stageApi.onPrefsChanged((p) => {
      syncPrefs(p)
      if (!p.showCat) setTodoStageOpen(false)
    })
    const offBlur = window.stageApi.onWindowBlur(() => blurActiveTextarea())
    const offRefresh = window.stageApi.onTriggerRefresh(() => {
      void loadData(snapshotRef.current?.activeSheet ?? undefined)
    })
    return () => {
      offPrefs()
      offBlur()
      offRefresh()
    }
  }, [loadData])

  const checkStatus = useCallback(async () => {
    if (loading || !snapshotRef.current?.exists) return
    try {
      const res = await window.stageApi.invoke<StatusCheckResult>('check-status', {
        knownVersion: versionRef.current,
      })
      if (res.stale) {
        setStale(true)
        if (collectDirtyEdits(snapshotRef.current, draftsRef.current).length > 0) {
          setConflict(true)
        }
      }
    } catch {
      // Ignore transient poll errors
    }
  }, [loading])

  useEffect(() => {
    if (prefs.hidden) return
    const timer = window.setInterval(() => void checkStatus(), POLL_INTERVAL_MS)
    const onFocus = () => void checkStatus()
    window.addEventListener('focus', onFocus)
    return () => {
      window.clearInterval(timer)
      window.removeEventListener('focus', onFocus)
    }
  }, [checkStatus, prefs.hidden])

  const enqueueSave = useCallback(<T,>(task: () => Promise<T>): Promise<T> => {
    const next = saveQueueRef.current.catch(() => undefined).then(task)
    saveQueueRef.current = next
    return next
  }, [])

  const saveCell = useCallback((
    rowNumber: number,
    colIndex: number,
    value: string,
    forceOverwrite = false,
  ): Promise<boolean> => {
    return enqueueSave(async () => {
      const snap = snapshotRef.current
      if (!snap || !snap.activeSheet) return false
      const targetRow = snap.rows.find(r => r.rowNumber === rowNumber)
      if (!targetRow) return false

      const committed = targetRow.cells[colIndex - 2]
      const key = cellKey(rowNumber, colIndex)
      if (value === committed && fieldStatus[key] !== 'error') {
        setDrafts(prev => {
          if (!Object.hasOwn(prev, key)) return prev
          const copy = { ...prev }
          delete copy[key]
          return copy
        })
        return true
      }

      if (conflictRef.current && !forceOverwrite) {
        setFieldStatus(prev => ({ ...prev, [key]: 'error' }))
        setFieldErrors(prev => ({ ...prev, [key]: 'Excel 已更新，请先刷新或选择覆盖' }))
        return false
      }

      setFieldStatus(prev => ({ ...prev, [key]: 'saving' }))
      setFieldErrors(prev => {
        if (!Object.hasOwn(prev, key)) return prev
        const copy = { ...prev }
        delete copy[key]
        return copy
      })

      try {
        const res = await window.stageApi.invoke<SaveResult>('save-cell', {
          sheetName: snap.activeSheet,
          rowNumber,
          colIndex,
          value,
          expectedVersion: versionRef.current,
          forceOverwrite,
        })

        if (res.saved) {
          versionRef.current = res.version
          setSnapshot(prev => {
            if (!prev) return prev
            const updatedRows = prev.rows.map(row => {
              if (row.rowNumber !== rowNumber) return row
              const nextCells = [...row.cells]
              nextCells[colIndex - 2] = value
              return { ...row, cells: nextCells }
            })
            return { ...prev, rows: updatedRows, version: res.version }
          })
          setDrafts(prev => {
            if (prev[key] !== value) return prev
            const copy = { ...prev }
            delete copy[key]
            return copy
          })
          setStale(false)
          setConflict(false)
          setBannerError(null)
          markFieldSaved(key)
          triggerGlobalSavedPulse()
          return true
        }

        if (res.conflict) {
          setStale(true)
          setConflict(true)
          setFieldStatus(prev => ({ ...prev, [key]: 'error' }))
          setFieldErrors(prev => ({ ...prev, [key]: '硬盘 Excel 已更新，自动保存已暂停' }))
          return false
        }

        setFieldStatus(prev => ({ ...prev, [key]: 'error' }))
        setFieldErrors(prev => ({ ...prev, [key]: res.error ?? '保存失败' }))
        return false
      } catch (err) {
        setFieldStatus(prev => ({ ...prev, [key]: 'error' }))
        setFieldErrors(prev => ({ ...prev, [key]: err instanceof Error ? err.message : '保存失败' }))
        return false
      }
    })
  }, [enqueueSave, fieldStatus, markFieldSaved, triggerGlobalSavedPulse])

  const saveAllDirty = useCallback((forceOverwrite = false): Promise<boolean> => {
    return enqueueSave(async () => {
      const snap = snapshotRef.current
      if (!snap || !snap.activeSheet) return false
      const edits = collectDirtyEdits(snap, draftsRef.current)
      if (edits.length === 0) {
        setBannerError(null)
        return true
      }

      if (conflictRef.current && !forceOverwrite) return false

      setFieldStatus(prev => {
        const next = { ...prev }
        for (const edit of edits) next[cellKey(edit.rowNumber, edit.colIndex)] = 'saving'
        return next
      })

      try {
        const res = await window.stageApi.invoke<SaveResult>('save-batch', {
          sheetName: snap.activeSheet,
          edits,
          expectedVersion: versionRef.current,
          forceOverwrite,
        })

        if (res.saved) {
          versionRef.current = res.version
          const editMap = new Map(edits.map(e => [cellKey(e.rowNumber, e.colIndex), e.value]))
          setSnapshot(prev => {
            if (!prev) return prev
            const updatedRows = prev.rows.map(row => {
              const nextCells = [...row.cells]
              let touched = false
              for (let colOffset = 0; colOffset < row.cells.length; colOffset += 1) {
                const v = editMap.get(cellKey(row.rowNumber, colOffset + 2))
                if (v !== undefined) {
                  nextCells[colOffset] = v
                  touched = true
                }
              }
              return touched ? { ...row, cells: nextCells } : row
            })
            return { ...prev, rows: updatedRows, version: res.version }
          })
          setDrafts(prev => {
            const copy = { ...prev }
            for (const edit of edits) {
              const k = cellKey(edit.rowNumber, edit.colIndex)
              if (copy[k] === edit.value) delete copy[k]
            }
            return copy
          })
          setFieldErrors(prev => {
            const copy = { ...prev }
            for (const edit of edits) delete copy[cellKey(edit.rowNumber, edit.colIndex)]
            return copy
          })
          for (const edit of edits) markFieldSaved(cellKey(edit.rowNumber, edit.colIndex))
          setStale(false)
          setConflict(false)
          setBannerError(null)
          triggerGlobalSavedPulse()
          return true
        }

        const markAllError = () =>
          setFieldStatus(prev => {
            const next = { ...prev }
            for (const edit of edits) next[cellKey(edit.rowNumber, edit.colIndex)] = 'error'
            return next
          })

        if (res.conflict) {
          setStale(true)
          setConflict(true)
          markAllError()
          return false
        }

        markAllError()
        setBannerError(res.error ?? '保存失败')
        return false
      } catch (err) {
        setBannerError(err instanceof Error ? err.message : '保存失败')
        return false
      }
    })
  }, [enqueueSave, markFieldSaved, triggerGlobalSavedPulse])

  const handleRefreshClick = useCallback(() => {
    if (hasDirty && !stale) {
      setConfirmRefresh(true)
      return
    }
    void loadData(snapshotRef.current?.activeSheet ?? undefined)
  }, [hasDirty, loadData, stale])

  const handleToggleHidden = useCallback((nextHidden: boolean) => {
    setSettingsOpen(false)
    setTodoStageOpen(false)
    if (nextHidden) window.stageApi.setInteractive(false)
    void window.stageApi.updatePrefs({ hidden: nextHidden })
  }, [])

  const handleToggleTodoStage = useCallback(() => {
    clearHoverTimers()
    blurActiveTextarea()
    setActiveRowNumber(null)
    setTodoStageOpen(prev => !prev)
  }, [clearHoverTimers])

  const openSettingsTab = useCallback((tab: SettingsTab) => {
    setSettingsTab(tab)
    setSettingsOpen(true)
  }, [])

  const handleExecuteTrafficLight = useCallback(async (light: TrafficLightShortcut) => {
    setFiredLightId(light.id)
    if (firedTimerRef.current !== null) window.clearTimeout(firedTimerRef.current)
    firedTimerRef.current = window.setTimeout(() => {
      setFiredLightId(null)
      firedTimerRef.current = null
    }, 620)

    switch (light.actionType) {
      case 'hotkey': {
        if (!light.target.trim()) return openSettingsTab('shortcuts')
        const ok = await window.stageApi.triggerHotkey(light.target)
        if (!ok) setBannerError(`无效快捷键或无法发送：${light.target}`)
        return
      }
      case 'url': {
        if (!light.target.trim()) return openSettingsTab('shortcuts')
        const ok = await window.stageApi.openExternal(light.target)
        if (!ok) setBannerError(`无法打开网址：${light.target}`)
        return
      }
      case 'path': {
        if (!light.target.trim()) return openSettingsTab('shortcuts')
        const ok = await window.stageApi.openPath(light.target)
        if (!ok) setBannerError(`无法打开路径：${light.target}`)
        return
      }
      case 'open-excel': {
        const ok = await window.stageApi.openBoundExcel()
        if (!ok) setBannerError('无法打开绑定的 Excel 文件')
        return
      }
      case 'settings': {
        setSettingsTab('general')
        setSettingsOpen(v => !v)
        return
      }
      case 'todos': {
        if (prefs.showCat) handleToggleTodoStage()
        else openSettingsTab('todos')
        return
      }
      case 'refresh':
        handleRefreshClick()
        return
      case 'toggle-hide':
        handleToggleHidden(true)
        return
    }
  }, [handleRefreshClick, handleToggleHidden, handleToggleTodoStage, openSettingsTab, prefs.showCat])

  const handleUpdateTodos = useCallback((nextTodos: TodoItem[], nextInterval?: number) => {
    void window.stageApi.updatePrefs({
      todos: nextTodos,
      ...(typeof nextInterval === 'number' ? { todoIntervalMinutes: nextInterval } : {}),
    })
  }, [])

  const addSettingsTodo = useCallback(() => {
    const text = settingsTodoInput.trim()
    if (!text) return
    handleUpdateTodos([...prefs.todos, { id: `todo-${Date.now().toString(36)}`, text: text.slice(0, 120), done: false }])
    setSettingsTodoInput('')
  }, [handleUpdateTodos, prefs.todos, settingsTodoInput])

  const handleSaveShortcuts = useCallback(() => {
    void window.stageApi.updatePrefs({ trafficLights: shortcutDrafts }).then(() => {
      triggerGlobalSavedPulse()
      setShortcutsSavedPulse(true)
      window.setTimeout(() => setShortcutsSavedPulse(false), 1800)
    })
  }, [shortcutDrafts, triggerGlobalSavedPulse])

  const patchShortcut = useCallback((idx: number, patch: Partial<TrafficLightShortcut>) => {
    setShortcutDrafts(prev => {
      const next = [...prev]
      next[idx] = { ...next[idx], ...patch }
      return next
    })
  }, [])

  const handleRailMouseEnter = useCallback((rowNumber: number) => {
    clearHoverTimers()
    if (hoveredRow !== null) {
      setHoveredRow(rowNumber)
      return
    }
    hoverInTimerRef.current = window.setTimeout(() => {
      hoverInTimerRef.current = null
      setHoveredRow(rowNumber)
    }, HOVER_IN_DELAY_MS)
  }, [clearHoverTimers, hoveredRow])

  const handleRailMouseLeave = useCallback((rowNumber: number) => {
    clearHoverTimers()
    hoverOutTimerRef.current = window.setTimeout(() => {
      hoverOutTimerRef.current = null
      setHoveredRow(prev => (prev === rowNumber ? null : prev))
    }, HOVER_OUT_DELAY_MS)
  }, [clearHoverTimers])

  /** Opens / switches / closes the foreground card with a shared-element morph from its rail card. */
  const transitionToRow = useCallback((nextRow: number | null) => {
    const current = activeRowNumber
    if (current === nextRow) return
    const opening = current === null && nextRow !== null
    const closing = current !== null && nextRow === null
    const miniEl = opening
      ? miniCardRefs.current.get(nextRow)
      : closing
        ? miniCardRefs.current.get(current)
        : undefined

    if (opening && miniEl) miniEl.style.viewTransitionName = MORPH_NAME

    runViewTransition(
      () => {
        setTodoStageOpen(false)
        setActiveRowNumber(nextRow)
        if (opening && miniEl) miniEl.style.viewTransitionName = ''
        if (closing && miniEl) miniEl.style.viewTransitionName = MORPH_NAME
      },
      () => {
        if (miniEl) miniEl.style.viewTransitionName = ''
      },
    )
  }, [activeRowNumber])

  const handleSelectStage = useCallback((rowNumber: number) => {
    clearHoverTimers()
    blurActiveTextarea()
    transitionToRow(activeRowNumber === rowNumber ? null : rowNumber)
  }, [activeRowNumber, clearHoverTimers, transitionToRow])

  const handleCloseStage = useCallback(() => {
    blurActiveTextarea()
    transitionToRow(null)
  }, [transitionToRow])

  const handleOpenHyperlink = useCallback((e: ReactMouseEvent, url: string | null) => {
    e.stopPropagation()
    if (!url) return
    void window.stageApi.openExternal(url)
  }, [])

  const handleStartResize = useCallback((e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return
    e.preventDefault()
    e.stopPropagation()
    const startX = e.clientX
    const startWidth = stageWidth
    setResizing(true)

    const onMove = (ev: PointerEvent) => {
      const delta = startX - ev.clientX
      setStageWidth(Math.round(Math.min(MAX_STAGE_WIDTH, Math.max(MIN_STAGE_WIDTH, startWidth + delta))))
    }
    const onUp = () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
      setResizing(false)
      setStageWidth(current => {
        void window.stageApi.updatePrefs({ stageWidth: current })
        return current
      })
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
  }, [stageWidth])

  const handleApplyPath = useCallback(async () => {
    const trimmed = pathInput.trim()
    if (!trimmed) return
    setLoading(true)
    try {
      const next = await window.stageApi.invoke<DrawerSnapshot>('set-config', { excelPath: trimmed })
      applySnapshot(next)
      setSettingsOpen(false)
    } catch (err) {
      setBannerError(err instanceof Error ? err.message : '更新路径失败')
    } finally {
      setLoading(false)
    }
  }, [applySnapshot, pathInput])

  const handleBrowseExcel = useCallback(async () => {
    const picked = await window.stageApi.pickExcelFile()
    if (picked) {
      applySnapshot(picked)
      setSettingsOpen(false)
    }
  }, [applySnapshot])

  const handleSwitchSheet = useCallback(async (nextSheet: string) => {
    if (!nextSheet) return
    if (hasDirty && !conflict) {
      const ok = await saveAllDirty(false)
      if (!ok) return
    }
    setLoading(true)
    try {
      const next = await window.stageApi.invoke<DrawerSnapshot>('set-config', {
        excelPath: snapshotRef.current?.excelPath ?? pathInput.trim(),
        preferredSheet: nextSheet,
      })
      applySnapshot(next)
    } catch (err) {
      setBannerError(err instanceof Error ? err.message : '切换工作表失败')
    } finally {
      setLoading(false)
    }
  }, [applySnapshot, conflict, hasDirty, pathInput, saveAllDirty])

  const handleCreateSample = useCallback(async () => {
    setLoading(true)
    try {
      const next = await window.stageApi.invoke<DrawerSnapshot>('create-sample', {
        excelPath: pathInput.trim() || undefined,
      })
      applySnapshot(next)
      setSettingsOpen(false)
    } catch (err) {
      setBannerError(err instanceof Error ? err.message : '生成示例 Excel 失败')
    } finally {
      setLoading(false)
    }
  }, [applySnapshot, pathInput])

  /* ------------------------------------------------------------------ */
  /* Hidden: slim edge handle                                            */
  /* ------------------------------------------------------------------ */
  if (prefs.hidden) {
    const alertTone = hasFieldError || conflict ? 'err' : stale ? 'warn' : hasDirty ? 'accent' : null
    return (
      <div className="st-root" data-theme={prefs.resolvedTheme}>
        <button
          type="button"
          className="st-peek"
          data-interactive="true"
          title="展开事件单前台调度台 (Alt+Shift+E)"
          onClick={() => handleToggleHidden(false)}
        >
          <span className="st-peek-glow" aria-hidden="true" />
          {alertTone && <span className="st-peek-dot" data-tone={alertTone} />}
          <PeekLeftIcon />
        </button>
      </div>
    )
  }

  /* ------------------------------------------------------------------ */
  /* Status island                                                       */
  /* ------------------------------------------------------------------ */
  let statusState: 'idle' | 'busy' | 'dirty' | 'warn' | 'error' | 'saved' = 'idle'
  let statusLabel = '已保存'

  if (loading) {
    statusState = 'busy'
    statusLabel = '加载中'
  } else if (hasSaving) {
    statusState = 'busy'
    statusLabel = '保存中'
  } else if (conflict) {
    statusState = 'warn'
    statusLabel = '有冲突'
  } else if (hasFieldError || bannerError) {
    statusState = 'error'
    statusLabel = '重试保存'
  } else if (hasDirty) {
    statusState = 'dirty'
    statusLabel = `保存 ${dirtyEdits.length}`
  } else if (globalSavedPulse) {
    statusState = 'saved'
    statusLabel = '已保存'
  } else if (snapshot?.activeSheet) {
    statusState = stale ? 'warn' : 'idle'
    statusLabel = snapshot.activeSheet
  }

  const railBottomOffset = prefs.showCat && prefs.showPlayer ? 224 : prefs.showCat ? 144 : prefs.showPlayer ? 98 : 20

  const rootVars = {
    '--st-stage-width': `${stageWidth}px`,
    '--st-rail-bottom': `${railBottomOffset}px`,
  } as CSSProperties

  const hoveredLight = prefs.trafficLights.find(l => l.id === hoveredLightId) ?? null
  const activeTabIndex = SETTINGS_TABS.findIndex(t => t.id === settingsTab)
  const rows = snapshot?.rows ?? []
  const activeRowDirtyCount = activeRow
    ? activeRow.cells.filter((c, i) => {
        const k = cellKey(activeRow.rowNumber, i + 2)
        return Object.hasOwn(drafts, k) && drafts[k] !== c
      }).length
    : 0
  const pendingTodoCount = prefs.todos.filter(t => !t.done).length

  return (
    <div
      className="st-root"
      data-theme={prefs.resolvedTheme}
      data-resizing={resizing ? 'true' : undefined}
      style={rootVars}
    >
      {/* ============ Top: status island + traffic lights + banners + settings ============ */}
      <div className="st-top">
        <div className="st-island-shell">
          <div
            className="st-island st-glass"
            data-interactive="true"
            data-state={statusState}
            data-open={settingsOpen ? 'true' : undefined}
          >
            <button
              type="button"
              className="st-status"
              data-state={statusState}
              title={hasDirty || hasFieldError ? '点击立即保存修改到 Excel' : '失焦自动保存 · 悬停展开红绿灯快捷键'}
              onMouseEnter={() => setLightsHoverWithGrace(true)}
              onMouseLeave={() => setLightsHoverWithGrace(false)}
              onClick={() => {
                if (hasDirty || hasFieldError) void saveAllDirty(false)
                else void checkStatus()
              }}
            >
              <span className="st-status-dot" data-state={statusState}>
                {statusState === 'saved' && <SaveCheckIcon />}
              </span>
              <MorphWidth className="st-status-label-wrap">
                <span key={statusLabel} className="st-status-label">
                  {statusLabel}
                </span>
              </MorphWidth>
            </button>

            <span className="st-island-sep" aria-hidden="true" />

            <button
              type="button"
              className="st-icon-btn"
              data-size="sm"
              title={stale ? '检测到硬盘 Excel 已更新，点击刷新' : '从硬盘刷新 Excel'}
              disabled={loading}
              onClick={handleRefreshClick}
            >
              <RefreshIcon spinning={loading} />
              {stale && <span className="st-badge-dot" />}
            </button>

            <button
              type="button"
              className="st-icon-btn st-gear"
              data-size="sm"
              data-active={settingsOpen ? 'true' : undefined}
              title="工作表、挂件与快捷设置"
              onClick={() => setSettingsOpen(v => !v)}
            >
              <SettingsIcon />
            </button>

            <button
              type="button"
              className="st-icon-btn"
              data-size="sm"
              title="贴边收起 (Alt+Shift+E)"
              onClick={() => handleToggleHidden(true)}
            >
              <CollapseRightIcon />
            </button>
          </div>

          {/* Separated macOS traffic lights, left-docked under the island */}
          <div
            className="st-lights"
            data-interactive="true"
            data-expanded={lightsExpanded ? 'true' : undefined}
            onMouseEnter={() => setLightsHoverWithGrace(true)}
            onMouseLeave={() => setLightsHoverWithGrace(false)}
          >
            {prefs.trafficLights.map(light => (
              <button
                key={light.id}
                type="button"
                className="st-light"
                data-color={light.id}
                data-fired={firedLightId === light.id ? 'true' : undefined}
                aria-label={light.label}
                title={light.target ? `${light.label} (${light.target}) · 右键自定义` : `${light.label} · 右键自定义`}
                onMouseDown={e => e.preventDefault()}
                onMouseEnter={() => setHoveredLightId(light.id)}
                onMouseLeave={() => setHoveredLightId(prev => (prev === light.id ? null : prev))}
                onContextMenu={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  openSettingsTab('shortcuts')
                }}
                onClick={() => void handleExecuteTrafficLight(light)}
              >
                <TrafficLightGlyph actionType={light.actionType} />
              </button>
            ))}
            <span className="st-light-tip" data-visible={hoveredLight && lightsExpanded ? 'true' : undefined}>
              {hoveredLight && (
                <>
                  <span className="st-light-tip-label">{hoveredLight.label}</span>
                  {hoveredLight.actionType === 'hotkey' && hoveredLight.target && (
                    <kbd className="st-kbd">{hoveredLight.target}</kbd>
                  )}
                </>
              )}
            </span>
          </div>
        </div>

        {confirmRefresh && (
          <div className="st-banner st-glass" data-interactive="true" data-tone="warn">
            <span className="st-banner-icon"><WarnIcon /></span>
            <span className="st-banner-text">当前有未保存修改，刷新将丢弃未落盘内容</span>
            <div className="st-banner-actions">
              <button
                type="button"
                className="st-btn"
                data-size="sm"
                data-variant="primary"
                onClick={() => {
                  setConfirmRefresh(false)
                  void loadData(snapshot?.activeSheet ?? undefined)
                }}
              >
                刷新
              </button>
              <button type="button" className="st-btn" data-size="sm" data-variant="ghost" onClick={() => setConfirmRefresh(false)}>
                取消
              </button>
            </div>
          </div>
        )}

        {!confirmRefresh && (stale || conflict) && (
          <div className="st-banner st-glass" data-interactive="true" data-tone={conflict ? 'error' : 'warn'}>
            <span className="st-banner-icon"><WarnIcon /></span>
            <span className="st-banner-text">
              {conflict ? '硬盘 Excel 已有更新，存在本地修改，自动保存已暂停' : '检测到 Excel 已更新，当前非最新数据，请先刷新'}
            </span>
            <div className="st-banner-actions">
              <button
                type="button"
                className="st-btn"
                data-size="sm"
                data-variant={conflict ? 'ghost' : 'primary'}
                onClick={() => void loadData(snapshot?.activeSheet ?? undefined)}
              >
                {conflict ? '放弃并刷新' : '刷新'}
              </button>
              {conflict && (
                <button type="button" className="st-btn" data-size="sm" data-variant="danger" onClick={() => void saveAllDirty(true)}>
                  覆盖保存
                </button>
              )}
            </div>
          </div>
        )}

        {bannerError && !conflict && (
          <div className="st-banner st-glass" data-interactive="true" data-tone="error">
            <span className="st-banner-icon"><WarnIcon /></span>
            <span className="st-banner-text">{bannerError}</span>
            <button type="button" className="st-icon-btn" data-size="sm" title="关闭" onClick={() => setBannerError(null)}>
              <CloseIcon />
            </button>
          </div>
        )}

        {settingsOpen && (
          <div className="st-sheet st-glass" data-interactive="true">
            <div className="st-sheet-head">
              <div className="st-sheet-title-block">
                <span className="st-sheet-title">调度台设置</span>
                <span className="st-sheet-sub">DSH · Chrome · Windows 三端共享同一份 Excel</span>
              </div>
              <button type="button" className="st-icon-btn" title="关闭设置" onClick={() => setSettingsOpen(false)}>
                <CloseIcon />
              </button>
            </div>

            <div className="st-seg" role="tablist" style={{ '--st-seg-index': activeTabIndex } as CSSProperties}>
              <span className="st-seg-thumb" aria-hidden="true" />
              {SETTINGS_TABS.map(tab => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  className="st-seg-btn"
                  aria-selected={settingsTab === tab.id}
                  data-active={settingsTab === tab.id ? 'true' : undefined}
                  onClick={() => setSettingsTab(tab.id)}
                >
                  {tab.label}
                  {tab.id === 'todos' && pendingTodoCount > 0 && <span className="st-seg-count">{pendingTodoCount}</span>}
                </button>
              ))}
            </div>

            <div className="st-sheet-body" key={settingsTab}>
              {settingsTab === 'general' && (
                <>
                  <section className="st-section">
                    <div className="st-section-label">
                      <span className="st-section-icon"><SheetIcon /></span>
                      <span>工作表</span>
                      <span className="st-section-meta">
                        {snapshot ? `共 ${snapshot.totalDataRows} 条 · 展示前 ${snapshot.rows.length} 条` : ''}
                      </span>
                    </div>
                    <select
                      className="st-select"
                      value={snapshot?.activeSheet ?? ''}
                      disabled={!snapshot || snapshot.sheets.length === 0}
                      onChange={e => void handleSwitchSheet(e.target.value)}
                    >
                      {!snapshot?.activeSheet && <option value="">请选择工作表...</option>}
                      {(snapshot?.sheets ?? []).map(name => (
                        <option key={name} value={name}>
                          {name}{name === snapshot?.todaySheetName ? '（今日）' : ''}
                        </option>
                      ))}
                    </select>
                    <span className="st-hint">默认匹配当日工作表 {snapshot?.todaySheetName ?? ''}</span>
                  </section>

                  <section className="st-section">
                    <div className="st-section-label">
                      <span className="st-section-icon"><FolderIcon /></span>
                      <span>本地 Excel 文件 (.xlsx)</span>
                    </div>
                    <div className="st-input-row">
                      <input
                        type="text"
                        className="st-input"
                        value={pathInput}
                        placeholder="例如 D:\Tickets\incidents.xlsx"
                        spellCheck={false}
                        onChange={e => setPathInput(e.target.value)}
                        onKeyDown={e => {
                          if (e.key === 'Enter') void handleApplyPath()
                        }}
                      />
                      <button type="button" className="st-btn" onClick={() => void handleBrowseExcel()}>浏览</button>
                      <button type="button" className="st-btn" data-variant="primary" onClick={() => void handleApplyPath()}>应用</button>
                    </div>
                  </section>

                  <section className="st-section">
                    <div className="st-toggle-row" onClick={() => void window.stageApi.updatePrefs({ showCat: !prefs.showCat })}>
                      <span className="st-toggle-tile" data-tone="holo"><CatGlyphIcon /></span>
                      <div className="st-toggle-meta">
                        <span className="st-toggle-title">键盘小猫 · 全息待办</span>
                        <span className="st-toggle-sub">随全局按键拍键盘，面前悬浮全息待办小卡</span>
                      </div>
                      <Switch
                        on={prefs.showCat}
                        label="显示键盘小猫"
                        onToggle={() => void window.stageApi.updatePrefs({ showCat: !prefs.showCat })}
                      />
                    </div>
                    <div className="st-toggle-row" onClick={() => void window.stageApi.updatePrefs({ showPlayer: !prefs.showPlayer })}>
                      <span className="st-toggle-tile" data-tone="accent"><OrbGlyphIcon /></span>
                      <div className="st-toggle-meta">
                        <span className="st-toggle-title">液态水滴播放器</span>
                        <span className="st-toggle-sub">水位随音量升降 · 滚轮调音量 · 右键切换音源</span>
                      </div>
                      <Switch
                        on={prefs.showPlayer}
                        label="显示水滴播放器"
                        onToggle={() => void window.stageApi.updatePrefs({ showPlayer: !prefs.showPlayer })}
                      />
                    </div>
                  </section>

                  {prefs.showPlayer && (
                    <section className="st-section">
                      <div className="st-section-label">
                        <span className="st-section-icon"><EqualizerIcon /></span>
                        <span>音乐播放源</span>
                        <span className="st-section-meta">音量 {prefs.musicVolume}%</span>
                      </div>
                      <div className="st-source-grid">
                        {MUSIC_SOURCES.map(src => (
                          <button
                            key={src.value}
                            type="button"
                            className="st-source"
                            data-active={prefs.musicSource === src.value ? 'true' : undefined}
                            onClick={() => void window.stageApi.updatePrefs({ musicSource: src.value })}
                          >
                            <span className="st-source-icon">{src.icon}</span>
                            <span className="st-source-title">{src.title}</span>
                            <span className="st-source-sub">{src.sub}</span>
                          </button>
                        ))}
                      </div>

                      {prefs.musicSource === 'local' && (
                        <div className="st-input-row">
                          <input
                            type="text"
                            className="st-input"
                            readOnly
                            value={prefs.musicFolder || '未选择本地音乐文件夹'}
                            title={prefs.musicFolder}
                          />
                          <button type="button" className="st-btn" onClick={() => void window.stageApi.pickMusicFolder()}>选择</button>
                          {prefs.musicFolder && (
                            <button
                              type="button"
                              className="st-btn"
                              data-variant="ghost"
                              onClick={() => void window.stageApi.updatePrefs({ musicFolder: '', musicSource: 'smtc' })}
                            >
                              清除
                            </button>
                          )}
                        </div>
                      )}

                      {prefs.musicSource === 'web' && (
                        <div className="st-input-row">
                          <input
                            type="text"
                            className="st-input"
                            value={webMusicUrlInput}
                            placeholder="例如 https://music.163.com"
                            spellCheck={false}
                            onChange={e => setWebMusicUrlInput(e.target.value)}
                            onKeyDown={e => {
                              if (e.key === 'Enter') void window.stageApi.openWebMusicWindow(webMusicUrlInput.trim() || undefined)
                            }}
                          />
                          <button
                            type="button"
                            className="st-btn"
                            data-variant="primary"
                            onClick={() => void window.stageApi.openWebMusicWindow(webMusicUrlInput.trim() || undefined)}
                          >
                            打开登录
                          </button>
                          <button
                            type="button"
                            className="st-btn"
                            data-variant="ghost"
                            title="清除网页音乐 Cookie 与登录状态"
                            onClick={() => void window.stageApi.clearWebMusicSession()}
                          >
                            清缓存
                          </button>
                        </div>
                      )}
                    </section>
                  )}

                  <div className="st-sheet-foot">
                    <span className="st-hint">
                      卡片宽 {stageWidth}px · <kbd className="st-kbd">Alt+Shift+E</kbd> 收起
                    </span>
                    <button type="button" className="st-btn" data-variant="ghost" onClick={() => void handleCreateSample()}>
                      <SparkIcon />
                      <span>生成示例表</span>
                    </button>
                  </div>
                </>
              )}

              {settingsTab === 'shortcuts' && (
                <>
                  {shortcutDrafts.map((item, idx) => {
                    const needsTarget = item.actionType === 'hotkey' || item.actionType === 'url' || item.actionType === 'path'
                    const recording = recordingIdx === idx && item.actionType === 'hotkey'
                    return (
                      <div key={item.id} className="st-shortcut" data-color={item.id} style={{ '--i': idx } as CSSProperties}>
                        <div className="st-shortcut-head">
                          <span className="st-light st-light-sample" data-color={item.id}>
                            <TrafficLightGlyph actionType={item.actionType} />
                          </span>
                          <span className="st-shortcut-title">{LIGHT_TITLES[item.id] ?? item.id}</span>
                        </div>

                        <div className="st-input-row">
                          <input
                            type="text"
                            className="st-input"
                            style={{ width: 108, flex: 'none' }}
                            value={item.label}
                            placeholder="提示名称"
                            onChange={e => patchShortcut(idx, { label: e.target.value })}
                          />
                          <select
                            className="st-select"
                            value={item.actionType}
                            onChange={e => patchShortcut(idx, { actionType: e.target.value as ShortcutActionType })}
                          >
                            {ACTION_OPTIONS.map(opt => (
                              <option key={opt.value} value={opt.value}>{opt.label}</option>
                            ))}
                          </select>
                        </div>

                        {needsTarget && (
                          <div className="st-input-row">
                            <div className="st-input-wrap" data-recording={recording ? 'true' : undefined}>
                              {item.actionType === 'hotkey' && <span className="st-input-icon"><KeyboardIcon /></span>}
                              <input
                                type="text"
                                className="st-input"
                                data-has-icon={item.actionType === 'hotkey' ? 'true' : undefined}
                                value={item.target}
                                spellCheck={false}
                                placeholder={
                                  item.actionType === 'hotkey'
                                    ? '聚焦后直接按下组合键录制'
                                    : item.actionType === 'url'
                                      ? 'https://...'
                                      : '本地程序或文件路径'
                                }
                                onFocus={() => setRecordingIdx(idx)}
                                onBlur={() => setRecordingIdx(prev => (prev === idx ? null : prev))}
                                onChange={e => patchShortcut(idx, { target: e.target.value })}
                                onKeyDown={e => {
                                  if (item.actionType !== 'hotkey') return
                                  const recorded = formatRecordedHotkey(e)
                                  if (!recorded) return
                                  e.preventDefault()
                                  patchShortcut(idx, { target: recorded })
                                }}
                              />
                              {recording && <span className="st-rec-badge">REC</span>}
                            </div>
                            {item.actionType === 'path' && (
                              <button
                                type="button"
                                className="st-btn"
                                onClick={async () => {
                                  const picked = await window.stageApi.pickAnyFile()
                                  if (picked) patchShortcut(idx, { target: picked })
                                }}
                              >
                                选择
                              </button>
                            )}
                          </div>
                        )}

                        {item.actionType === 'hotkey' && (
                          <div className="st-chips">
                            {HOTKEY_PRESETS.map(preset => (
                              <button
                                key={preset}
                                type="button"
                                className="st-chip"
                                data-active={item.target === preset ? 'true' : undefined}
                                onClick={() => patchShortcut(idx, { target: preset })}
                              >
                                {preset}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    )
                  })}

                  <div className="st-sheet-foot">
                    <span className="st-hint">右键任意圆点可直达此页</span>
                    <button
                      type="button"
                      className="st-btn"
                      data-variant="primary"
                      data-pulse={shortcutsSavedPulse ? 'true' : undefined}
                      onClick={handleSaveShortcuts}
                    >
                      {shortcutsSavedPulse ? <CheckIcon /> : null}
                      <span>{shortcutsSavedPulse ? '已保存' : '保存红绿灯配置'}</span>
                    </button>
                  </div>
                </>
              )}

              {settingsTab === 'todos' && (
                <>
                  <div className="st-input-row">
                    <input
                      type="text"
                      className="st-input"
                      value={settingsTodoInput}
                      placeholder="添加待办提醒事项（回车新增）..."
                      onChange={e => setSettingsTodoInput(e.target.value)}
                      onKeyDown={e => {
                        if (e.key === 'Enter') addSettingsTodo()
                      }}
                    />
                    <button type="button" className="st-btn" data-variant="primary" title="添加" onClick={addSettingsTodo}>
                      <PlusIcon />
                    </button>
                  </div>

                  <div className="st-todo-list">
                    {prefs.todos.length === 0 && <div className="st-empty-hint">暂无待办提醒事项</div>}
                    {prefs.todos.map((item, idx) => (
                      <div
                        key={item.id}
                        className="st-todo-row"
                        data-done={item.done ? 'true' : undefined}
                        style={{ '--i': idx } as CSSProperties}
                      >
                        <button
                          type="button"
                          className="st-check"
                          data-done={item.done ? 'true' : undefined}
                          title={item.done ? '标为未完成' : '标为已完成'}
                          onClick={() => handleUpdateTodos(prefs.todos.map(t => (t.id === item.id ? { ...t, done: !t.done } : t)))}
                        >
                          {item.done && <SaveCheckIcon />}
                        </button>
                        <span className="st-todo-text" title={item.text}>{item.text}</span>
                        <button
                          type="button"
                          className="st-icon-btn st-todo-del"
                          data-size="sm"
                          title="删除"
                          onClick={() => handleUpdateTodos(prefs.todos.filter(t => t.id !== item.id))}
                        >
                          <TrashIcon />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="st-sheet-foot">
                    <select
                      className="st-select"
                      style={{ width: 168, flex: 'none' }}
                      value={prefs.todoIntervalMinutes}
                      onChange={e => handleUpdateTodos([...prefs.todos], Number(e.target.value))}
                    >
                      {INTERVAL_OPTIONS.map(opt => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                    <button
                      type="button"
                      className="st-btn"
                      disabled={!prefs.showCat}
                      title={prefs.showCat ? '弹出面前全息待办屏幕' : '请先在「表格与挂件」开启键盘小猫'}
                      onClick={() => {
                        setSettingsOpen(false)
                        setBubblePreviewSignal(s => s + 1)
                        setActiveRowNumber(null)
                        setTodoStageOpen(true)
                      }}
                    >
                      弹出全息屏幕
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {/* ============ Right-edge 3D Stage Manager rail ============ */}
      <div className="st-rail" data-has-active={activeRow ? 'true' : undefined}>
        {snapshot && (!snapshot.exists || snapshot.rows.length === 0) && (
          <div className="st-empty st-glass" data-interactive="true">
            <span className="st-empty-icon"><SheetIcon /></span>
            <div className="st-empty-text">{snapshot.error ?? `工作表 "${snapshot.activeSheet ?? ''}" 暂无事件单数据`}</div>
            <div className="st-empty-actions">
              {!snapshot.exists && (
                <button type="button" className="st-btn" data-size="sm" data-variant="primary" onClick={() => void handleCreateSample()}>
                  生成示例 Excel
                </button>
              )}
              <button type="button" className="st-btn" data-size="sm" onClick={() => setSettingsOpen(true)}>
                打开设置
              </button>
            </div>
          </div>
        )}

        {rows.map((row, idx) => {
          const isActive = activeRowNumber === row.rowNumber
          const isHovered = hoveredRow === row.rowNumber
          const tone = rowIsDirty(row, drafts) ? 'accent' : getStatusTone(row)
          const dirty = rowIsDirty(row, drafts)
          const previewText = row.cells.find(c => c.trim() !== '') ?? '（点击展开编辑详情）'
          const secondLine = row.cells.filter(c => c.trim() !== '')[1] ?? ''

          return (
            <div
              key={row.rowNumber}
              ref={el => {
                if (el) miniCardRefs.current.set(row.rowNumber, el)
                else miniCardRefs.current.delete(row.rowNumber)
              }}
              className="st-card"
              data-interactive="true"
              data-tone={tone}
              data-active={isActive ? 'true' : undefined}
              data-hovered={isHovered ? 'true' : undefined}
              data-dirty={dirty ? 'true' : undefined}
              style={{ '--i': idx } as CSSProperties}
              onMouseEnter={() => handleRailMouseEnter(row.rowNumber)}
              onMouseLeave={() => handleRailMouseLeave(row.rowNumber)}
              onClick={() => handleSelectStage(row.rowNumber)}
              title={isHovered ? undefined : `${row.idText}\n${previewText}`}
            >
              <span className="st-card-edge" aria-hidden="true" />
              <span className="st-card-badge" data-tone={tone}>{idx + 1}</span>
              <div className="st-card-top">
                <span className="st-card-id">{isHovered || isActive ? row.idText : shortenTicketId(row.idText)}</span>
                {row.hyperlink && (
                  <span className="st-card-link" title="包含超链接"><ExternalLinkIcon /></span>
                )}
              </div>
              <div className="st-card-preview">{previewText}</div>
              {secondLine && <div className="st-card-preview2">{secondLine}</div>}
            </div>
          )
        })}
      </div>

      {/* ============ Foreground "on stage" editing card ============ */}
      {activeRow && (
        <div
          className="st-stage st-glass"
          data-interactive="true"
          data-resizing={resizing ? 'true' : undefined}
          data-tone={activeRowDirtyCount > 0 ? 'accent' : getStatusTone(activeRow)}
          style={{ viewTransitionName: MORPH_NAME } as CSSProperties}
        >
          <div className="st-resize" title="左右拖拽调整卡片宽度" onPointerDown={handleStartResize}>
            <span className="st-resize-grip"><GripIcon /></span>
          </div>

          <div className="st-stage-head">
            <span className="st-stage-tone" data-tone={activeRowDirtyCount > 0 ? 'accent' : getStatusTone(activeRow)} />
            <div className="st-stage-title">
              <span className="st-stage-id" title={activeRow.idText}>{activeRow.idText}</span>
              <span className="st-stage-meta">
                {snapshot?.activeSheet ?? ''} · 第 {activeRow.rowNumber} 行 · {activeRow.cells.length} 个字段
              </span>
            </div>
            <button
              type="button"
              className="st-btn st-open-link"
              data-size="sm"
              disabled={!activeRow.hyperlink}
              title={activeRow.hyperlink ?? '该事件单未配置超链接'}
              onClick={e => handleOpenHyperlink(e, activeRow.hyperlink)}
            >
              <ExternalLinkIcon />
              <span>打开</span>
            </button>
            <button type="button" className="st-icon-btn" title="关闭当前前台卡片 (Esc)" onClick={handleCloseStage}>
              <CloseIcon />
            </button>
          </div>

          <div className="st-stage-form">
            {activeRow.cells.map((cellValue, colOffset) => {
              const colIndex = colOffset + 2
              const key = cellKey(activeRow.rowNumber, colIndex)
              const headerName = snapshot?.headers[colIndex - 1] ?? `列 ${colIndex}`
              const value = Object.hasOwn(drafts, key) ? drafts[key] : cellValue
              const status = fieldStatus[key]
              const errText = fieldErrors[key]
              const flash = status === 'saved' || status === 'error' ? status : undefined
              const isDirty = Object.hasOwn(drafts, key) && drafts[key] !== cellValue

              return (
                <div
                  key={key}
                  className="st-field"
                  data-state={status}
                  data-dirty={isDirty ? 'true' : undefined}
                  style={{ '--i': colOffset } as CSSProperties}
                >
                  <div className="st-field-head">
                    <span className="st-field-label" title={headerName}>{headerName}</span>
                    {isDirty && !status && <span className="st-field-state" data-state="dirty">未保存</span>}
                    {status === 'saving' && (
                      <span className="st-field-state" data-state="saving">
                        <span className="st-mini-spinner" />保存中
                      </span>
                    )}
                    {status === 'saved' && (
                      <span className="st-field-state" data-state="saved">
                        <SaveCheckIcon />已保存
                      </span>
                    )}
                  </div>

                  <AutoTextarea
                    ariaLabel={headerName}
                    value={value}
                    flash={flash}
                    placeholder={`输入${headerName}...`}
                    onChange={(nextVal) => {
                      setDrafts(prev => ({ ...prev, [key]: nextVal }))
                      if (fieldStatus[key] === 'error') {
                        setFieldStatus(prev => {
                          const copy = { ...prev }
                          delete copy[key]
                          return copy
                        })
                      }
                    }}
                    onBlur={(currentVal) => {
                      void saveCell(activeRow.rowNumber, colIndex, currentVal, false)
                    }}
                    onKeyDown={(e) => {
                      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
                        e.preventDefault()
                        void saveCell(activeRow.rowNumber, colIndex, e.currentTarget.value, false)
                      } else if (e.key === 'Escape') {
                        e.currentTarget.blur()
                        handleCloseStage()
                      }
                    }}
                  />

                  {errText && (
                    <div className="st-field-error">
                      <WarnIcon />
                      <span>{errText}</span>
                      <button
                        type="button"
                        className="st-link-btn"
                        onClick={() => void saveCell(activeRow.rowNumber, colIndex, value, conflict)}
                      >
                        {conflict ? '强制覆盖' : '重试'}
                      </button>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          <div className="st-stage-foot">
            <span className="st-stage-foot-hint">
              失焦自动保存 · <kbd className="st-kbd">Ctrl+S</kbd> 立即保存 · <kbd className="st-kbd">Esc</kbd> 关闭
            </span>
            {activeRowDirtyCount > 0 && <span className="st-pill" data-tone="accent">{activeRowDirtyCount} 处未保存</span>}
          </div>
        </div>
      )}

      {/* ============ Holographic todo screen ============ */}
      {prefs.showCat && todoStageOpen && (
        <HoloTodoStageCard
          todos={prefs.todos}
          todoIntervalMinutes={prefs.todoIntervalMinutes}
          selectedTodoIndex={selectedTodoIndex}
          onSelectTodoIndex={setSelectedTodoIndex}
          onUpdateTodos={handleUpdateTodos}
          onClose={() => setTodoStageOpen(false)}
        />
      )}

      {/* ============ Bongo cat + holo mini card ============ */}
      {prefs.showCat && (
        <BongoCatWidget
          todos={prefs.todos}
          todoIntervalMinutes={prefs.todoIntervalMinutes}
          playerVisible={prefs.showPlayer}
          stageOpen={todoStageOpen}
          selectedTodoIndex={selectedTodoIndex}
          previewSignal={bubblePreviewSignal}
          onSelectTodoIndex={setSelectedTodoIndex}
          onToggleStage={handleToggleTodoStage}
        />
      )}

      {/* ============ Liquid pearl music orb ============ */}
      {prefs.showPlayer && (
        <MusicOrb musicSource={prefs.musicSource} musicWebUrl={prefs.musicWebUrl} musicVolume={prefs.musicVolume} />
      )}
    </div>
  )
}
