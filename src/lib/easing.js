import { clamp } from "./layout";

export function cubicBezier(x1, y1, x2, y2) {
  const A = (a, b) => 1 - 3 * b + 3 * a;
  const B = (a, b) => 3 * b - 6 * a;
  const C = (a) => 3 * a;
  const calc = (t, a, b) => ((A(a, b) * t + B(a, b)) * t + C(a)) * t;
  const slope = (t, a, b) => 3 * A(a, b) * t * t + 2 * B(a, b) * t + C(a);

  return function (x) {
    let t = x;
    for (let i = 0; i < 10; i++) {
      const estimatedX = calc(t, x1, x2);
      const derivative = slope(t, x1, x2);
      if (Math.abs(derivative) < 1e-7) break;
      t -= (estimatedX - x) / derivative;
    }
    return calc(clamp(t, 0, 1), y1, y2);
  };
}

export const DEFAULT_EASE = "cubic-bezier(.25,.6,.3,1)";
export const EASE_STRIP = cubicBezier(0.3, 0, 0.2, 1);
export const EASE_LOOK = cubicBezier(0.3, 0, 0.3, 1);
export const EASE_LETTER = cubicBezier(0.3, 0.6, 0.4, 1);
