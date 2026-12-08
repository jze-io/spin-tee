import { useEffect, useRef } from "react";
import {
  BACK_IMG,
  HERO_IMG,
  MODEL_IMG,
  MODEL_WHITE_BACK_IMG,
  SPIN_MARK_DARK,
  SPIN_MARK_LIGHT,
} from "../data/assets";
import { getU, isPhone } from "../lib/layout";
import { clearMask, fadeIn } from "../lib/motion";
import { useTheme } from "../hooks/useTheme";
import MediaImage from "./MediaImage";
import { LetterSpans, StencilText } from "./Letters";

function MoonIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="M11.8 10.9A5.4 5.4 0 0 1 5.1 4.2c0-.85.2-1.65.55-2.36A5.8 5.8 0 1 0 14.16 9.35c-.7.35-1.5.55-2.36.55Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <circle
        cx="8"
        cy="8"
        r="2.4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M8 1v1.8M8 13.2V15M1 8h1.8M13.2 8H15M3.05 3.05l1.27 1.27M11.68 11.68l1.27 1.27M12.95 3.05l-1.27 1.27M4.32 11.68l-1.27 1.27"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

const AVATARS = [
  {
    src: MODEL_IMG,
    fit: "cover",
    position: "50% 5%",
    alt: "Model portrait",
  },
  {
    src: MODEL_IMG,
    fit: "cover",
    position: "50% 20%",
    alt: "Sport glasses detail",
    style: { transform: "scale(1.9)", transformOrigin: "50% 24%" },
  },
  {
    src: BACK_IMG,
    fit: "cover",
    position: "50% 60%",
    alt: "Back view of the SPIN logo tee",
  },
];

function retypeStencil(line, timers) {
  if (!line) return;
  const characters = Array.from(line.querySelectorAll(".stencil-run .char"));
  let delay = 0;

  for (let i = characters.length - 1; i >= 3; i--) {
    const character = characters[i];
    timers.push(
      setTimeout(() => {
        character.style.visibility = "hidden";
      }, delay)
    );
    delay += 45;
  }

  timers.push(
    setTimeout(() => {
      let showDelay = 0;
      for (let i = 3; i < characters.length; i++) {
        const character = characters[i];
        timers.push(
          setTimeout(() => {
            character.style.visibility = "visible";
          }, showDelay)
        );
        showDelay += 50;
      }
    }, delay + 450)
  );
}

