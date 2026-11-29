/**
 * Styles for BongoCatWidget (stationary meme cat + Stage-Manager holographic mini card)
 * and HoloTodoStageCard (foreground sci-fi holographic todo screen).
 */

export const CAT_CSS = /* css */ `
/* =========================================================
 * Bongo Cat Dock + Character Illustration Tokens
 * ========================================================= */
.st-cat-dock {
  /* Classic meme character palette derived purely from --st-* tokens */
  --st-cat-fur: var(--st-text-on-accent);
  --st-cat-ink: var(--st-text-1);
  --st-cat-shade: color-mix(in srgb, var(--st-accent-2) 55%, var(--st-holo-2));
  --st-cat-desk-mid: color-mix(in srgb, var(--st-cat-fur) 92%, var(--st-accent-2));
  --st-cat-desk-edge: color-mix(in srgb, var(--st-cat-fur) 83%, var(--st-holo-2));
  --st-cat-desk-bevel: color-mix(in srgb, var(--st-cat-fur) 72%, var(--st-holo));
  --st-cat-bean: color-mix(in srgb, color-mix(in srgb, var(--st-err) 74%, var(--st-holo-2)) 52%, var(--st-cat-fur));
  --st-cat-blush: color-mix(in srgb, var(--st-err) 56%, var(--st-cat-fur));
  --st-cat-key-skirt: color-mix(in srgb, var(--st-cat-fur) 74%, var(--st-cat-ink));
  --st-cat-shadow: drop-shadow(-3px 6px 10px color-mix(in srgb, var(--st-text-1) 24%, transparent));

  position: fixed;
  right: -4px;
  bottom: 96px;
  z-index: 42;
  pointer-events: none;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 5px;
}

.st-cat-dock[data-player='false'] {
  bottom: 16px;
}

.st-root[data-theme='dark'] .st-cat-dock {
  /* Keep cat white with dark outline even in dark mode */
  --st-cat-ink: rgb(from var(--st-surface-sunken) r g b / 1);
  --st-cat-shadow:
    drop-shadow(-3px 6px 12px color-mix(in srgb, var(--st-surface-sunken) 90%, transparent))
    drop-shadow(0 0 11px color-mix(in srgb, var(--st-holo) 26%, transparent));
}

/* =========================================================
 * Stage-Manager Holographic Mini Todo Card (Shared Rail Silhouette)
 * ========================================================= */
.st-holo-rail {
  width: 248px;
  padding: 2px 14px 2px 34px;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  perspective: 900px;
  perspective-origin: 100% 50%;
  pointer-events: none;
}

.st-holo-mini-card {
  --st-holo-card-bg: color-mix(in srgb, var(--st-holo-surface) 74%, var(--st-surface-strong));
  --st-holo-card-border: color-mix(in srgb, var(--st-holo) 58%, var(--st-holo-2));
  --st-holo-card-shadow:
    -10px 14px 28px color-mix(in srgb, var(--st-text-1) 14%, transparent),
    0 0 22px -2px var(--st-holo-glow),
    inset 0 1px 0 var(--st-rim);

  pointer-events: auto;
  position: relative;
  width: 112px;
  min-height: 48px;
  padding: 6px 10px 7px 14px;
  border-radius: var(--st-r-md);
  border: 1px solid var(--st-holo-card-border);
  background: var(--st-holo-card-bg);
  box-shadow: var(--st-holo-card-shadow);
  transform-origin: right center;
  transform: rotateY(-18deg) translateZ(0);
  transform-style: preserve-3d;
  overflow: visible;
  cursor: pointer;
  opacity: 0.96;
  animation: st-holo-mini-in 420ms var(--st-spring) backwards;
  transition:
    transform var(--st-dur-4) var(--st-spring),
    width var(--st-dur-4) var(--st-spring),
    background var(--st-dur-2) var(--st-ease-out),
    box-shadow var(--st-dur-3) var(--st-ease-out),
    border-color var(--st-dur-2) var(--st-ease-out),
    opacity var(--st-dur-2) var(--st-ease-out);
}

.st-root[data-theme='dark'] .st-holo-mini-card {
  --st-holo-card-bg: color-mix(in srgb, var(--st-holo-surface) 84%, var(--st-surface));
  --st-holo-card-border: color-mix(in srgb, var(--st-holo) 66%, var(--st-holo-2));
  --st-holo-card-shadow:
    -12px 16px 32px color-mix(in srgb, var(--st-surface-sunken) 95%, transparent),
    0 0 26px -2px var(--st-holo-glow),
    inset 0 1px 0 color-mix(in srgb, var(--st-holo) 45%, transparent);
}

@keyframes st-holo-mini-in {
  0% {
    opacity: 0;
    transform: translateX(18px) rotateY(-28deg) scaleY(0.45);
    filter: blur(4px);
  }
  55% {
    opacity: 0.72;
    filter: blur(1px);
  }
  72% {
    opacity: 0.94;
  }
  100% {
    opacity: 0.96;
    transform: rotateY(-18deg) translateZ(0);
    filter: blur(0);
  }
}

.st-holo-mini-fx {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  overflow: hidden;
  pointer-events: none;
  z-index: 0;
}

.st-holo-mini-scan {
  position: absolute;
  inset: 0;
  background:
    repeating-linear-gradient(
      0deg,
      color-mix(in srgb, var(--st-holo) 10%, transparent) 0px,
      color-mix(in srgb, var(--st-holo) 10%, transparent) 1px,
      transparent 1px,
      transparent 4px
    ),
    linear-gradient(
      145deg,
      color-mix(in srgb, var(--st-holo) 16%, transparent) 0%,
      transparent 48%,
      color-mix(in srgb, var(--st-holo-2) 14%, transparent) 100%
    );
}

.st-holo-mini-sweep {
  position: absolute;
  inset: -40% -70%;
  background: linear-gradient(
    112deg,
    transparent 38%,
    color-mix(in srgb, var(--st-text-on-accent) 42%, var(--st-holo)) 49%,
    color-mix(in srgb, var(--st-holo-2) 22%, transparent) 54%,
    transparent 62%
  );
  opacity: 0.34;
  transform: translateX(-55%);
  animation: st-holo-sweep 7.2s var(--st-ease-in-out) infinite;
}

@keyframes st-holo-sweep {
  0%, 58% {
    transform: translateX(-55%);
  }
  100% {
    transform: translateX(55%);
  }
}

/* Faint projector beam connecting down toward the cat's keyboard */
.st-holo-beam {
  position: absolute;
  left: 14%;
  right: 14%;
  bottom: -11px;
  height: 11px;
  pointer-events: none;
  background: linear-gradient(
    to bottom,
    color-mix(in srgb, var(--st-holo) 42%, transparent) 0%,
    color-mix(in srgb, var(--st-holo-2) 18%, transparent) 55%,
    transparent 100%
  );
  clip-path: polygon(10% 0%, 90% 0%, 72% 100%, 28% 100%);
  opacity: 0.72;
  transition: opacity var(--st-dur-2) var(--st-ease-out);
}

.st-holo-mini-card[data-hovered='true'] {
  width: 196px;
  transform: translateX(-16px) rotateY(-3deg) scale(1.03);
  border-color: var(--st-holo);
  box-shadow:
    -14px 18px 36px color-mix(in srgb, var(--st-text-1) 18%, transparent),
    0 0 28px var(--st-holo-glow),
    0 0 12px -2px color-mix(in srgb, var(--st-holo-2) 45%, transparent),
    inset 0 1px 0 var(--st-rim);
  opacity: 1;
  z-index: 25;
}

.st-holo-mini-card[data-hovered='true'] .st-holo-beam {
  opacity: 0.95;
}

.st-holo-mini-card[data-active='true'] {
  border-color: var(--st-holo);
  transform: translateX(-8px) rotateY(-8deg);
  box-shadow:
    0 0 0 1.5px color-mix(in srgb, var(--st-holo) 84%, transparent),
    0 0 28px var(--st-holo-glow),
    inset 0 1px 0 var(--st-rim);
  opacity: 1;
  z-index: 20;
}

.st-holo-mini-card[data-active='true'][data-hovered='true'] {
  width: 196px;
  transform: translateX(-16px) rotateY(-3deg) scale(1.03);
}

.st-holo-mini-card[data-pulse='true'] {
  border-color: var(--st-holo);
  box-shadow:
    0 0 0 2px color-mix(in srgb, var(--st-holo) 88%, transparent),
    0 0 32px var(--st-holo-glow),
    0 0 18px color-mix(in srgb, var(--st-holo-2) 55%, transparent);
}

.st-holo-mini-card[data-pulse='true'] .st-holo-mini-fx,
.st-holo-mini-card[data-pulse='true'] .st-holo-mini-top,
.st-holo-mini-card[data-pulse='true'] .st-holo-mini-preview {
  animation: st-holo-mini-flicker 540ms var(--st-ease-out);
}

.st-holo-mini-card[data-pulse='true'] .st-holo-beam {
  opacity: 1;
}

@keyframes st-holo-mini-flicker {
  0% { opacity: 0.55; }
  22% { opacity: 1; }
  40% { opacity: 0.72; }
  65% { opacity: 1; }
  80% { opacity: 0.88; }
  100% { opacity: 1; }
}

.st-holo-corner-badge {
  position: absolute;
  left: -6px;
  bottom: -4px;
  z-index: 2;
  min-width: 20px;
  height: 20px;
  padding: 0 5px;
  border-radius: var(--st-r-xs);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: var(--st-mono);
  font-size: 9.5px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  line-height: 1;
  color: var(--st-text-on-accent);
  background: linear-gradient(135deg, var(--st-holo) 0%, var(--st-holo-2) 100%);
  box-shadow:
    0 4px 10px -1px var(--st-holo-glow),
    inset 0 1px 0 color-mix(in srgb, var(--st-text-on-accent) 55%, transparent);
  transition: transform var(--st-dur-4) var(--st-spring-bouncy);
}

.st-holo-corner-badge[data-empty='true'] {
  background: linear-gradient(
    135deg,
    color-mix(in srgb, var(--st-ok) 85%, var(--st-holo)) 0%,
    var(--st-holo) 100%
  );
}

.st-holo-mini-card[data-pulse='true'] .st-holo-corner-badge {
  transform: scale(1.12);
}

.st-holo-mini-top {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 5px;
}

.st-holo-mini-tag {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.02em;
  font-variant-numeric: tabular-nums;
  color: var(--st-holo-text);
}

.st-holo-mini-dot {
  --st-pulse-color: var(--st-holo-glow);
  width: 6px;
  height: 6px;
  border-radius: 50%;
  flex: none;
  background: var(--st-holo);
  box-shadow: 0 0 8px var(--st-holo-glow);
}

.st-holo-mini-dot[data-active='true'] {
  animation: st-pulse-ring 2.6s var(--st-ease-out) infinite;
}

.st-holo-mini-preview {
  position: relative;
  z-index: 1;
  margin-top: 2px;
  font-size: 10.5px;
  line-height: 1.35;
  color: var(--st-text-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.st-holo-mini-card[data-hovered='true'] .st-holo-mini-preview {
  white-space: normal;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.st-holo-mini-preview-text {
  display: inline-block;
  max-width: 100%;
  vertical-align: bottom;
  animation: st-holo-text-retype 340ms var(--st-ease-out) both;
}

@keyframes st-holo-text-retype {
  0% {
    opacity: 0.15;
    transform: translateY(3px);
    clip-path: inset(0 100% 0 0);
  }
  45% {
    opacity: 0.85;
  }
  100% {
    opacity: 1;
    transform: translateY(0);
    clip-path: inset(0 0 0 0);
  }
}

/* =========================================================
 * Stationary Crafted Classic Bongo Cat
 * ========================================================= */
.st-cat-trigger {
  pointer-events: auto;
  position: relative;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  filter: var(--st-cat-shadow);
}

/* Stationary guarantee: never moves or scales on hover/active */
.st-cat-trigger:hover,
.st-cat-trigger:active {
  transform: none;
}

.st-cat-svg {
  display: block;
  overflow: visible;
}

.st-cat-stop-fur { stop-color: var(--st-cat-fur); }
.st-cat-stop-shade { stop-color: var(--st-cat-shade); }
.st-cat-stop-desk-mid { stop-color: var(--st-cat-desk-mid); }
.st-cat-stop-desk-edge { stop-color: var(--st-cat-desk-edge); }
.st-cat-stop-desk-bevel { stop-color: var(--st-cat-desk-bevel); }
.st-cat-stop-holo { stop-color: var(--st-holo); }

.st-cat-fur-fill { fill: var(--st-cat-fur); }
.st-cat-ink-fill { fill: var(--st-cat-ink); }
.st-cat-ink-stroke { stroke: var(--st-cat-ink); }
.st-cat-bean { fill: var(--st-cat-bean); }
.st-cat-ear-inner { fill: var(--st-cat-bean); opacity: 0.48; }
.st-cat-desk-shadow { fill: var(--st-cat-ink); }

/* Idle blinking eyes (cheap transform-only loop) */
.st-cat-eye {
  transform-box: fill-box;
  transform-origin: 50% 50%;
  animation: st-cat-blink 5.2s var(--st-ease-in-out) infinite;
}

@keyframes st-cat-blink {
  0%, 92%, 100% {
    transform: scaleY(1);
  }
  95.5% {
    transform: scaleY(0.12);
  }
}

/* Occasional subtle ear twitch (cheap transform-only loop) */
.st-cat-ear-l {
  transform-box: view-box;
  transform-origin: 43.5px 16.5px;
  animation: st-cat-ear-twitch-l 8.6s var(--st-ease-out) infinite;
}

.st-cat-ear-r {
  transform-box: view-box;
  transform-origin: 78px 20.5px;
  animation: st-cat-ear-twitch-r 12.4s var(--st-ease-out) infinite;
}

@keyframes st-cat-ear-twitch-l {
  0%, 89%, 100% {
    transform: rotate(0deg);
  }
  91.5% {
    transform: rotate(-7.5deg);
  }
  94% {
    transform: rotate(2.2deg);
  }
  96.5% {
    transform: rotate(-2.5deg);
  }
}

@keyframes st-cat-ear-twitch-r {
  0%, 91%, 100% {
    transform: rotate(0deg);
  }
  93.5% {
    transform: rotate(6.5deg);
  }
  96% {
    transform: rotate(-1.8deg);
  }
}

/* Fast typing rosy cheeks */
.st-cat-blush-group {
  opacity: 0;
  transform-box: view-box;
  transform-origin: 56px 37px;
  transform: scale(0.8);
  transition:
    opacity var(--st-dur-2) var(--st-ease-out),
    transform var(--st-dur-3) var(--st-spring-bouncy);
}

.st-cat-blush-group[data-fast='true'] {
  opacity: 0.86;
  transform: scale(1);
}

.st-cat-blush {
  fill: var(--st-cat-blush);
}

/* Desk holo pool reflection */
.st-cat-desk-holo-pool {
  opacity: 0.42;
  transition: opacity var(--st-dur-3) var(--st-ease-out);
}

.st-cat-trigger[data-holo='true'] .st-cat-desk-holo-pool {
  opacity: 0.85;
}

/* Paw contact shadows on desk */
.st-cat-paw-shadow {
  fill: var(--st-cat-ink);
  opacity: 0.13;
  transform-box: fill-box;
  transform-origin: 50% 50%;
  transform: scale(0.84);
  transition:
    opacity 60ms var(--st-ease-out),
    transform 120ms var(--st-ease-out);
}

.st-cat-paw-shadow[data-down='true'] {
  opacity: 0.28;
  transform: scale(1.08);
}

/* Paws: snappy strike down + squash-and-stretch bouncy spring rebound */
.st-cat-paw {
  transform-box: view-box;
  transition: transform 270ms var(--st-spring-bouncy);
}

.st-cat-paw-left {
  transform-origin: 27px 40px;
  transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
}

.st-cat-paw-left[data-down='true'] {
  transform: translate(-3px, 10px) rotate(-14deg) scale(1.09, 0.89);
  transition: transform 55ms var(--st-ease-emph);
}

.st-cat-paw-right {
  transform-origin: 72px 47px;
  transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
}

.st-cat-paw-right[data-down='true'] {
  transform: translate(-4px, 10px) rotate(12deg) scale(1.09, 0.89);
  transition: transform 55ms var(--st-ease-emph);
}

/* Keycaps: physical depression + holo tinted fill + expanding glow ripple */
.st-cat-key-skirt {
  fill: var(--st-cat-key-skirt);
  stroke: var(--st-cat-ink);
  stroke-width: 1.1;
  opacity: 0.85;
}

.st-cat-key {
  transform: translateY(0px);
  transition: transform 140ms var(--st-spring-bouncy);
}

.st-cat-key[data-pressed='true'] {
  transform: translateY(1.3px);
  transition: transform 45ms var(--st-ease-emph);
}

.st-cat-keycap {
  fill: var(--st-cat-fur);
  stroke: var(--st-cat-ink);
  stroke-width: 1.3;
  transition: fill 70ms var(--st-ease-out);
}

.st-cat-keycap-r {
  stroke-width: 1.4;
}

.st-cat-key[data-pressed='true'] .st-cat-keycap {
  fill: color-mix(in srgb, var(--st-holo) 44%, var(--st-cat-fur));
}

.st-cat-key-glyph {
  stroke: var(--st-cat-ink);
  opacity: 0.48;
}

.st-cat-key-text {
  font-family: var(--st-font);
}

.st-cat-key-ripple {
  fill: color-mix(in srgb, var(--st-holo) 52%, transparent);
  opacity: 0;
  transform-box: fill-box;
  transform-origin: 50% 50%;
  transform: scale(0.75);
  transition:
    opacity 160ms var(--st-ease-out),
    transform 220ms var(--st-ease-out);
}

.st-cat-key-ripple[data-pressed='true'] {
  opacity: 0.72;
  transform: scale(1.18);
  transition:
    opacity 55ms var(--st-ease-out),
    transform 110ms var(--st-ease-out);
}

/* =========================================================
 * Foreground Holographic Todo Stage Screen
 * ========================================================= */
.st-holo-screen {
  --st-holo-panel-bg: color-mix(in srgb, var(--st-holo-surface) 76%, var(--st-surface-strong));
  --st-holo-row-bg: color-mix(in srgb, var(--st-surface-strong) 78%, var(--st-holo-surface));
  --st-holo-row-hover-bg: color-mix(in srgb, var(--st-surface-strong) 88%, var(--st-holo-surface));
  --st-holo-line: color-mix(in srgb, var(--st-holo) 28%, var(--st-stroke));

  pointer-events: auto;
  position: fixed;
  top: 84px;
  right: 136px;
  width: var(--st-stage-width, 344px);
  max-height: calc(100vh - 100px);
  border-radius: var(--st-r-lg);
  background: var(--st-holo-panel-bg);
  box-shadow:
    var(--st-shadow-lg),
    0 0 36px -6px var(--st-holo-glow),
    inset 0 1px 0 var(--st-rim);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  z-index: 36;
  transform-origin: right center;
  animation: st-holo-project-in 400ms var(--st-spring) backwards;
}

.st-root[data-theme='dark'] .st-holo-screen {
  --st-holo-panel-bg: color-mix(in srgb, var(--st-holo-surface) 84%, var(--st-surface-strong));
  --st-holo-row-bg: color-mix(in srgb, var(--st-surface) 74%, var(--st-holo-surface));
  --st-holo-row-hover-bg: color-mix(in srgb, var(--st-surface-soft) 82%, var(--st-holo-surface));
  --st-holo-line: color-mix(in srgb, var(--st-holo) 34%, var(--st-stroke));
}

@keyframes st-holo-project-in {
  0% {
    opacity: 0;
    transform: translateX(14px) scaleY(0.05) scaleX(0.92);
    filter: blur(8px) brightness(1.3);
  }
  34% {
    opacity: 0.72;
    filter: blur(2.5px) brightness(1.12);
  }
  52% {
    opacity: 0.56;
  }
  100% {
    opacity: 1;
    transform: translateX(0) scaleY(1) scaleX(1);
    filter: blur(0) brightness(1);
  }
}

/* Animated conic border using --st-angle + st-border-spin */
.st-holo-border {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1.25px;
  pointer-events: none;
  z-index: 3;
  background: conic-gradient(
    from var(--st-angle),
    color-mix(in srgb, var(--st-holo) 82%, transparent) 0deg,
    color-mix(in srgb, var(--st-holo-2) 72%, transparent) 90deg,
    color-mix(in srgb, var(--st-holo) 22%, transparent) 165deg,
    color-mix(in srgb, var(--st-holo) 78%, transparent) 245deg,
    color-mix(in srgb, var(--st-holo-2) 76%, transparent) 315deg,
    color-mix(in srgb, var(--st-holo) 82%, transparent) 360deg
  );
  -webkit-mask: linear-gradient(var(--st-text-on-accent) 0 0) content-box, linear-gradient(var(--st-text-on-accent) 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(var(--st-text-on-accent) 0 0) content-box, linear-gradient(var(--st-text-on-accent) 0 0);
  mask-composite: exclude;
  animation: st-border-spin 9s linear infinite;
}

/* Low-opacity scanline + grid + top holo sheen overlay */
.st-holo-grid {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  opacity: 0.65;
  background-image:
    linear-gradient(
      180deg,
      color-mix(in srgb, var(--st-holo) 12%, transparent) 0%,
      transparent 34%,
      color-mix(in srgb, var(--st-holo-2) 8%, transparent) 100%
    ),
    repeating-linear-gradient(
      0deg,
      color-mix(in srgb, var(--st-holo) 6%, transparent) 0px,
      color-mix(in srgb, var(--st-holo) 6%, transparent) 1px,
      transparent 1px,
      transparent 5px
    ),
    linear-gradient(
      90deg,
      color-mix(in srgb, var(--st-holo) 5%, transparent) 1px,
      transparent 1px
    ),
    linear-gradient(
      0deg,
      color-mix(in srgb, var(--st-holo) 5%, transparent) 1px,
      transparent 1px
    );
  background-size: 100% 100%, 100% 5px, 24px 24px, 24px 24px;
}

/* Corner bracket ornaments */
.st-holo-corners {
  position: absolute;
  inset: 7px;
  pointer-events: none;
  z-index: 3;
}

.st-holo-corner {
  position: absolute;
  width: 10px;
  height: 10px;
  border-color: var(--st-holo);
  border-style: solid;
  border-width: 0;
  opacity: 0.8;
}

.st-holo-corner-tl {
  top: 0;
  left: 0;
  border-top-width: 1.5px;
  border-left-width: 1.5px;
  border-top-left-radius: 5px;
}

.st-holo-corner-tr {
  top: 0;
  right: 0;
  border-top-width: 1.5px;
  border-right-width: 1.5px;
  border-top-right-radius: 5px;
  border-color: var(--st-holo-2);
}

.st-holo-corner-bl {
  bottom: 0;
  left: 0;
  border-bottom-width: 1.5px;
  border-left-width: 1.5px;
  border-bottom-left-radius: 5px;
  border-color: var(--st-holo-2);
}

.st-holo-corner-br {
  bottom: 0;
  right: 0;
  border-bottom-width: 1.5px;
  border-right-width: 1.5px;
  border-bottom-right-radius: 5px;
}

/* Header */
.st-holo-stage-head {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 9px 12px 9px 15px;
  border-bottom: 1px solid var(--st-holo-line);
  background: linear-gradient(
    90deg,
    color-mix(in srgb, var(--st-holo) 10%, transparent) 0%,
    transparent 65%,
    color-mix(in srgb, var(--st-holo-2) 10%, transparent) 100%
  );
}

.st-holo-stage-title {
  flex: 1;
  min-width: 0;
  font-family: var(--st-font-display);
  font-size: 12.5px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--st-text-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.st-holo-stage-body {
  position: relative;
  z-index: 2;
  flex: 1 1 auto;
  min-height: 0;
  padding: 12px 14px 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.st-holo-input-row {
  display: flex;
  align-items: center;
  gap: 7px;
  flex: none;
}

.st-holo-todo-list {
  flex: 1 1 auto;
  min-height: 0;
  max-height: 292px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding-right: 2px;
  scrollbar-width: thin;
}

.st-holo-todo-list::-webkit-scrollbar {
  width: 4px;
}

.st-holo-todo-list::-webkit-scrollbar-thumb {
  border-radius: 999px;
  background: color-mix(in srgb, var(--st-holo) 38%, transparent);
}

.st-holo-empty {
  padding: 18px 10px;
  border-radius: var(--st-r-sm);
  border: 1px dashed var(--st-holo-line);
  font-size: 11.5px;
  line-height: 1.5;
  color: var(--st-text-2);
  text-align: center;
}

.st-holo-row {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 9px;
  border-radius: var(--st-r-sm);
  border: 1px solid color-mix(in srgb, var(--st-holo) 22%, var(--st-stroke));
  background: var(--st-holo-row-bg);
  cursor: pointer;
  animation: st-holo-row-in 300ms var(--st-spring) var(--st-row-delay, 0ms) backwards;
  transition:
    border-color var(--st-dur-1) var(--st-ease-out),
    background var(--st-dur-1) var(--st-ease-out),
    box-shadow var(--st-dur-2) var(--st-ease-out),
    transform var(--st-dur-2) var(--st-ease-out);
}

@keyframes st-holo-row-in {
  from {
    opacity: 0;
    transform: translateX(8px);
    filter: blur(3px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
    filter: blur(0);
  }
}

.st-holo-row:hover {
  border-color: color-mix(in srgb, var(--st-holo) 58%, transparent);
  background: var(--st-holo-row-hover-bg);
}

.st-holo-row[data-pinned='true'] {
  border-color: var(--st-holo);
  background: color-mix(in srgb, var(--st-holo) 12%, var(--st-holo-row-hover-bg));
  box-shadow:
    0 0 16px -4px var(--st-holo-glow),
    inset 3px 0 0 var(--st-holo);
}

.st-holo-todo-text {
  flex: 1;
  min-width: 0;
  font-size: 12px;
  line-height: 1.4;
  color: var(--st-text-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  transition: color var(--st-dur-2) var(--st-ease-out), opacity var(--st-dur-2) var(--st-ease-out);
}

.st-holo-row[data-done='true'] {
  cursor: default;
  opacity: 0.72;
}

.st-holo-row[data-done='true'] .st-holo-todo-text {
  text-decoration: line-through;
  color: var(--st-text-3);
}

.st-holo-stage-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 8px;
  border-top: 1px solid var(--st-holo-line);
}

.st-holo-hint {
  font-size: 10.5px;
  color: var(--st-text-2);
  line-height: 1.35;
}

.st-holo-interval-select {
  width: 138px;
  flex: none;
}

/* =========================================================
 * Holo-scoped Shared Form Atom Overrides
 * (.st-input, .st-btn, .st-select, .st-icon-btn, .st-check, .st-chip)
 * ========================================================= */
.st-holo-screen .st-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 20px;
  padding: 0 7px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.04em;
  white-space: nowrap;
}

.st-holo-screen .st-chip.st-holo-chip {
  font-family: var(--st-mono);
  letter-spacing: 0.09em;
  border: 1px solid color-mix(in srgb, var(--st-holo) 65%, transparent);
  background: color-mix(in srgb, var(--st-holo) 16%, transparent);
  color: var(--st-holo-text);
  box-shadow: 0 0 12px -3px var(--st-holo-glow);
}

.st-holo-chip-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--st-holo);
  box-shadow: 0 0 6px var(--st-holo);
}

.st-holo-screen .st-chip.st-holo-pin {
  flex: none;
  height: 18px;
  padding: 0 7px;
  border: 1px solid color-mix(in srgb, var(--st-holo) 58%, var(--st-holo-2));
  background: linear-gradient(
    135deg,
    color-mix(in srgb, var(--st-holo) 24%, transparent),
    color-mix(in srgb, var(--st-holo-2) 22%, transparent)
  );
  color: var(--st-holo-text);
  box-shadow: 0 0 12px -2px var(--st-holo-glow);
}

.st-holo-screen .st-input,
.st-holo-screen .st-select {
  height: 30px;
  padding: 0 9px;
  border-radius: var(--st-r-xs);
  border: 1px solid color-mix(in srgb, var(--st-holo) 34%, var(--st-stroke));
  background: color-mix(in srgb, var(--st-surface-strong) 84%, var(--st-holo-surface));
  color: var(--st-text-1);
  font-size: 12px;
  outline: none;
  transition:
    border-color var(--st-dur-1) var(--st-ease-out),
    box-shadow var(--st-dur-1) var(--st-ease-out),
    background var(--st-dur-1) var(--st-ease-out);
}

.st-root[data-theme='dark'] .st-holo-screen .st-input,
.st-root[data-theme='dark'] .st-holo-screen .st-select {
  background: color-mix(in srgb, var(--st-surface-sunken) 78%, var(--st-holo-surface));
}

.st-holo-screen .st-input {
  width: auto;
  flex: 1 1 0%;
  min-width: 0;
  user-select: text;
}

.st-holo-screen .st-input::placeholder {
  color: var(--st-text-3);
}

.st-holo-screen .st-input:focus,
.st-holo-screen .st-select:focus {
  border-color: var(--st-holo);
  box-shadow: 0 0 0 2.5px color-mix(in srgb, var(--st-holo) 28%, transparent);
}

.st-holo-screen .st-btn[data-variant='primary'] {
  height: 30px;
  padding: 0 11px;
  border-radius: var(--st-r-xs);
  border: 1px solid color-mix(in srgb, var(--st-holo) 70%, var(--st-holo-2));
  background: linear-gradient(135deg, var(--st-holo) 0%, var(--st-accent-2) 55%, var(--st-holo-2) 100%);
  color: var(--st-text-on-accent);
  font-size: 12px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  white-space: nowrap;
  cursor: pointer;
  box-shadow:
    0 4px 14px -3px var(--st-holo-glow),
    inset 0 1px 0 color-mix(in srgb, var(--st-text-on-accent) 45%, transparent);
  transition:
    transform var(--st-dur-1) var(--st-ease-out),
    filter var(--st-dur-1) var(--st-ease-out),
    box-shadow var(--st-dur-2) var(--st-ease-out);
}

.st-holo-screen .st-btn[data-variant='primary']:hover {
  filter: brightness(1.06);
  box-shadow:
    0 6px 18px -2px var(--st-holo-glow),
    inset 0 1px 0 color-mix(in srgb, var(--st-text-on-accent) 55%, transparent);
}

.st-holo-screen .st-btn[data-variant='primary']:active {
  transform: scale(0.96);
}

.st-holo-screen .st-icon-btn {
  width: 24px;
  height: 24px;
  padding: 0;
  border: 1px solid transparent;
  border-radius: var(--st-r-xs);
  background: transparent;
  color: var(--st-text-2);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  cursor: pointer;
  transition:
    background var(--st-dur-1) var(--st-ease-out),
    border-color var(--st-dur-1) var(--st-ease-out),
    color var(--st-dur-1) var(--st-ease-out),
    transform var(--st-dur-1) var(--st-ease-out);
}

.st-holo-screen .st-icon-btn:hover {
  background: color-mix(in srgb, var(--st-holo) 16%, transparent);
  border-color: color-mix(in srgb, var(--st-holo) 34%, transparent);
  color: var(--st-holo-text);
}

.st-holo-screen .st-icon-btn[data-variant='danger']:hover,
.st-holo-screen .st-icon-btn.st-holo-del-btn:hover {
  background: var(--st-err-soft);
  border-color: color-mix(in srgb, var(--st-err) 35%, transparent);
  color: var(--st-err);
}

.st-holo-screen .st-icon-btn:active {
  transform: scale(0.92);
}

/* Round 18px checkbox with holo aura & draw-check animation */
.st-holo-screen .st-check {
  width: 18px;
  height: 18px;
  padding: 0;
  flex: none;
  border-radius: 50%;
  border: 1.5px solid color-mix(in srgb, var(--st-holo) 58%, var(--st-stroke-strong));
  background: color-mix(in srgb, var(--st-holo) 8%, var(--st-surface-strong));
  color: var(--st-text-on-accent);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition:
    background var(--st-dur-2) var(--st-ease-out),
    border-color var(--st-dur-2) var(--st-ease-out),
    box-shadow var(--st-dur-2) var(--st-ease-out),
    transform var(--st-dur-4) var(--st-spring-bouncy);
}

.st-root[data-theme='dark'] .st-holo-screen .st-check {
  background: color-mix(in srgb, var(--st-holo) 10%, var(--st-surface-sunken));
}

.st-holo-screen .st-check:hover {
  border-color: var(--st-holo);
  box-shadow: 0 0 8px -1px var(--st-holo-glow);
}

.st-holo-screen .st-check:active {
  transform: scale(0.88);
}

.st-holo-screen .st-check[data-done='true'] {
  border-color: var(--st-ok);
  background: linear-gradient(135deg, var(--st-ok) 0%, var(--st-holo) 100%);
  box-shadow: 0 0 10px -1px color-mix(in srgb, var(--st-ok) 48%, transparent);
}

.st-holo-screen .st-check[data-done='true'] svg path {
  stroke-dasharray: 18;
  animation: st-draw-check 260ms var(--st-ease-out) both;
}

/* =========================================================
 * Reduced Motion
 * ========================================================= */
@media (prefers-reduced-motion: reduce) {
  .st-holo-mini-card,
  .st-holo-mini-fx,
  .st-holo-mini-top,
  .st-holo-mini-preview,
  .st-holo-mini-sweep,
  .st-holo-mini-dot,
  .st-holo-mini-preview-text,
  .st-holo-corner-badge,
  .st-cat-eye,
  .st-cat-ear-l,
  .st-cat-ear-r,
  .st-cat-blush-group,
  .st-cat-paw,
  .st-cat-paw-shadow,
  .st-cat-key,
  .st-cat-key-ripple,
  .st-holo-screen,
  .st-holo-border,
  .st-holo-row,
  .st-holo-screen .st-check,
  .st-holo-screen .st-check[data-done='true'] svg path {
    animation: none !important;
    transition-duration: 1ms !important;
    transition-delay: 0ms !important;
  }
}
`
