import { useEffect, useRef } from "react";
import { MODEL_WHITE_BACK_IMG, MODEL_WHITE_IMG } from "../data/assets";
import { EASE_LOOK } from "../lib/easing";
import { getU, mod } from "../lib/layout";
import { fadeIn, stripReveal } from "../lib/motion";
import MarqueeRow from "./MarqueeRow";
import MediaImage from "./MediaImage";
import { LetterSpans, StencilText } from "./Letters";

const LOOKS = [
  {
    src: MODEL_WHITE_IMG,
    fit: "cover",
    position: "50% 12%",
    alt: "Front view of the model wearing the white SPIN tee",
  },
  {
    src: MODEL_WHITE_BACK_IMG,
    fit: "cover",
    position: "50% 45%",
    alt: "Back view of the model wearing the white SPIN logo tee",
  },
];

export default function Marquee() {
  const section = useRef(null);
  const row1 = useRef(null);
  const row2 = useRef(null);
  const tag = useRef(null);
  const title1 = useRef(null);
  const title2 = useRef(null);
  const lookRefs = useRef([]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sec = section.current;
    if (!sec) return undefined;

    const looks = lookRefs.current.filter(Boolean);
    const line1Characters = title1.current
      ? Array.from(title1.current.querySelectorAll(".char"))
      : [];
    const line2Characters = title2.current
      ? Array.from(title2.current.querySelectorAll(".char"))
      : [];

    if (reduced) {
      tag.current?.classList.remove("anim-hidden");
      [...line1Characters, ...line2Characters].forEach((character) => {
        character.style.clipPath = "none";
        character.style.opacity = "1";
      });
      looks.forEach((look, index) => {
        look.style.opacity = index === 0 ? "1" : "0";
      });
      return undefined;
    }

    [...line1Characters, ...line2Characters].forEach((character) => {
      character.style.clipPath = "inset(0 0 100% 0)";
      character.style.opacity = ".35";
    });
    looks.forEach((look, index) => {
      look.style.opacity = index === 0 ? "1" : "0";
      look.style.zIndex = index === 0 ? "1" : "0";
    });

    let done = false;
    let driftActive = false;
    let driftStart = 0;
    let drift = 0;
    let lookTimer = null;
    let currentLook = 0;
    let zIndex = 1;
    let raf = 0;

    const tick = (now) => {
      if (driftActive) drift = (now - driftStart) * 0.05 * getU();

      const top = sec.getBoundingClientRect().top;
      const distance = -top * 0.45 + drift;
      const offset = -6 * getU();

      [row1.current, row2.current].forEach((row, index) => {
        if (!row) return;
        const width = row.scrollWidth / 6;
        if (!width) return;
        const position = mod(distance, width);
        const x = index === 0 ? position - width + offset : offset - position;
        row.style.transform = `translate3d(${x}px,0,0)`;
      });

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    const wipe = (line, start, step) => {
      if (!line) return start;
      const characters = Array.from(line.querySelectorAll(".char"));
      characters.forEach((character, index) => {
        character.animate(
          [
            { clipPath: "inset(0 0 100% 0)", opacity: 0.35 },
            { clipPath: "inset(0 0 0 0)", opacity: 1 },
          ],
          {
            duration: 110,
            delay: start + index * step,
            easing: "cubic-bezier(.3,.6,.4,1)",
            fill: "both",
          }
        );
      });
      return characters.length
        ? start + (characters.length - 1) * step + 110
        : start;
    };

    const startLooks = () => {
      currentLook = 0;
      zIndex = 1;
      lookTimer = setInterval(() => {
        if (!looks.length) return;
        const previous = looks[currentLook];
        const nextIndex = (currentLook + 1) % looks.length;
        const next = looks[nextIndex];
        next.style.zIndex = String(++zIndex);
        next.style.opacity = "1";
        stripReveal(next, {
          duration: 200,
          pitch: 34 * getU(),
          phase: 0,
          ease: EASE_LOOK,
        });
        setTimeout(() => {
          previous.style.opacity = "0";
          currentLook = nextIndex;
        }, 200);
      }, 1270);
    };

    const trigger = () => {
      fadeIn(tag.current, { duration: 150 });
      const end1 = wipe(title1.current, 150, 18);
      const end2 = wipe(title2.current, 180, 40);
      const finish = Math.max(end1, end2);

      setTimeout(() => {
        driftActive = true;
        driftStart = performance.now();
        startLooks();
      }, finish + 400);
    };

    const check = () => {
      if (done) return;
      const rect = sec.getBoundingClientRect();
      const vh = window.innerHeight;
      const shouldTrigger =
        (rect.top < vh * 0.15 && rect.bottom > vh * 0.4) ||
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
      cancelAnimationFrame(raf);
      if (lookTimer) clearInterval(lookTimer);
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  return (
    <section className="marquee-section" ref={section}>
      <div className="marquee-panel">
        <MarqueeRow ref={row1} text="SPIN" className="marquee-row-1" />
        <MarqueeRow ref={row2} text="SPIN" className="marquee-row-2" />

        <div className="marquee-card">
          {LOOKS.map((look, index) => (
            <MediaImage
              key={index}
              ref={(element) => {
                lookRefs.current[index] = element;
              }}
              className="marquee-look"
              src={look.src}
              alt={look.alt}
              fit={look.fit}
              position={look.position}
              style={{
                ...look.style,
                opacity: index === 0 ? 1 : 0,
                zIndex: index === 0 ? 1 : 0,
              }}
            />
          ))}

          <div className="marquee-arch" />

          <div className="marquee-head">
            <div className="marquee-tag anim-hidden" ref={tag}>
              LEVEL UP
            </div>
            <div className="marquee-title">
              <span className="marquee-title-line" ref={title1}>
                <LetterSpans text="WITH THE LATEST IN" />
              </span>
              <span className="marquee-title-line" ref={title2}>
                <StencilText text="WORKOUT" />
                <LetterSpans text=" WEAR" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
