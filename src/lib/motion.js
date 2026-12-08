import { clamp } from "./layout";
import { DEFAULT_EASE, EASE_STRIP } from "./easing";

export function fadeIn(el, { duration, delay = 0, easing = DEFAULT_EASE } = {}) {
  if (!el) return null;
  el.classList.remove("anim-hidden");
  return el.animate([{ opacity: 0 }, { opacity: 1 }], {
    duration,
    delay,
    easing,
    fill: "both",
  });
}

export function clearMask(el) {
  if (!el) return;
  el.style.webkitMaskImage = "none";
  el.style.maskImage = "none";
  el.style.webkitMaskPositionY = "";
  el.style.maskPositionY = "";
}

export function stripReveal(
  el,
  { duration, pitch, phase = 0, ease = EASE_STRIP, onDone }
) {
  if (!el) return;
  const start = performance.now();

  function frame(now) {
    const t = clamp((now - start) / duration, 0, 1);
    const progress = ease ? ease(t) : t;
    const band = Math.max(0.6, progress * pitch);
    const mask = `repeating-linear-gradient(180deg, #000 0px, #000 ${band}px, transparent ${band}px, transparent ${pitch}px)`;

    el.style.webkitMaskImage = mask;
    el.style.maskImage = mask;
    el.style.webkitMaskPositionY = `${phase % pitch}px`;
    el.style.maskPositionY = `${phase % pitch}px`;

    if (t < 1) {
      requestAnimationFrame(frame);
    } else {
      clearMask(el);
      onDone?.();
    }
  }

  requestAnimationFrame(frame);
}
