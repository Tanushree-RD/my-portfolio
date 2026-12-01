"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import ThemeToggle from "../ThemeToggle";
import ProjectLetter from "./ProjectLetter";
import { SCENES, WORLD } from "./config";
import {
  AboutScene,
  BlanketDecor,
  ContactScene,
  HeroScene,
  NotesScene,
  SchoolScene,
  ToolsScene,
  WorkScene,
} from "./scenes";

const STATIC_QUERY = "(max-width: 900px), (prefers-reduced-motion: reduce)";
const SCROLL_LENGTH = "840vh";

function clamp(value: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

export default function PicnicExperience() {
  const [active, setActive] = useState(0);
  const [isStatic, setIsStatic] = useState(false);
  const [ready, setReady] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [openProject, setOpenProject] = useState<number | null>(null);

  const worldRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const travelRef = useRef<HTMLDivElement>(null);
  const smoothRef = useRef(0);
  const firstTickRef = useRef(true);
  const activeRef = useRef(-1);
  const scrolledRef = useRef(false);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const media = window.matchMedia(STATIC_QUERY);
    const update = () => setIsStatic(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const timeout = window.setTimeout(() => setReady(true), 650);
    return () => window.clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const world = worldRef.current;
    if (!world) return;

    const scenes = Array.from(world.querySelectorAll<HTMLElement>(".pw-scene"));
    scenes.forEach((element, index) => {
      const hidden = !isStatic && index !== active;
      element.toggleAttribute("inert", hidden);

      if (hidden) {
        element.setAttribute("aria-hidden", "true");
      } else {
        element.removeAttribute("aria-hidden");
      }
    });
  }, [active, isStatic]);

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      mouseRef.current = {
        x: (event.clientX / window.innerWidth - 0.5) * 2,
        y: (event.clientY / window.innerHeight - 0.5) * 2,
      };
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  useEffect(() => {
    const world = worldRef.current;
    if (!world) return;

    const sceneEls = Array.from(world.querySelectorAll<HTMLElement>(".pw-scene"));
    let frame = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const target = clamp(window.scrollY / maxScroll);

      if (firstTickRef.current) {
        smoothRef.current = target;
        firstTickRef.current = false;
      } else if (!isStatic) {
        const damping = 1 - Math.exp(-dt * 0.0085);
        smoothRef.current += (target - smoothRef.current) * damping;
        if (Math.abs(target - smoothRef.current) < 0.00004) {
          smoothRef.current = target;
        }
      } else {
        smoothRef.current = target;
      }

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${target})`;
      }

      if (target > 0.012 && !scrolledRef.current) {
        scrolledRef.current = true;
        setHasScrolled(true);
      }

      let nextActive = 0;
      if (isStatic) {
        let best = Number.POSITIVE_INFINITY;
        sceneEls.forEach((element, index) => {
          const rect = element.getBoundingClientRect();
          const center = rect.top + rect.height / 2;
          const distance = Math.abs(center - window.innerHeight / 2);
          if (distance < best) {
            best = distance;
            nextActive = index;
          }
        });
      } else {
        nextActive = clamp(
          Math.round(smoothRef.current * (SCENES.length - 1)),
          0,
          SCENES.length - 1
        );
      }

      if (nextActive !== activeRef.current) {
        activeRef.current = nextActive;
        setActive(nextActive);
      }

      if (isStatic) {
        world.style.transform = "";
        sceneEls.forEach((element) => {
          element.style.opacity = "1";
          element.style.setProperty("--scene-scale", "1");
        });
        if (travelRef.current) travelRef.current.style.opacity = "0";
      } else {
        const progress = smoothRef.current;
        const segments = SCENES.length - 1;
        const raw = progress * segments;
        const segment = Math.min(Math.floor(raw), segments - 1);
        const local = clamp(raw - segment);
        const eased = local * local * (3 - 2 * local);
        const from = SCENES[segment];
        const to = SCENES[segment + 1];

        const base = clamp(
          Math.min(window.innerWidth / 1440, window.innerHeight / 900),
          0.62,
          1.7
        );

        let zoom =
          (from.zoom + (to.zoom - from.zoom) * eased) * base;
        zoom *= 1 - 0.09 * Math.sin(Math.PI * eased);

        let rotation =
          from.rot +
          (to.rot - from.rot) * eased +
          Math.sin(Math.PI * eased) * (segment % 2 === 0 ? 1.5 : -1.5);

        const time = now * 0.001;
        rotation += Math.sin(time * 0.24) * 0.18;

        const centerX =
          from.sx +
          (to.sx - from.sx) * eased +
          mouseRef.current.x * 18;
        const centerY =
          from.sy +
          (to.sy - from.sy) * eased +
          mouseRef.current.y * 12;

        const radians = (rotation * Math.PI) / 180;
        const cos = Math.cos(radians);
        const sin = Math.sin(radians);
        const px = zoom * centerX;
        const py = zoom * centerY;

        const tx =
          window.innerWidth / 2 -
          (px * cos - py * sin) +
          Math.sin(time * 0.37) * 2;
        const ty =
          window.innerHeight / 2 -
          (px * sin + py * cos) +
          Math.cos(time * 0.31) * 2;

        world.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(
          2
        )}px, 0) rotate(${rotation.toFixed(3)}deg) scale(${zoom.toFixed(4)})`;

        sceneEls.forEach((element, index) => {
          const distance = Math.abs(progress - index / segments) * segments;
          const fade = clamp((distance - 0.1) / 0.4);
          const opacity = 1 - fade * fade * (3 - 2 * fade);
          const scale = 1 - Math.min(distance, 1) * 0.07;
          element.style.opacity = opacity.toFixed(3);
          element.style.setProperty("--scene-scale", scale.toFixed(3));
        });

        if (travelRef.current) {
          const travel = clamp(1 - Math.abs(local - 0.5) / 0.26);
          travelRef.current.style.opacity = travel.toFixed(3);
        }
      }

      frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [isStatic]);

  const goToScene = useCallback(
    (index: number) => {
      const safeIndex = Math.max(0, Math.min(SCENES.length - 1, index));
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (isStatic) {
        document.getElementById(SCENES[safeIndex].id)?.scrollIntoView({
          behavior: reduceMotion ? "auto" : "smooth",
          block: "start",
        });
      } else {
        const maxScroll = Math.max(
          1,
          document.documentElement.scrollHeight - window.innerHeight
        );
        window.scrollTo({
          top: (maxScroll * safeIndex) / (SCENES.length - 1),
          behavior: reduceMotion ? "auto" : "smooth",
        });
      }

      setActive(safeIndex);
      activeRef.current = safeIndex;
    },
    [isStatic]
  );

  const closeProject = useCallback(() => setOpenProject(null), []);

  return (
    <div className={`picnic-home ${isStatic ? "picnic-home--static" : ""}`}>
      <div className="picnic-scroll" style={{ height: SCROLL_LENGTH }} aria-hidden="true" />

      <div className="picnic-stage">
        <div
          ref={worldRef}
          className="picnic-world"
          style={{ width: WORLD.width, height: WORLD.height }}
        >
          <BlanketDecor />

          <HeroScene goToScene={goToScene} openProject={setOpenProject} />
          <AboutScene goToScene={goToScene} openProject={setOpenProject} />
          <SchoolScene />
          <ToolsScene />
          <WorkScene goToScene={goToScene} openProject={setOpenProject} />
          <NotesScene />
          <ContactScene goToScene={goToScene} openProject={setOpenProject} />
        </div>

        <div className="picnic-sun" aria-hidden="true" />
        <div className="picnic-dapple" aria-hidden="true" />
        <div className="picnic-dapple picnic-dapple--edge" aria-hidden="true" />
        <div className="picnic-night" aria-hidden="true">
          <div className="picnic-moon">
            <Image
              src="/picnic/props/moon.png"
              alt=""
              width={110}
              height={110}
            />
          </div>
          <svg
            className="picnic-lights"
            viewBox="0 0 1440 180"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d="M-20 26 C 210 118 330 142 520 64 C 710 -12 820 84 1010 72 C 1200 60 1280 96 1460 30"
              stroke="rgba(255, 232, 178, 0.34)"
              strokeWidth="1.6"
            />
            {[140, 292, 442, 600, 758, 914, 1070, 1226].map((x, index) => {
              const y = [96, 118, 98, 46, 22, 46, 67, 56][index];
              return (
                <g
                  key={x}
                  className="picnic-bulb"
                  style={{ animationDelay: `${index * 0.42}s` } as CSSProperties}
                >
                  <circle cx={x} cy={y} r="18" fill="rgba(255, 199, 104, 0.12)" />
                  <circle cx={x} cy={y} r="6.5" fill="#ffe5a8" />
                  <rect x={x - 3} y={y - 12} width="6" height="6" rx="1.5" fill="#7f6a4a" />
                </g>
              );
            })}
          </svg>
          <div className="picnic-stars">
            {Array.from({ length: 20 }).map((_, index) => (
              <i
                key={index}
                style={
                  {
                    left: `${(index * 47 + 11) % 100}%`,
                    top: `${(index * 31 + 7) % 54}%`,
                    animationDelay: `${(index % 7) * 0.7}s`,
                    opacity: 0.35 + (index % 4) * 0.14,
                  } as CSSProperties
                }
              />
            ))}
          </div>
          <div className="picnic-fireflies">
            {Array.from({ length: 14 }).map((_, index) => (
              <i
                key={index}
                style={
                  {
                    left: `${(index * 37 + 9) % 92}%`,
                    top: `${20 + ((index * 29 + 3) % 68)}%`,
                    animationDelay: `${(index % 9) * 0.8}s`,
                    animationDuration: `${6 + (index % 5)}s`,
                  } as CSSProperties
                }
              />
            ))}
          </div>
        </div>

        <div className="picnic-butterflies" aria-hidden="true">
          <Image
            className="picnic-butterfly picnic-butterfly--1"
            src="/picnic/props/butterfly.png"
            alt=""
            width={54}
            height={54}
          />
          <Image
            className="picnic-butterfly picnic-butterfly--2"
            src="/picnic/props/butterfly.png"
            alt=""
            width={40}
            height={40}
          />
        </div>

        <div className="picnic-grain" aria-hidden="true" />
        <div className="picnic-vignette" aria-hidden="true" />
      </div>

      <header className="picnic-topbar">
        <button
          type="button"
          className="picnic-brand"
          onClick={() => goToScene(0)}
          aria-label="Back to the beginning of the picnic"
        >
          <span className="picnic-brand__stamp">
            <Image src="/cat.gif" alt="" width={40} height={40} unoptimized />
          </span>
          <span className="picnic-brand__text">
            <span className="picnic-brand__name">tanushree</span>
            <span className="picnic-brand__sub">a picnic portfolio</span>
          </span>
        </button>

        <div className="picnic-topbar__right">
          <span className="picnic-topbar__hint">
            {active >= 0 ? "day picnic / night picnic" : ""}
          </span>
          <ThemeToggle />
        </div>
      </header>

      <div className="picnic-chapter" aria-hidden="true">
        <span>{String(active + 1).padStart(2, "0")}</span>
        <span className="picnic-chapter__line" />
        <span>{SCENES[active].name}</span>
      </div>

      <div className={`picnic-hint ${hasScrolled ? "is-hidden" : ""}`} aria-hidden="true">
        <span>scroll to wander</span>
        <span className="picnic-hint__arrow">↓</span>
      </div>

      <div ref={travelRef} className="picnic-travel" aria-hidden="true">
        <span className="picnic-travel__tape" />
        <span className="picnic-travel__kicker">between pages</span>
        <span className="picnic-travel__title">keep wandering</span>
        <span className="picnic-travel__note">the blanket goes on</span>
      </div>

      <nav className="picnic-nav" aria-label="Picnic sections">
        <div className="picnic-nav__sheet">
          {SCENES.map((scene, index) => (
            <button
              key={scene.id}
              type="button"
              className={`picnic-nav__item ${active === index ? "is-active" : ""}`}
              onClick={() => goToScene(index)}
              aria-current={active === index ? "true" : undefined}
            >
              <span className="picnic-nav__num">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="picnic-nav__label">{scene.nav}</span>
            </button>
          ))}
        </div>
        <div className="picnic-progress" aria-hidden="true">
          <span ref={progressRef} />
        </div>
      </nav>

      <div className={`picnic-intro ${ready ? "is-done" : ""}`} aria-hidden={ready}>
        <div className="picnic-intro__card">
          <span className="picnic-intro__stamp">
            <Image src="/cat.gif" alt="" width={54} height={54} unoptimized />
          </span>
          <p className="pw-kicker">one second</p>
          <p className="picnic-intro__title">Spreading the blanket…</p>
          <span className="picnic-intro__line" />
        </div>
      </div>

      <ProjectLetter index={openProject} onClose={closeProject} />
    </div>
  );
}
