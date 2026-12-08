export function getU() {
  const w = window.innerWidth;
  if (w < 821) return w / 390;
  return Math.min(w / 1440, window.innerHeight / 956);
}

export function isPhone() {
  return window.innerWidth < 821;
}

export function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

export function mod(value, divisor) {
  return ((value % divisor) + divisor) % divisor;
}
