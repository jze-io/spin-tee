import { useEffect } from "react";
import { clamp } from "../lib/layout";

export function useSmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return undefined;

    let target = window.scrollY;
    let current = window.scrollY;
    let raf = 0;
    let animating = false;
    let last = 0;

    const maxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const frame = (now) => {
      if (!last) last = now;
      const dt = Math.min(64, now - last);
      last = now;
      current += (target - current) * (1 - Math.pow(0.9, dt / 16.67));

      if (Math.abs(target - current) < 0.5) {
        current = target;
        animating = false;
        raf = 0;
        last = 0;
        window.scrollTo(0, current);
        return;
      }

      window.scrollTo(0, current);
      raf = requestAnimationFrame(frame);
    };

    const onWheel = (event) => {
      if (event.ctrlKey) return;
      event.preventDefault();
      if (!animating) current = target = window.scrollY;

      let delta = event.deltaY;
      if (event.deltaMode === 1) delta *= 40;
      else if (event.deltaMode === 2) delta *= window.innerHeight;

      target = clamp(target + delta, 0, maxScroll());
      if (!animating) {
        animating = true;
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    };

    const onScroll = () => {
      if (!animating) target = current = window.scrollY;
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
}
