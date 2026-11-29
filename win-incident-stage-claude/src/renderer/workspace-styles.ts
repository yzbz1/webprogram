/** Workspace stylesheet: status island, traffic lights, banners, settings sheet, 3D rail and stage card. */

const CHEVRON =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'><path d='M3 4.6l3 3 3-3' fill='none' stroke='%238b90a3' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/></svg>"

export const WORKSPACE_CSS = /* css */ `
/* =====================================================================
 * Tone helper — any element with data-tone exposes --tone / --tone-soft
 * ===================================================================== */
.st-root [data-tone='ok'] { --tone: var(--st-ok); --tone-soft: var(--st-ok-soft); }
.st-root [data-tone='warn'] { --tone: var(--st-warn); --tone-soft: var(--st-warn-soft); }
.st-root [data-tone='err'],
.st-root [data-tone='error'] { --tone: var(--st-err); --tone-soft: var(--st-err-soft); }
.st-root [data-tone='accent'] { --tone: var(--st-accent); --tone-soft: var(--st-accent-soft); }
.st-root [data-tone='info'] { --tone: var(--st-info); --tone-soft: var(--st-info-soft); }

.st-root[data-resizing='true'] { cursor: ew-resize; user-select: none; }

/* =====================================================================
 * Atoms: icon button, buttons, inputs, select, switch, check, chips, kbd
 * ===================================================================== */
.st-icon-btn {
  position: relative;
  flex: none;
  width: 30px;
  height: 30px;
  padding: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 10px;
  background: transparent;
  color: var(--st-text-2);
  cursor: pointer;
  transition:
    background var(--st-dur-1) ease,
    color var(--st-dur-1) ease,
    transform var(--st-dur-spring) var(--st-spring-bouncy);
}
.st-icon-btn[data-size='sm'] { width: 28px; height: 28px; border-radius: 999px; }
.st-icon-btn:hover:not(:disabled) { background: var(--st-fill-hover); color: var(--st-text-1); }
.st-icon-btn:active:not(:disabled) { transform: scale(0.88); transition-duration: 90ms; }
.st-icon-btn:disabled { opacity: 0.45; cursor: default; }
.st-icon-btn svg { width: 14px; height: 14px; }

.st-badge-dot {
  position: absolute;
  top: 5px;
  right: 5px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--st-warn);
  box-shadow: 0 0 0 2px var(--st-surface-strong);
  --st-pulse-color: var(--st-warn-soft);
  animation: st-pulse-ring 1.8s ease-out infinite;
}

.st-btn {
  position: relative;
  flex: none;
  height: 34px;
  padding: 0 13px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border-radius: 10px;
  border: 1px solid var(--st-stroke-strong);
  background: var(--st-surface-strong);
  color: var(--st-text-1);
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: 0.01em;
  white-space: nowrap;
  cursor: pointer;
  box-shadow: 0 1px 0 var(--st-rim) inset, 0 1px 2px rgba(10, 14, 32, 0.05);
  transition:
    transform var(--st-dur-spring) var(--st-spring-bouncy),
    box-shadow var(--st-dur-2) ease,
    background var(--st-dur-1) ease,
    border-color var(--st-dur-1) ease,
    filter var(--st-dur-1) ease;
}
.st-btn svg { width: 12px; height: 12px; flex: none; }
.st-btn:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 1px 0 var(--st-rim) inset, var(--st-shadow-sm); }
.st-btn:active:not(:disabled) { transform: translateY(0) scale(0.96); transition-duration: 90ms; }
.st-btn:disabled { opacity: 0.45; cursor: default; }
.st-btn[data-size='sm'] { height: 28px; padding: 0 10px; font-size: 12px; border-radius: 9px; }
.st-btn[data-variant='primary'] {
  border-color: transparent;
  background: var(--st-accent-grad);
  color: var(--st-text-on-accent);
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.28) inset, var(--st-shadow-accent);
}
.st-btn[data-variant='primary']:hover:not(:disabled) { filter: brightness(1.07) saturate(1.05); box-shadow: 0 1px 0 rgba(255, 255, 255, 0.28) inset, var(--st-shadow-accent); }
.st-btn[data-variant='ghost'] { background: transparent; border-color: transparent; box-shadow: none; color: var(--st-text-2); }
.st-btn[data-variant='ghost']:hover:not(:disabled) { background: var(--st-fill-hover); color: var(--st-text-1); box-shadow: none; }
.st-btn[data-variant='danger'] {
  border-color: transparent;
  background: linear-gradient(135deg, #ff6a5f, var(--st-err));
  color: #fff;
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.25) inset, 0 8px 22px -8px rgba(240, 68, 58, 0.6);
}
.st-btn[data-pulse='true'] { animation: st-pop-in 420ms var(--st-spring-bouncy); background: linear-gradient(135deg, #34d880, var(--st-ok)); }

.st-input-row { display: flex; align-items: center; gap: 7px; min-width: 0; }

.st-input,
.st-select {
  flex: 1;
  min-width: 0;
  height: 34px;
  padding: 0 11px;
  border-radius: 10px;
  border: 1px solid var(--st-stroke-strong);
  background: var(--st-surface-strong);
  color: var(--st-text-1);
  font-size: 12.5px;
  outline: none;
  box-shadow: 0 1px 2px rgba(10, 14, 32, 0.04) inset;
  transition: border-color var(--st-dur-2) ease, box-shadow var(--st-dur-2) ease, background var(--st-dur-2) ease;
}
.st-input::placeholder { color: var(--st-text-4); }
.st-input:hover,
.st-select:hover:not(:disabled) { border-color: color-mix(in srgb, var(--st-accent) 30%, var(--st-stroke-strong)); }
.st-input:focus,
.st-select:focus {
  border-color: var(--st-accent);
  box-shadow: 0 0 0 3.5px var(--st-accent-soft);
}
.st-input[readonly] { color: var(--st-text-2); background: var(--st-surface-sunken); }
.st-select {
  appearance: none;
  padding-right: 30px;
  background-image: url("${CHEVRON}");
  background-repeat: no-repeat;
  background-position: right 10px center;
  cursor: pointer;
  text-overflow: ellipsis;
}
.st-select:disabled { opacity: 0.5; cursor: default; }
.st-select option { color: #0e1322; background: #fff; }
.st-root[data-theme='dark'] .st-select option { color: #f3f4f8; background: #23252f; }

.st-input-wrap { position: relative; flex: 1; min-width: 0; display: flex; border-radius: 10px; }
.st-input-wrap .st-input { width: 100%; }
.st-input[data-has-icon='true'] { padding-left: 31px; font-family: var(--st-mono); font-size: 12px; }
.st-input-icon {
  position: absolute;
  left: 10px;
  top: 50%;
  transform: translateY(-50%);
  display: inline-flex;
  color: var(--st-text-3);
  pointer-events: none;
}
.st-input-wrap[data-recording='true'] .st-input {
  border-color: var(--st-err);
  box-shadow: 0 0 0 3.5px var(--st-err-soft);
}
.st-input-wrap[data-recording='true'] .st-input-icon { color: var(--st-err); }
.st-rec-badge {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 18px;
  padding: 0 7px 0 6px;
  border-radius: 999px;
  background: var(--st-err-soft);
  color: var(--st-err);
  font-size: 9.5px;
  font-weight: 800;
  letter-spacing: 0.08em;
  pointer-events: none;
}
.st-rec-badge::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
  animation: st-breathe 1s ease-in-out infinite;
}

.st-switch {
  position: relative;
  flex: none;
  width: 40px;
  height: 24px;
  padding: 0;
  border: none;
  border-radius: 999px;
  background: var(--st-stroke-strong);
  cursor: pointer;
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.12);
  transition: background var(--st-dur-3) ease, box-shadow var(--st-dur-3) ease;
}
.st-switch[data-on='true'] { background: var(--st-accent-grad); box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.1), 0 4px 14px -4px var(--st-accent-ring); }
.st-switch-thumb {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 18px;
  height: 18px;
  border-radius: 999px;
  background: #fff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.22), 0 0 0 0.5px rgba(0, 0, 0, 0.06);
  transition: transform var(--st-dur-spring) var(--st-spring-bouncy), width var(--st-dur-2) var(--st-ease-out);
}
.st-switch[data-on='true'] .st-switch-thumb { transform: translateX(16px); }
.st-switch:active .st-switch-thumb { width: 22px; }
.st-switch[data-on='true']:active .st-switch-thumb { transform: translateX(12px); }

.st-check {
  position: relative;
  flex: none;
  width: 18px;
  height: 18px;
  padding: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  border: 1.6px solid var(--st-stroke-strong);
  background: var(--st-surface-strong);
  color: #fff;
  cursor: pointer;
  transition:
    background var(--st-dur-2) ease,
    border-color var(--st-dur-2) ease,
    transform var(--st-dur-spring) var(--st-spring-bouncy);
}
.st-check:hover { border-color: var(--st-ok); }
.st-check:active { transform: scale(0.85); }
.st-check[data-done='true'] {
  border-color: var(--st-ok);
  background: var(--st-ok);
  animation: st-pop-in 380ms var(--st-spring-bouncy);
}
.st-check svg { width: 11px; height: 11px; }

.st-draw-check { stroke-dashoffset: 0; animation: st-draw-check 420ms var(--st-ease-out) both; }

.st-chips { display: flex; flex-wrap: wrap; gap: 5px; }
.st-chip {
  height: 24px;
  padding: 0 9px;
  border-radius: 999px;
  border: 1px solid transparent;
  background: var(--st-surface-sunken);
  color: var(--st-text-2);
  font-family: var(--st-mono);
  font-size: 10.5px;
  cursor: pointer;
  transition:
    background var(--st-dur-1) ease,
    color var(--st-dur-1) ease,
    border-color var(--st-dur-1) ease,
    transform var(--st-dur-spring) var(--st-spring-bouncy);
}
.st-chip:hover { color: var(--st-text-1); transform: translateY(-1px); }
.st-chip[data-active='true'] {
  background: var(--st-accent-soft);
  color: var(--st-accent);
  border-color: var(--st-accent-ring);
}

.st-kbd {
  display: inline-flex;
  align-items: center;
  height: 18px;
  padding: 0 6px;
  border-radius: 6px;
  border: 1px solid var(--st-stroke-strong);
  border-bottom-width: 2px;
  background: var(--st-surface-strong);
  color: var(--st-text-2);
  font-family: var(--st-mono);
  font-size: 10px;
  line-height: 1;
  white-space: nowrap;
}

.st-pill {
  display: inline-flex;
  align-items: center;
  height: 20px;
  padding: 0 8px;
  border-radius: 999px;
  background: var(--tone-soft);
  color: var(--tone);
  font-size: 11px;
  font-weight: 650;
  white-space: nowrap;
}

.st-hint { font-size: 11px; color: var(--st-text-3); display: inline-flex; align-items: center; gap: 4px; flex-wrap: wrap; }

.st-link-btn {
  padding: 0;
  border: none;
  background: none;
  color: var(--st-accent);
  font-size: 11.5px;
  font-weight: 650;
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 2px;
}

.st-mini-spinner {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: 1.6px solid var(--st-accent-soft);
  border-top-color: var(--st-accent);
  animation: st-spin 0.7s linear infinite;
}

/* =====================================================================
 * Top area: status island + traffic lights
 * ===================================================================== */
.st-top {
  position: fixed;
  top: 12px;
  right: 12px;
  z-index: 46;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  pointer-events: none;
}

.st-island-shell {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  pointer-events: none;
}

.st-island {
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  gap: 1px;
  height: 38px;
  padding: 0 4px;
  border-radius: 999px;
  box-shadow: var(--st-shadow-md), inset 0 1px 0 var(--st-rim);
  animation: st-island-in 700ms var(--st-spring) both;
  transition: box-shadow var(--st-dur-3) ease, border-color var(--st-dur-3) ease;
}
.st-island[data-state='dirty'] { border-color: color-mix(in srgb, var(--st-accent) 40%, var(--st-stroke)); box-shadow: var(--st-shadow-md), 0 0 0 3px var(--st-accent-soft), inset 0 1px 0 var(--st-rim); }
.st-island[data-state='warn'] { border-color: color-mix(in srgb, var(--st-warn) 45%, var(--st-stroke)); box-shadow: var(--st-shadow-md), 0 0 0 3px var(--st-warn-soft), inset 0 1px 0 var(--st-rim); }
.st-island[data-state='error'] { border-color: color-mix(in srgb, var(--st-err) 45%, var(--st-stroke)); box-shadow: var(--st-shadow-md), 0 0 0 3px var(--st-err-soft), inset 0 1px 0 var(--st-rim); }
.st-island[data-state='saved'] { box-shadow: var(--st-shadow-md), 0 0 0 3px var(--st-ok-soft), inset 0 1px 0 var(--st-rim); }

@keyframes st-island-in {
  from { opacity: 0; transform: translateY(-14px) scale(0.86); filter: blur(6px); }
  to { opacity: 1; transform: none; filter: blur(0); }
}

.st-island-sep {
  width: 1px;
  height: 16px;
  margin: 0 3px;
  background: var(--st-stroke-strong);
}

.st-status {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 30px;
  padding: 0 11px 0 9px;
  border: none;
  border-radius: 999px;
  background: transparent;
  color: var(--st-text-1);
  font-size: 12.5px;
  font-weight: 650;
  cursor: pointer;
  transition: background var(--st-dur-1) ease, color var(--st-dur-2) ease, transform var(--st-dur-spring) var(--st-spring-bouncy);
}
.st-status:hover { background: var(--st-fill-hover); }
.st-status:active { transform: scale(0.95); }
.st-status[data-state='dirty'] { color: var(--st-accent); }
.st-status[data-state='warn'] { color: var(--st-warn); }
.st-status[data-state='error'] { color: var(--st-err); }

.st-morph-width {
  display: inline-block;
  overflow: hidden;
  white-space: nowrap;
  vertical-align: middle;
  transition: width 560ms var(--st-spring);
}
.st-morph-inner { display: inline-block; }

.st-status-label {
  display: inline-block;
  max-width: 150px;
  overflow: hidden;
  text-overflow: ellipsis;
  vertical-align: middle;
  animation: st-label-in 380ms var(--st-ease-out);
}
@keyframes st-label-in {
  from { opacity: 0; transform: translateY(7px); filter: blur(3px); }
  to { opacity: 1; transform: none; filter: blur(0); }
}

.st-status-dot {
  position: relative;
  flex: none;
  width: 9px;
  height: 9px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: var(--st-ok);
  box-shadow: 0 0 0 3px var(--st-ok-soft);
  color: #fff;
  transition:
    width var(--st-dur-spring) var(--st-spring-bouncy),
    height var(--st-dur-spring) var(--st-spring-bouncy),
    background var(--st-dur-2) ease,
    box-shadow var(--st-dur-2) ease;
}
.st-status-dot[data-state='busy'] {
  width: 12px;
  height: 12px;
  background: transparent;
  box-shadow: none;
  border: 2px solid var(--st-accent-soft);
  border-top-color: var(--st-accent);
  animation: st-spin 0.75s linear infinite;
}
.st-status-dot[data-state='dirty'] {
  background: var(--st-accent);
  --st-pulse-color: var(--st-accent-ring);
  animation: st-pulse-ring 1.6s ease-out infinite;
}
.st-status-dot[data-state='warn'] { background: var(--st-warn); box-shadow: 0 0 0 3px var(--st-warn-soft); animation: st-breathe 1.6s ease-in-out infinite; }
.st-status-dot[data-state='error'] {
  background: var(--st-err);
  --st-pulse-color: var(--st-err-soft);
  animation: st-pulse-ring 1.4s ease-out infinite;
}
.st-status-dot[data-state='saved'] {
  width: 16px;
  height: 16px;
  background: var(--st-ok);
  box-shadow: 0 0 0 3px var(--st-ok-soft), 0 4px 10px -2px var(--st-ok);
}
.st-status-dot svg { width: 10px; height: 10px; }

.st-gear svg { transition: transform 700ms var(--st-spring); }
.st-gear[data-active='true'] { color: var(--st-accent); background: var(--st-accent-soft); }
.st-gear[data-active='true'] svg { transform: rotate(120deg); }

/* ---------- Traffic lights ---------- */
.st-lights {
  pointer-events: auto;
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin: 7px 0 0 15px;
  padding: 3px 8px 12px 2px;
  transition: gap 520ms var(--st-spring);
}
.st-lights[data-expanded='true'] { gap: 9px; }

.st-light {
  position: relative;
  flex: none;
  width: 12px;
  height: 12px;
  padding: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 50%;
  --light: var(--st-tl-red);
  background:
    radial-gradient(circle at 34% 28%, rgba(255, 255, 255, 0.7) 0, rgba(255, 255, 255, 0) 46%),
    var(--light);
  box-shadow:
    inset 0 0 0 0.6px rgba(0, 0, 0, 0.22),
    0 1px 3px rgba(0, 0, 0, 0.18);
  color: rgba(0, 0, 0, 0.6);
  cursor: pointer;
  transition:
    width 560ms var(--st-spring-bouncy),
    height 560ms var(--st-spring-bouncy),
    transform 560ms var(--st-spring-bouncy),
    box-shadow var(--st-dur-2) ease;
}
.st-light[data-color='yellow'] { --light: var(--st-tl-yellow); }
.st-light[data-color='green'] { --light: var(--st-tl-green); }
.st-light svg { opacity: 0; transform: scale(0.4); transition: opacity var(--st-dur-2) ease, transform 520ms var(--st-spring-bouncy); }
.st-lights[data-expanded='true'] .st-light { width: 17px; height: 17px; }
.st-lights[data-expanded='true'] .st-light svg { opacity: 1; transform: scale(1); }
.st-light:hover {
  transform: translateY(-1px) scale(1.12);
  box-shadow:
    inset 0 0 0 0.6px rgba(0, 0, 0, 0.22),
    0 0 0 4px color-mix(in srgb, var(--light) 26%, transparent),
    0 4px 12px -2px color-mix(in srgb, var(--light) 70%, transparent);
}
.st-light:active { transform: scale(0.88); transition-duration: 90ms; }
.st-light::after {
  content: '';
  position: absolute;
  inset: -2px;
  border-radius: 50%;
  border: 2px solid var(--light);
  opacity: 0;
  pointer-events: none;
}
.st-light[data-fired='true']::after { animation: st-light-ripple 620ms var(--st-ease-out); }
@keyframes st-light-ripple {
  from { opacity: 0.9; transform: scale(1); }
  to { opacity: 0; transform: scale(2.6); }
}

.st-light-tip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 22px;
  margin-left: 2px;
  padding: 0 4px 0 9px;
  border-radius: 999px;
  background: var(--st-surface-strong);
  border: 1px solid var(--st-stroke);
  box-shadow: var(--st-shadow-sm);
  color: var(--st-text-1);
  font-size: 11px;
  font-weight: 600;
  white-space: nowrap;
  opacity: 0;
  transform: translateX(-8px) scale(0.94);
  filter: blur(3px);
  pointer-events: none;
  transition: opacity var(--st-dur-2) ease, transform 520ms var(--st-spring), filter var(--st-dur-2) ease;
}
.st-light-tip:empty { display: none; }
.st-light-tip[data-visible='true'] { opacity: 1; transform: none; filter: blur(0); }
.st-light-tip:not(:has(.st-kbd)) { padding-right: 9px; }
.st-light-tip .st-kbd { height: 16px; font-size: 9.5px; }

/* =====================================================================
 * Banners
 * ===================================================================== */
.st-banner {
  pointer-events: auto;
  width: 340px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 9px 9px 10px;
  border-radius: 16px;
  border-color: color-mix(in srgb, var(--tone) 32%, var(--st-stroke));
  font-size: 12px;
  line-height: 1.45;
  animation: st-banner-in 620ms var(--st-spring) both;
}
.st-banner::before {
  background:
    radial-gradient(120% 140% at 0% 0%, var(--tone-soft), transparent 55%),
    var(--st-sheen);
}
@keyframes st-banner-in {
  from { opacity: 0; transform: translateY(-12px) scale(0.95); filter: blur(5px); }
  to { opacity: 1; transform: none; filter: blur(0); }
}
.st-banner[data-tone='error'] .st-banner-icon { animation: st-shake 420ms ease 200ms; }
.st-banner-icon {
  flex: none;
  width: 28px;
  height: 28px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 9px;
  background: var(--tone-soft);
  color: var(--tone);
}
.st-banner-text { flex: 1; min-width: 0; color: var(--st-text-1); font-weight: 500; }
.st-banner-actions { display: flex; gap: 5px; flex: none; }

/* =====================================================================
 * Settings sheet
 * ===================================================================== */
.st-sheet {
  pointer-events: auto;
  width: 356px;
  max-height: calc(100vh - 120px);
  display: flex;
  flex-direction: column;
  border-radius: 22px;
  overflow: hidden;
  box-shadow: var(--st-shadow-lg), inset 0 1px 0 var(--st-rim);
  transform-origin: 92% 0%;
  animation: st-sheet-in 620ms var(--st-spring) both;
}
@keyframes st-sheet-in {
  from { opacity: 0; transform: translateY(-10px) scale(0.9); filter: blur(10px); }
  to { opacity: 1; transform: none; filter: blur(0); }
}

.st-sheet-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
  padding: 15px 12px 11px 17px;
}
.st-sheet-title-block { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.st-sheet-title {
  font-family: var(--st-font-display);
  font-size: 16px;
  font-weight: 700;
  letter-spacing: -0.01em;
  background: linear-gradient(90deg, var(--st-text-1), color-mix(in srgb, var(--st-accent) 70%, var(--st-text-1)));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.st-sheet-sub { font-size: 11px; color: var(--st-text-3); }

.st-seg {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  margin: 0 14px;
  padding: 3px;
  border-radius: 12px;
  background: var(--st-surface-sunken);
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.06);
}
.st-seg-thumb {
  position: absolute;
  top: 3px;
  bottom: 3px;
  left: 3px;
  width: calc((100% - 6px) / 3);
  border-radius: 9px;
  background: var(--st-surface-strong);
  box-shadow: var(--st-shadow-sm), inset 0 1px 0 var(--st-rim);
  transform: translateX(calc(var(--st-seg-index, 0) * 100%));
  transition: transform 620ms var(--st-spring);
}
.st-seg-btn {
  position: relative;
  z-index: 1;
  height: 30px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  border: none;
  background: transparent;
  color: var(--st-text-3);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  transition: color var(--st-dur-2) ease;
}
.st-seg-btn:hover { color: var(--st-text-2); }
.st-seg-btn[data-active='true'] { color: var(--st-text-1); }
.st-seg-count {
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: 999px;
  background: var(--st-accent-grad);
  color: #fff;
  font-size: 9.5px;
  font-weight: 800;
  line-height: 16px;
}

.st-sheet-body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 12px 14px 14px;
  animation: st-tab-in 420ms var(--st-ease-out);
  scrollbar-width: thin;
  scrollbar-color: var(--st-stroke-strong) transparent;
}
@keyframes st-tab-in {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: none; }
}

.st-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 11px;
  border-radius: 16px;
  border: 1px solid var(--st-stroke);
  background: color-mix(in srgb, var(--st-surface-sunken) 55%, transparent);
}
.st-section-label {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 12px;
  font-weight: 650;
  color: var(--st-text-2);
}
.st-section-icon {
  width: 22px;
  height: 22px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 7px;
  background: var(--st-accent-soft);
  color: var(--st-accent);
}
.st-section-icon svg { width: 13px; height: 13px; }
.st-section-meta { margin-left: auto; font-size: 11px; font-weight: 500; color: var(--st-text-3); }

.st-toggle-row {
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 4px 2px;
  cursor: pointer;
  border-radius: 12px;
}
.st-toggle-row + .st-toggle-row { padding-top: 10px; border-top: 1px solid var(--st-stroke); border-radius: 0; }
.st-toggle-tile {
  flex: none;
  width: 34px;
  height: 34px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 11px;
  color: #fff;
  background: var(--st-accent-grad);
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.3) inset, 0 6px 16px -6px var(--st-accent-ring);
  transition: transform var(--st-dur-spring) var(--st-spring-bouncy);
}
.st-toggle-tile[data-tone='holo'] {
  background: linear-gradient(135deg, var(--st-holo), var(--st-holo-2));
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.3) inset, 0 6px 16px -6px var(--st-holo-glow);
}
.st-toggle-row:hover .st-toggle-tile { transform: rotate(-6deg) scale(1.06); }
.st-toggle-meta { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px; }
.st-toggle-title { font-size: 12.5px; font-weight: 650; color: var(--st-text-1); }
.st-toggle-sub { font-size: 11px; color: var(--st-text-3); line-height: 1.4; }

.st-source-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 7px; }
.st-source {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1px;
  padding: 9px 9px 8px;
  border-radius: 12px;
  border: 1px solid var(--st-stroke-strong);
  background: var(--st-surface-strong);
  color: var(--st-text-1);
  text-align: left;
  cursor: pointer;
  transition:
    transform var(--st-dur-spring) var(--st-spring-bouncy),
    border-color var(--st-dur-2) ease,
    box-shadow var(--st-dur-2) ease;
}
.st-source:hover { transform: translateY(-2px); box-shadow: var(--st-shadow-sm); }
.st-source:active { transform: scale(0.97); }
.st-source[data-active='true'] {
  border-color: var(--st-accent);
  box-shadow: 0 0 0 3px var(--st-accent-soft), var(--st-shadow-sm);
}
.st-source-icon {
  width: 26px;
  height: 26px;
  margin-bottom: 5px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  background: var(--st-surface-sunken);
  color: var(--st-text-2);
  transition: background var(--st-dur-2) ease, color var(--st-dur-2) ease;
}
.st-source[data-active='true'] .st-source-icon { background: var(--st-accent-grad); color: #fff; }
.st-source-title { font-size: 12px; font-weight: 650; }
.st-source-sub { font-size: 10px; color: var(--st-text-3); white-space: nowrap; }

.st-sheet-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 2px;
}

/* Shortcut cards */
.st-shortcut {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 11px;
  border-radius: 16px;
  border: 1px solid var(--st-stroke);
  background:
    radial-gradient(120% 90% at 0% 0%, color-mix(in srgb, var(--light, var(--st-tl-red)) 9%, transparent), transparent 60%),
    color-mix(in srgb, var(--st-surface-sunken) 55%, transparent);
  animation: st-rise-in 460ms var(--st-ease-out) backwards;
  animation-delay: calc(var(--i, 0) * 60ms);
}
.st-shortcut[data-color='red'] { --light: var(--st-tl-red); }
.st-shortcut[data-color='yellow'] { --light: var(--st-tl-yellow); }
.st-shortcut[data-color='green'] { --light: var(--st-tl-green); }
.st-shortcut-head { display: flex; align-items: center; gap: 8px; }
.st-shortcut-title { font-size: 12px; font-weight: 650; color: var(--st-text-2); }
.st-light.st-light-sample { width: 18px; height: 18px; cursor: default; }
.st-light.st-light-sample svg { opacity: 1; transform: none; }
.st-light.st-light-sample:hover { transform: none; }

/* Todo list (settings) */
.st-todo-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-height: 280px;
  overflow-y: auto;
  scrollbar-width: thin;
}
.st-todo-row {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 40px;
  padding: 8px 6px 8px 11px;
  border-radius: 12px;
  border: 1px solid var(--st-stroke);
  background: var(--st-surface-strong);
  animation: st-rise-in 420ms var(--st-ease-out) backwards;
  animation-delay: calc(var(--i, 0) * 40ms);
  transition: border-color var(--st-dur-2) ease, background var(--st-dur-2) ease;
}
.st-todo-row:hover { border-color: var(--st-stroke-strong); }
.st-todo-text {
  flex: 1;
  min-width: 0;
  font-size: 12.5px;
  color: var(--st-text-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  transition: color var(--st-dur-2) ease;
}
.st-todo-row[data-done='true'] { background: transparent; }
.st-todo-row[data-done='true'] .st-todo-text { color: var(--st-text-3); text-decoration: line-through; text-decoration-color: var(--st-text-4); }
.st-todo-del { opacity: 0; transition: opacity var(--st-dur-1) ease, background var(--st-dur-1) ease, color var(--st-dur-1) ease; }
.st-todo-row:hover .st-todo-del { opacity: 1; }
.st-todo-del:hover:not(:disabled) { color: var(--st-err); background: var(--st-err-soft); }

.st-empty-hint {
  padding: 18px 12px;
  border-radius: 12px;
  border: 1.5px dashed var(--st-stroke-strong);
  color: var(--st-text-3);
  font-size: 12px;
  text-align: center;
}

/* =====================================================================
 * 3D Stage Manager rail
 * ===================================================================== */
.st-rail {
  position: fixed;
  top: 84px;
  right: 0;
  bottom: var(--st-rail-bottom, 180px);
  z-index: 30;
  width: 270px;
  padding: 10px 14px 26px 44px;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 9px;
  overflow-y: auto;
  overflow-x: visible;
  pointer-events: none;
  perspective: 900px;
  perspective-origin: 100% 50%;
  scrollbar-width: none;
}
.st-rail::-webkit-scrollbar { display: none; }

.st-card {
  --tone: var(--st-accent);
  pointer-events: auto;
  position: relative;
  flex: none;
  width: 112px;
  min-height: 50px;
  padding: 8px 10px 8px 16px;
  border-radius: 14px;
  border: 1px solid var(--st-stroke);
  background:
    var(--st-sheen),
    var(--st-surface);
  box-shadow: var(--st-shadow-md), inset 0 1px 0 var(--st-rim);
  transform-origin: right center;
  transform: rotateY(-18deg);
  opacity: 0.9;
  cursor: pointer;
  transition:
    transform var(--st-dur-spring) var(--st-spring),
    width var(--st-dur-spring) var(--st-spring),
    opacity var(--st-dur-2) ease,
    box-shadow var(--st-dur-3) ease,
    border-color var(--st-dur-2) ease,
    background var(--st-dur-2) ease;
  animation: st-card-in 760ms var(--st-spring) backwards;
  animation-delay: calc(var(--i, 0) * 45ms + 120ms);
}
@keyframes st-card-in {
  from { opacity: 0; transform: translateX(70px) rotateY(-55deg) scale(0.9); }
  to { opacity: 0.9; transform: rotateY(-18deg); }
}

.st-rail:has(.st-card[data-hovered='true']) .st-card:not([data-hovered='true']):not([data-active='true']) { opacity: 0.66; }
.st-card:has(+ .st-card[data-hovered='true']),
.st-card[data-hovered='true'] + .st-card { transform: translateX(-5px) rotateY(-12deg); }

.st-card[data-hovered='true'] {
  z-index: 25;
  width: 204px;
  opacity: 1;
  background: var(--st-sheen), var(--st-surface-strong);
  border-color: var(--st-stroke-strong);
  transform: translateX(-16px) rotateY(-3deg) scale(1.045);
  box-shadow: var(--st-shadow-lg), inset 0 1px 0 var(--st-rim);
}

.st-card[data-active='true'] {
  z-index: 20;
  opacity: 1;
  background: var(--st-sheen), var(--st-surface-strong);
  transform: translateX(-9px) rotateY(-8deg);
  box-shadow: var(--st-shadow-md), 0 10px 30px -10px var(--st-accent-ring), inset 0 1px 0 var(--st-rim);
}
.st-card[data-active='true'][data-hovered='true'] { transform: translateX(-16px) rotateY(-3deg) scale(1.045); }
.st-card[data-active='true']::after {
  content: '';
  position: absolute;
  inset: -1.5px;
  border-radius: 15.5px;
  padding: 1.5px;
  background: conic-gradient(from var(--st-angle), var(--st-accent), var(--st-accent-2), var(--st-holo), var(--st-holo-2), var(--st-accent));
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
  animation: st-border-spin 3.6s linear infinite;
}

.st-card-edge {
  position: absolute;
  left: 6px;
  top: 10px;
  bottom: 10px;
  width: 3px;
  border-radius: 3px;
  background: var(--tone);
  box-shadow: 0 0 8px color-mix(in srgb, var(--tone) 60%, transparent);
  transition: top var(--st-dur-3) var(--st-spring), bottom var(--st-dur-3) var(--st-spring);
}
.st-card[data-hovered='true'] .st-card-edge { top: 8px; bottom: 8px; }
.st-card[data-dirty='true'] .st-card-edge { animation: st-breathe 1.4s ease-in-out infinite; }

.st-card-badge {
  position: absolute;
  left: -8px;
  bottom: -6px;
  min-width: 19px;
  height: 19px;
  padding: 0 5px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  background: var(--tone);
  color: #fff;
  font-size: 10px;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  box-shadow: 0 0 0 2px var(--st-surface-strong), 0 4px 10px -3px color-mix(in srgb, var(--tone) 80%, transparent);
  transition: transform var(--st-dur-spring) var(--st-spring-bouncy);
}
.st-card[data-hovered='true'] .st-card-badge { transform: scale(1.14) rotate(-8deg); }

.st-card-top { display: flex; align-items: center; justify-content: space-between; gap: 5px; min-width: 0; }
.st-card-id {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: var(--st-mono);
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: var(--st-text-1);
}
.st-card-link {
  flex: none;
  display: inline-flex;
  width: 16px;
  height: 16px;
  align-items: center;
  justify-content: center;
  border-radius: 5px;
  background: var(--st-accent-soft);
  color: var(--st-accent);
}
.st-card-link svg { width: 9px; height: 9px; }
.st-card-preview,
.st-card-preview2 {
  margin-top: 2px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 11px;
  color: var(--st-text-2);
}
.st-card-preview2 {
  max-height: 0;
  margin-top: 0;
  opacity: 0;
  color: var(--st-text-3);
  transition: max-height var(--st-dur-3) var(--st-ease-out), opacity var(--st-dur-2) ease, margin var(--st-dur-3) var(--st-ease-out);
}
.st-card[data-hovered='true'] .st-card-preview2 { max-height: 18px; margin-top: 1px; opacity: 1; }

.st-card-skeleton {
  pointer-events: none;
  cursor: default;
  background:
    linear-gradient(100deg, transparent 20%, var(--st-fill-press) 45%, transparent 70%) -150% 0 / 200% 100% no-repeat,
    var(--st-surface);
  animation: st-card-in 760ms var(--st-spring) backwards, st-shimmer 1.4s ease-in-out infinite;
  animation-delay: calc(var(--i, 0) * 45ms), 0ms;
}
@keyframes st-shimmer { to { background-position: 150% 0, 0 0; } }

.st-empty {
  pointer-events: auto;
  width: 214px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 9px;
  padding: 14px;
  border-radius: 18px;
  animation: st-pop-in 560ms var(--st-spring) both;
}
.st-empty-icon {
  width: 32px;
  height: 32px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  background: var(--st-accent-soft);
  color: var(--st-accent);
}
.st-empty-text { font-size: 12px; color: var(--st-text-2); line-height: 1.5; word-break: break-all; }
.st-empty-actions { display: flex; gap: 6px; flex-wrap: wrap; }

/* =====================================================================
 * Foreground stage card
 * ===================================================================== */
.st-stage {
  --tone: var(--st-accent);
  pointer-events: auto;
  position: fixed;
  top: 84px;
  right: 136px;
  z-index: 35;
  width: var(--st-stage-width, 344px);
  max-height: calc(100vh - 100px);
  display: flex;
  flex-direction: column;
  border-radius: 22px;
  overflow: hidden;
  box-shadow: var(--st-shadow-lg), inset 0 1px 0 var(--st-rim);
  animation: st-stage-in 620ms var(--st-spring) both;
}
.st-stage::before {
  background:
    radial-gradient(130% 70% at 0% 0%, color-mix(in srgb, var(--tone) 12%, transparent), transparent 58%),
    var(--st-sheen);
}
@supports (view-transition-name: none) {
  .st-stage { animation: none; }
}
@keyframes st-stage-in {
  from { opacity: 0; transform: translateX(28px) scale(0.95); filter: blur(6px); }
  to { opacity: 1; transform: none; filter: blur(0); }
}
.st-stage[data-resizing='true'] { transition: none; box-shadow: var(--st-shadow-lg), 0 0 0 2px var(--st-accent-ring), inset 0 1px 0 var(--st-rim); }

.st-resize {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  z-index: 5;
  width: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: ew-resize;
}
.st-resize::before {
  content: '';
  position: absolute;
  left: 0;
  top: 22px;
  bottom: 22px;
  width: 2px;
  border-radius: 2px;
  background: var(--st-accent-grad);
  opacity: 0;
  transition: opacity var(--st-dur-2) ease;
}
.st-resize-grip {
  display: inline-flex;
  padding: 6px 2px;
  border-radius: 6px;
  background: var(--st-surface-strong);
  box-shadow: var(--st-shadow-sm);
  color: var(--st-text-3);
  opacity: 0;
  transform: translateX(-4px) scale(0.8);
  transition: opacity var(--st-dur-2) ease, transform 520ms var(--st-spring-bouncy);
}
.st-resize:hover::before,
.st-stage[data-resizing='true'] .st-resize::before { opacity: 0.8; }
.st-resize:hover .st-resize-grip,
.st-stage[data-resizing='true'] .st-resize-grip { opacity: 1; transform: none; color: var(--st-accent); }

.st-stage-head {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 12px 12px 18px;
  border-bottom: 1px solid var(--st-stroke);
}
.st-stage-tone {
  flex: none;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--tone);
  box-shadow: 0 0 0 4px var(--tone-soft), 0 0 12px color-mix(in srgb, var(--tone) 60%, transparent);
}
.st-stage-title { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px; }
.st-stage-id {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: var(--st-mono);
  font-size: 14px;
  font-weight: 700;
  letter-spacing: -0.015em;
  color: var(--st-text-1);
}
.st-stage-meta { font-size: 11px; color: var(--st-text-3); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.st-open-link { color: var(--st-accent); }
.st-open-link:not(:disabled):hover { background: var(--st-accent-soft); border-color: var(--st-accent-ring); }

.st-stage-form {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 14px 16px 16px 18px;
  scrollbar-width: thin;
  scrollbar-color: var(--st-stroke-strong) transparent;
}

.st-field {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 5px;
  animation: st-rise-in 460ms var(--st-ease-out) backwards;
  animation-delay: calc(var(--i, 0) * 32ms + 90ms);
}
.st-field::before {
  content: '';
  position: absolute;
  left: -10px;
  top: 26px;
  bottom: 6px;
  width: 3px;
  border-radius: 3px;
  background: var(--st-accent-grad);
  opacity: 0;
  transform: scaleY(0.3);
  transition: opacity var(--st-dur-2) ease, transform 520ms var(--st-spring);
}
.st-field[data-dirty='true']::before { opacity: 1; transform: none; }

.st-field-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 18px; }
.st-field-label {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 11.5px;
  font-weight: 650;
  letter-spacing: 0.02em;
  color: var(--st-text-3);
  transition: color var(--st-dur-2) ease;
}
.st-field:focus-within .st-field-label { color: var(--st-accent); }
.st-field-state {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 10.5px;
  font-weight: 650;
  white-space: nowrap;
  animation: st-pop-in 360ms var(--st-spring-bouncy);
}
.st-field-state[data-state='saving'] { color: var(--st-accent); }
.st-field-state[data-state='saved'] { color: var(--st-ok); }
.st-field-state[data-state='dirty'] { color: var(--st-text-3); }
.st-field-state svg { width: 11px; height: 11px; }

.st-textarea {
  width: 100%;
  min-height: 34px;
  max-height: 280px;
  padding: 7px 11px;
  border-radius: 11px;
  border: 1px solid transparent;
  background: var(--st-surface-sunken);
  color: var(--st-text-1);
  font-size: 13px;
  line-height: 1.55;
  resize: none;
  outline: none;
  overflow-y: hidden;
  transition:
    background var(--st-dur-2) ease,
    border-color var(--st-dur-2) ease,
    box-shadow var(--st-dur-3) var(--st-ease-out);
  scrollbar-width: thin;
}
.st-textarea::placeholder { color: var(--st-text-4); }
.st-textarea:hover { background: var(--st-surface-sunken-hover); }
.st-textarea:focus {
  background: var(--st-surface-strong);
  border-color: var(--st-accent);
  box-shadow: 0 0 0 4px var(--st-accent-soft), 0 6px 18px -8px var(--st-accent-ring);
}
.st-textarea[data-flash='saved'] { animation: st-field-saved 1.1s var(--st-ease-out); }
.st-textarea[data-flash='error'] {
  border-color: var(--st-err);
  box-shadow: 0 0 0 3px var(--st-err-soft);
  animation: st-shake 420ms ease;
}
@keyframes st-field-saved {
  0% { box-shadow: 0 0 0 0 var(--st-ok-soft); border-color: var(--st-ok); }
  35% { box-shadow: 0 0 0 5px var(--st-ok-soft); border-color: var(--st-ok); }
  100% { box-shadow: 0 0 0 0 transparent; }
}

.st-field-error {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 9px;
  border-radius: 9px;
  background: var(--st-err-soft);
  color: var(--st-err);
  font-size: 11.5px;
  animation: st-rise-in 320ms var(--st-ease-out);
}
.st-field-error > span { flex: 1; min-width: 0; }
.st-field-error svg { flex: none; width: 12px; height: 12px; }

.st-stage-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 9px 14px 10px 18px;
  border-top: 1px solid var(--st-stroke);
  background: color-mix(in srgb, var(--st-surface-sunken) 40%, transparent);
}
.st-stage-foot-hint { display: inline-flex; align-items: center; gap: 4px; font-size: 10.5px; color: var(--st-text-3); white-space: nowrap; overflow: hidden; }
.st-stage-foot-hint .st-kbd { height: 16px; font-size: 9.5px; }

/* =====================================================================
 * Hidden state: edge handle
 * ===================================================================== */
.st-peek {
  pointer-events: auto;
  position: fixed;
  top: 52px;
  right: 0;
  width: 16px;
  height: 58px;
  padding: 0 0 0 2px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--st-stroke);
  border-right: none;
  border-radius: 13px 0 0 13px;
  background: var(--st-sheen), var(--st-surface);
  box-shadow: var(--st-shadow-md), inset 0 1px 0 var(--st-rim);
  color: var(--st-text-2);
  cursor: pointer;
  overflow: hidden;
  animation: st-peek-in 620ms var(--st-spring) both;
  transition: width 520ms var(--st-spring), color var(--st-dur-2) ease, box-shadow var(--st-dur-2) ease;
}
.st-peek:hover { width: 28px; color: var(--st-accent); box-shadow: var(--st-shadow-lg), inset 0 1px 0 var(--st-rim); }
.st-peek svg { transition: transform 520ms var(--st-spring); }
.st-peek:hover svg { transform: translateX(-2px); }
@keyframes st-peek-in {
  from { transform: translateX(100%); opacity: 0; }
  to { transform: none; opacity: 1; }
}
.st-peek-glow {
  position: absolute;
  left: 3px;
  top: 12px;
  bottom: 12px;
  width: 2px;
  border-radius: 2px;
  background: var(--st-accent-grad);
  animation: st-breathe 2.8s ease-in-out infinite;
}
.st-peek-dot {
  position: absolute;
  top: 6px;
  left: 5px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--tone);
  --st-pulse-color: var(--tone-soft);
  animation: st-pulse-ring 1.6s ease-out infinite;
}

/* =====================================================================
 * View Transitions: rail card <-> stage card shared-element morph
 * (pseudo-elements live under :root, so tokens are inlined)
 * ===================================================================== */
::view-transition-old(root),
::view-transition-new(root) {
  animation: none;
  mix-blend-mode: normal;
}
::view-transition-group(st-morph) {
  animation-duration: 600ms;
  animation-timing-function: linear(0, 0.006, 0.025 2.8%, 0.101 6.1%, 0.539 18.9%, 0.721 25.3%, 0.849 31.5%, 0.937 38.1%, 0.968 41.8%, 0.991 45.7%, 1.006 50.1%, 1.015 55%, 1.017 63.9%, 1.001 85.9%, 1);
  border-radius: 22px;
}
::view-transition-image-pair(st-morph) { isolation: isolate; }
::view-transition-old(st-morph),
::view-transition-new(st-morph) {
  height: 100%;
  object-fit: cover;
  object-position: left top;
  overflow: clip;
}
::view-transition-old(st-morph) { animation: st-vt-out 240ms cubic-bezier(0.22, 1, 0.36, 1) both; }
::view-transition-new(st-morph) { animation: st-vt-in 420ms cubic-bezier(0.22, 1, 0.36, 1) both; }
@keyframes st-vt-out { to { opacity: 0; filter: blur(4px); } }
@keyframes st-vt-in { from { opacity: 0; filter: blur(6px); } }
`
