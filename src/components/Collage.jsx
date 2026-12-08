import { useEffect, useRef } from "react";
import { BACK_IMG, MODEL_IMG } from "../data/assets";
import { EASE_STRIP } from "../lib/easing";
import { getU } from "../lib/layout";
import { fadeIn, stripReveal } from "../lib/motion";
import MediaImage from "./MediaImage";

export default function Collage() {
  const section = useRef(null);
  const center = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sec = section.current;
    if (!sec) return undefined;

    if (reduced) {
      sec
        .querySelectorAll(".anim-hidden")
        .forEach((element) => element.classList.remove("anim-hidden"));
      if (center.current) center.current.style.opacity = "1";
      return undefined;
    }

    let done = false;

    const trigger = () => {
      if (center.current) {
        center.current.style.opacity = "1";
        stripReveal(center.current, {
          duration: 470,
          pitch: 40 * getU(),
          phase: 0,
          ease: EASE_STRIP,
        });
      }
      sec
        .querySelectorAll(".collage-fade")
        .forEach((element) =>
          fadeIn(element, {
            duration: 500,
            easing: "cubic-bezier(.45,0,.35,1)",
          })
        );
    };

    const check = () => {
      if (done) return;
      const rect = sec.getBoundingClientRect();
      const vh = window.innerHeight;
      const shouldTrigger =
        (rect.top < vh * 0.18 && rect.bottom > vh * 0.3) ||
        (rect.top >= 0 && rect.bottom <= vh);
      if (shouldTrigger) {
        done = true;
        trigger();
      }
    };

    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);

    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  return (
    <section className="collage-section" ref={section}>
      <div className="collage-panel">
        <div className="collage-frame">
          <div className="collage-card collage-left collage-fade anim-hidden">
            <MediaImage
              src={MODEL_IMG}
              alt="Close-up of the model wearing mirrored sport glasses"
              fit="cover"
              position="50% 20%"
              style={{ transform: "scale(1.8)", transformOrigin: "50% 22%" }}
            />
          </div>

          <div
            className="collage-word collage-fade anim-hidden"
            aria-hidden="true"
          >
            {[0, 1, 2].map((index) => (
              <span className="collage-word-item" key={index}>
                SPIN
              </span>
            ))}
          </div>

          <div className="collage-card collage-right collage-fade anim-hidden">
            <MediaImage
              src={MODEL_IMG}
              alt="Close-up of the model wearing the flame print jacket"
              fit="cover"
              position="50% 72%"
              style={{ transform: "scale(1.7)", transformOrigin: "50% 72%" }}
            />
          </div>

          <div className="collage-card collage-center">
            <MediaImage
              ref={center}
              className="collage-center-photo"
              src={BACK_IMG}
              alt="Back view of the SPIN logo tee"
              fit="cover"
              position="50% 50%"
            />
          </div>

          <p className="collage-para collage-para-top collage-fade anim-hidden">
            Minimal design meets real life, so every tee, layer, and knit you
            wear is made to follow you through the busiest, most unpredictable
            parts of your day.
          </p>
          <p className="collage-para collage-para-bottom collage-fade anim-hidden">
            Brushed fleece for every body—made for icy mornings and warm
            evenings.
          </p>
        </div>
      </div>
    </section>
  );
}