export default function Hero() {
  const navLeft = useRef(null);
  const navRight = useRef(null);
  const rays = useRef(null);
  const video = useRef(null);
  const avatars = useRef(null);
  const copy = useRef(null);
  const ctas = useRef(null);
  const headline = useRef(null);
  const line1 = useRef(null);
  const line2 = useRef(null);
  const athlete = useRef(null);
  const started = useRef(false);
  const [isDark, toggleTheme] = useTheme();

  const goToShop = () => {
    const shop = document.getElementById("shop");
    if (!shop) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    shop.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  };

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const u = getU();
    const phone = isPhone();
    const letters = headline.current
      ? Array.from(headline.current.querySelectorAll(".char"))
      : [];

    if (reduced) {
      [navLeft, navRight, rays, video, avatars, copy, ctas].forEach((ref) =>
        ref.current?.classList.remove("anim-hidden")
      );
      letters.forEach((letter) => {
        letter.style.clipPath = "none";
        letter.style.opacity = "1";
      });
      if (athlete.current) {
        athlete.current.style.transform = "none";
        athlete.current.style.opacity = "1";
        clearMask(athlete.current);
      }
      return undefined;
    }

    letters.forEach((letter) => {
      letter.style.clipPath = "inset(0 0 100% 0)";
      letter.style.opacity = ".35";
    });

    let cancelled = false;
    const timers = [];
    const at = (ms, fn) => timers.push(setTimeout(fn, ms));
    const img = athlete.current;

    timers.push(
      setTimeout(() => {
        if (started.current) return;
        [navLeft, navRight, rays, video, avatars, copy, ctas].forEach((ref) =>
          ref.current?.classList.remove("anim-hidden")
        );
        letters.forEach((letter) => {
          letter.style.clipPath = "none";
          letter.style.opacity = "1";
        });
        if (img) {
          img.style.transform = "none";
          img.style.opacity = "1";
          clearMask(img);
        }
      }, 6000)
    );

    const decode = (async () => {
      if (img) {
        try {
          await img.decode();
        } catch {
          /* the timeline still runs if decoding is unavailable */
        }
      }
      try {
        await document.fonts.ready;
      } catch {
        /* ignore font readiness failures */
      }
    })();

    const timeout = new Promise((resolve) => setTimeout(resolve, 4000));

    Promise.race([decode, timeout]).then(() => {
      if (cancelled) return;
      started.current = true;

      at(0, () => {
        fadeIn(navLeft.current, { duration: 550 });
        fadeIn(navRight.current, { duration: 550 });
        fadeIn(img, {
          duration: 650,
          easing: "cubic-bezier(.3,0,.2,1)",
        });
      });

      at(1020, () => {
        if (!img) return;
        img.animate(
          [
            { transform: `translateY(${(phone ? -90 : -140) * u}px)` },
            { transform: "translateY(0px)" },
          ],
          {
            duration: 620,
            easing: "cubic-bezier(.3,0,.15,1)",
            fill: "both",
          }
        );
      });

      at(1100, () => fadeIn(rays.current, { duration: 600 }));
      at(1130, () => fadeIn(video.current, { duration: 550 }));
      at(1240, () => {
        fadeIn(avatars.current, { duration: 350 });
        fadeIn(copy.current, { duration: 350 });
      });
      at(1370, () => fadeIn(ctas.current, { duration: 500 }));

      const wipe = (line, start, step) => {
        if (!line.current) return 0;
        const characters = Array.from(line.current.querySelectorAll(".char"));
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

      at(0, () => {
        wipe(line1, 1540, 18);
        const line2End = wipe(line2, 1570, 40);
        at(line2End + 150, () => retypeStencil(line2.current, timers));
      });
    });

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <section className="hero-section">
      <div className="hero-panel">
        <svg
          className="hero-notch"
          viewBox="0 0 560 61"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 0 C34 0 46 6 60 22 L78 44 C88 56 98 61 116 61 L444 61 C462 61 472 56 482 44 L500 22 C514 6 526 0 560 0 Z"
            fill="var(--bezel)"
          />
        </svg>

        <div className="hero-logo">SPIN</div>

        <nav className="hero-nav-left anim-hidden" ref={navLeft}>
          {["SHOP", "MEN", "WOMEN", "TRENDING"].map((item, index) => (
            <a
              href={item === "SHOP" ? "#shop" : "#"}
              key={item}
              className={index > 1 ? "nav-extra" : ""}
              onClick={
                item === "SHOP"
                  ? (event) => {
                      event.preventDefault();
                      goToShop();
                    }
                  : undefined
              }
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="hero-nav-right anim-hidden" ref={navRight}>
          <a href="#">SEASONAL</a>
          <a href="#">ACCESSORIES</a>
          <button className="pill pill-dark nav-signup" type="button">
            SIGN&nbsp; IN / UP
          </button>
          <button
            className="theme-btn"
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDark ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>

        <div className="hero-mark anim-hidden" ref={rays} aria-hidden="true">
          <img className="hero-mark-dark" src={SPIN_MARK_DARK} alt="" />
          <img className="hero-mark-light" src={SPIN_MARK_LIGHT} alt="" />
        </div>

        <div className="athlete-wrap">
          <img
            ref={athlete}
            className="athlete-img"
            src={HERO_IMG}
            alt="Model wearing a cream flame-print jacket and orange sport glasses"
          />
        </div>

        <h1 className="hero-headline" ref={headline}>
          <span className="headline-line" ref={line1}>
            <LetterSpans text="CLOTHING THAT KEEPS UP" />
          </span>
          <span className="headline-line" ref={line2}>
            <LetterSpans text="WITH EVERY " />
            <StencilText text="TURN YOU TAKE!" />
          </span>
        </h1>

        <div className="hero-ctas anim-hidden" ref={ctas}>
          <button className="pill pill-dark" type="button" onClick={goToShop}>
            SHOP NOW
          </button>
          <button className="pill pill-light" type="button">
            EXPLORE ALL
          </button>
        </div>

        <div className="hero-avatars anim-hidden" ref={avatars}>
          {AVATARS.map((avatar, index) => (
            <div className="avatar" key={index}>
              <MediaImage
                src={avatar.src}
                alt={avatar.alt}
                fit={avatar.fit}
                position={avatar.position}
                style={avatar.style}
              />
            </div>
          ))}
        </div>

        <p className="hero-copy anim-hidden" ref={copy}>
          Simple pieces, made to move with you through every turn of the day
        </p>

        <div className="hero-video anim-hidden" ref={video}>
          <MediaImage
            className="hero-video-frame"
            src={MODEL_WHITE_BACK_IMG}
            alt="Back view of the white SPIN tee"
            fit="cover"
            position="50% 78%"
          />
        </div>
      </div>
    </section>
  );
}
