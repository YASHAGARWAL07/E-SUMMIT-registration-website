"use client";

import { motion, type Variants, useReducedMotion } from "framer-motion";
import { FastForward, RotateCcw } from "lucide-react";
import {
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Owl3D from "./Owl3D";

type CinematicGateProps = {
  children: ReactNode;
};

type IntroPhase =
  | "void"
  | "awaken"
  | "approach"
  | "orbit"
  | "delivery"
  | "focus"
  | "seal"
  | "unfold"
  | "portal"
  | "reveal";

type Cue = readonly [time: number, phase: IntroPhase];

const FULL_CUES: readonly Cue[] = [
  [0, "void"],
  [600, "awaken"],
  [2_000, "approach"],
  [4_800, "orbit"],
  [6_600, "delivery"],
  [8_200, "focus"],
  [10_200, "seal"],
  [11_400, "unfold"],
  [13_600, "portal"],
  [15_400, "reveal"],
] as const;

const REDUCED_CUES: readonly Cue[] = [
  [0, "void"],
  [300, "focus"],
  [900, "unfold"],
  [1_300, "reveal"],
] as const;

const FULL_DURATION = 16_800;
const REDUCED_DURATION = 1_800;

const PHASE_ORDER: readonly IntroPhase[] = [
  "void",
  "awaken",
  "approach",
  "orbit",
  "delivery",
  "focus",
  "seal",
  "unfold",
  "portal",
  "reveal",
];

const particleSeeds = Array.from({ length: 28 }, (_, index) => ({
  left: `${(index * 37 + 11) % 97}%`,
  top: `${(index * 53 + 7) % 89}%`,
  size: `${1 + (index % 3)}px`,
  delay: `${-(index % 9) * 0.73}s`,
  duration: `${4.8 + (index % 7) * 0.63}s`,
}));

const phaseIndex = (phase: IntroPhase) => PHASE_ORDER.indexOf(phase);

function useMobileQuery() {
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 680px)");
    const update = () => setMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return mobile;
}

function getOwlVariants(mobile: boolean): Variants {
  const hidden = {
    opacity: 0,
    x: mobile ? "100vw" : "92vw",
    y: "-18vh",
    scale: 0.16,
    rotate: -9,
  };

  return {
    void: hidden,
    awaken: hidden,
    approach: {
      opacity: 1,
      x: mobile ? "38vw" : "58vw",
      y: mobile ? "16vh" : "14vh",
      scale: mobile ? 0.68 : 0.82,
      rotate: -2,
      transition: { duration: 2.75, ease: [0.16, 1, 0.3, 1] },
    },
    orbit: mobile
      ? {
          opacity: 1,
          x: ["38vw", "7vw", "29vw"],
          y: ["16vh", "25vh", "31vh"],
          scale: [0.68, 0.9, 0.78],
          rotate: [-2, -12, 4],
          transition: { duration: 1.75, ease: "easeInOut" },
        }
      : {
          opacity: 1,
          x: ["58vw", "18vw", "4vw", "31vw", "62vw", "42vw"],
          y: ["14vh", "6vh", "31vh", "39vh", "23vh", "27vh"],
          scale: [0.82, 1.06, 0.88, 0.72, 0.82, 0.78],
          rotate: [-2, -9, -17, 4, 11, 2],
          transition: { duration: 1.75, ease: "easeInOut" },
        },
    delivery: {
      opacity: 1,
      x: mobile ? "46vw" : "67vw",
      y: mobile ? "25vh" : "24vh",
      scale: mobile ? 0.58 : 0.67,
      rotate: 5,
      transition: { duration: 1.55, ease: [0.22, 1, 0.36, 1] },
    },
    focus: {
      opacity: 0.94,
      x: mobile ? "49vw" : "69vw",
      y: mobile ? "21vh" : "20vh",
      scale: mobile ? 0.5 : 0.58,
      rotate: 0,
      transition: { duration: 1, ease: "easeOut" },
    },
    seal: {
      opacity: 0.92,
      x: mobile ? "49vw" : "69vw",
      y: mobile ? "21vh" : "20vh",
      scale: mobile ? 0.5 : 0.58,
      rotate: 0,
    },
    unfold: {
      opacity: 0.56,
      x: mobile ? "52vw" : "73vw",
      y: mobile ? "18vh" : "17vh",
      scale: mobile ? 0.43 : 0.5,
      rotate: 1,
      transition: { duration: 1.2, ease: "easeOut" },
    },
    portal: {
      opacity: 0.16,
      x: mobile ? "58vw" : "78vw",
      y: mobile ? "12vh" : "13vh",
      scale: 0.36,
      rotate: 8,
      transition: { duration: 1.5, ease: "easeInOut" },
    },
    reveal: { opacity: 0, transition: { duration: 0.45 } },
  };
}

const tableVariants: Variants = {
  void: { opacity: 0, y: "40vh" },
  awaken: { opacity: 0, y: "40vh" },
  approach: { opacity: 0, y: "40vh" },
  orbit: { opacity: 0, y: "40vh" },
  delivery: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.4, ease: [0.22, 1, 0.36, 1] },
  },
  focus: { opacity: 1, y: 0 },
  seal: { opacity: 1, y: 0 },
  unfold: { opacity: 1, y: 0 },
  portal: { opacity: 0.72, y: 12, transition: { duration: 1.4 } },
  reveal: { opacity: 0, y: 20, transition: { duration: 0.7 } },
};

const letterVariants: Variants = {
  void: { opacity: 0, y: -180, rotate: -14, scale: 0.68 },
  awaken: { opacity: 0, y: -180, rotate: -14, scale: 0.68 },
  approach: { opacity: 0, y: -180, rotate: -14, scale: 0.68 },
  orbit: { opacity: 0, y: -180, rotate: -14, scale: 0.68 },
  delivery: {
    opacity: 1,
    y: [-170, 12, -5, 0],
    rotate: [-12, 5, -2, 0],
    scale: [0.72, 0.96, 1.02, 1],
    transition: { duration: 1.5, times: [0, 0.68, 0.84, 1], ease: "easeOut" },
  },
  focus: {
    opacity: 1,
    y: 0,
    rotate: 0,
    scale: 1.08,
    transition: { duration: 1.4, ease: [0.22, 1, 0.36, 1] },
  },
  seal: { opacity: 1, y: 0, rotate: 0, scale: 1.1 },
  unfold: { opacity: 1, y: -14, rotate: 0, scale: 1.03 },
  portal: { opacity: 1, y: -18, rotate: 0, scale: 1.02 },
  reveal: { opacity: 0, y: -22, rotate: 0, scale: 1.05 },
};

function IntroOwl({ phase, mobile }: { phase: IntroPhase; mobile: boolean }) {
  const variants = useMemo(() => getOwlVariants(mobile), [mobile]);
  const carrying = phaseIndex(phase) < phaseIndex("delivery");

  return (
    <motion.div
      className="cin-owl-shell"
      variants={variants}
      initial="void"
      animate={phase}
      aria-hidden="true"
    >
      <Owl3D className="cin-owl-3d" eager />
      <span className={`cin-carried-mail ${carrying ? "is-visible" : ""}`}><i>E</i></span>
    </motion.div>
  );
}

function IntroLetter({ phase }: { phase: IntroPhase }) {
  const opened = phaseIndex(phase) >= phaseIndex("unfold");

  return (
    <motion.div
      className="cin-letter-stage"
      style={{ x: "-50%" }}
      variants={letterVariants}
      initial="void"
      animate={phase}
      aria-hidden="true"
    >
      <motion.div
        className="cin-envelope"
        animate={{
          opacity: opened ? 0 : 1,
          rotateX: phase === "seal" ? -8 : 0,
          scale: phase === "seal" ? [1, 1.018, 1] : 1,
        }}
        transition={phase === "seal" ? { duration: 0.8, repeat: 1 } : { duration: 0.45 }}
      >
        <div className="cin-envelope-flap" />
        <div className="cin-address">FOR THE CURIOUS BUILDER</div>
        <div className="cin-wax-seal"><span>E</span></div>
        <i className="cin-ribbon ribbon-left" />
        <i className="cin-ribbon ribbon-right" />
      </motion.div>

      <motion.article
        className="cin-open-letter"
        style={{ x: "-50%" }}
        initial={{ opacity: 0, scaleY: 0.04, rotate: -2 }}
        animate={opened
          ? { opacity: 1, scaleY: 1, rotate: 0 }
          : { opacity: 0, scaleY: 0.04, rotate: -2 }}
        transition={{ duration: 1.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <i className="cin-letter-roll roll-top" />
        <i className="cin-letter-roll roll-bottom" />
        <div className="cin-letter-crest">E</div>
        <span>ENAC · ENGINEERS NETWORK AT CURAJ</span>
        <h2>YOU ARE<br /><em>INVITED.</em></h2>
        <p>13–15 September 2026 · Central University of Rajasthan</p>
      </motion.article>
    </motion.div>
  );
}

function announcementFor(phase: IntroPhase) {
  if (phase === "approach") return "An invitation is approaching.";
  if (phase === "unfold") return "The invitation is opening.";
  if (phase === "portal") return "Entering the academy.";
  return "";
}

export default function CinematicGate({ children }: CinematicGateProps) {
  const prefersReducedMotion = useReducedMotion();
  const reducedMotion = prefersReducedMotion === true;
  const mobile = useMobileQuery();
  const [phase, setPhase] = useState<IntroPhase>("void");
  const [active, setActive] = useState(true);
  const [skipping, setSkipping] = useState(false);
  const [runId, setRunId] = useState(0);
  const timers = useRef<number[]>([]);
  const skipButton = useRef<HTMLButtonElement>(null);

  const clearTimeline = useCallback(() => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
  }, []);

  const focusPage = useCallback(() => {
    window.requestAnimationFrame(() => {
      const heading = document.querySelector<HTMLElement>("main h1, h1");
      if (!heading) return;
      if (!heading.hasAttribute("tabindex")) heading.setAttribute("tabindex", "-1");
      heading.focus({ preventScroll: true });
    });
  }, []);

  const finish = useCallback(() => {
    clearTimeline();
    setActive(false);
    setSkipping(false);
    focusPage();
  }, [clearTimeline, focusPage]);

  const startTimeline = useCallback(() => {
    clearTimeline();
    setSkipping(false);
    setPhase("void");
    setActive(true);

    const cues = reducedMotion ? REDUCED_CUES : FULL_CUES;
    const duration = reducedMotion ? REDUCED_DURATION : FULL_DURATION;

    cues.slice(1).forEach(([time, nextPhase]) => {
      timers.current.push(window.setTimeout(() => setPhase(nextPhase), time));
    });
    timers.current.push(window.setTimeout(finish, duration));
  }, [clearTimeline, finish, reducedMotion]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(startTimeline);
    return () => {
      window.cancelAnimationFrame(frame);
      clearTimeline();
    };
  }, [runId, startTimeline, clearTimeline]);

  useEffect(() => {
    if (!active) return;
    const bodyOverflow = document.body.style.overflow;
    const htmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    window.requestAnimationFrame(() => skipButton.current?.focus({ preventScroll: true }));

    return () => {
      document.body.style.overflow = bodyOverflow;
      document.documentElement.style.overflow = htmlOverflow;
    };
  }, [active, runId]);

  const skip = useCallback(() => {
    if (!active || skipping) return;
    clearTimeline();
    setSkipping(true);
    setPhase("reveal");
    timers.current.push(window.setTimeout(finish, 450));
  }, [active, clearTimeline, finish, skipping]);

  useEffect(() => {
    if (!active) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        skip();
      }
      if (event.key === "Tab") {
        event.preventDefault();
        skipButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active, skip]);

  const replay = () => {
    setRunId((value) => value + 1);
  };

  const particleCount = mobile ? 14 : particleSeeds.length;
  const isAwake = phaseIndex(phase) >= phaseIndex("awaken");
  const portalVisible = phaseIndex(phase) >= phaseIndex("portal");
  const revealDuration = skipping ? 0.45 : reducedMotion ? 0.5 : 1.4;

  return (
    <>
      <div
        className={`cin-site-shell ${active ? "is-locked" : "is-ready"}`}
        aria-hidden={active || undefined}
        inert={active || undefined}
      >
        {children}
      </div>

      {active && (
        <motion.div
          key={runId}
          className={`cinematic-intro phase-${phase}`}
          role="dialog"
          aria-modal="true"
          aria-label="ENAC magical invitation"
          initial={{ opacity: 1 }}
          animate={{ opacity: phase === "reveal" ? 0 : 1 }}
          transition={{ duration: revealDuration, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="cin-key-art"
            initial={{ opacity: 0, scale: 1.14 }}
            animate={{
              opacity: isAwake ? 0.58 : 0,
              scale: phase === "orbit" ? 1.09 : phaseIndex(phase) >= phaseIndex("focus") ? 1.025 : 1.07,
            }}
            transition={{ duration: phase === "awaken" ? 1.35 : 1.8, ease: "easeOut" }}
            aria-hidden="true"
          />
          <motion.div
            className="cin-darkness"
            animate={{ opacity: isAwake ? (portalVisible ? 0.44 : 0.68) : 1 }}
            transition={{ duration: 1.25 }}
            aria-hidden="true"
          />
          <div className="cin-vignette" aria-hidden="true" />

          <div className="cin-particles" aria-hidden="true">
            {particleSeeds.slice(0, particleCount).map((particle, index) => (
              <i
                key={index}
                style={{
                  left: particle.left,
                  top: particle.top,
                  width: particle.size,
                  height: particle.size,
                  animationDelay: particle.delay,
                  animationDuration: particle.duration,
                }}
              />
            ))}
          </div>
          <div className="cin-fog fog-a" aria-hidden="true" />
          <div className="cin-fog fog-b" aria-hidden="true" />
          <div className="cin-branch" aria-hidden="true" />

          {!reducedMotion && <IntroOwl phase={phase} mobile={mobile} />}

          <motion.div
            className="cin-table"
            style={{ rotateX: 59, transformPerspective: 900 }}
            variants={tableVariants}
            initial="void"
            animate={reducedMotion && phase === "focus" ? "focus" : phase}
            aria-hidden="true"
          >
            <div className="cin-candle"><i /><span /></div>
          </motion.div>

          <IntroLetter phase={phase} />

          <motion.div
            className="cin-quill"
            initial={{ opacity: 0, x: "24vw", y: "5vh", rotate: -26, scale: 0.7 }}
            animate={portalVisible
              ? { opacity: [0, 1, 1, 0.3], x: ["24vw", "6vw", "-7vw"], y: ["5vh", "-5vh", "2vh"], rotate: [-26, -7, 15], scale: [0.7, 1, 0.86] }
              : { opacity: 0, x: "24vw", y: "5vh", rotate: -26, scale: 0.7 }}
            transition={{ duration: 1.75, times: [0, 0.2, 0.74, 1], ease: "easeInOut" }}
            aria-hidden="true"
          ><i /></motion.div>

          <motion.div
            className="cin-portal"
            style={{ x: "-50%", y: "-50%" }}
            initial={{ opacity: 0, scale: 0.12, rotate: -20 }}
            animate={portalVisible
              ? { opacity: phase === "reveal" ? 0 : [0, 0.88, 1], scale: phase === "reveal" ? 3.4 : [0.12, 0.82, 1.18], rotate: 20 }
              : { opacity: 0, scale: 0.12, rotate: -20 }}
            transition={{ duration: phase === "reveal" ? revealDuration : 1.7, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
          ><i /><i /><i /></motion.div>

          <motion.div
            className="cin-gold-bloom"
            style={{ x: "-50%", y: "-50%" }}
            initial={{ opacity: 0, scale: 0.2 }}
            animate={phase === "reveal" ? { opacity: [0, 0.95, 0], scale: [0.2, 2.4, 4] } : { opacity: 0, scale: 0.2 }}
            transition={{ duration: revealDuration, ease: "easeInOut" }}
            aria-hidden="true"
          />

          <div className="cin-controls">
            <span>{reducedMotion ? "QUIET PASSAGE" : "THE INVITATION IS ARRIVING"}</span>
            <button ref={skipButton} type="button" onClick={skip}>
              <span>SKIP INVITATION</span><FastForward aria-hidden="true" />
            </button>
          </div>

          <p className="cin-live sr-only" aria-live="polite">{announcementFor(phase)}</p>
        </motion.div>
      )}

      {!active && (
        <button className="cin-replay" type="button" onClick={replay}>
          <RotateCcw aria-hidden="true" /><span>Replay invitation</span>
        </button>
      )}

      <style>{cinematicStyles}</style>
    </>
  );
}

const cinematicStyles = `
  .cin-site-shell.is-locked { pointer-events: none; user-select: none; }

  .cinematic-intro {
    position: fixed;
    inset: 0;
    z-index: 2000;
    min-height: 100svh;
    overflow: hidden;
    isolation: isolate;
    contain: paint;
    background: #000;
    color: #e5bd6a;
    font-family: "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif;
  }

  .cin-key-art {
    position: absolute;
    inset: -4%;
    background: url('/wizard-academy.png') center / cover no-repeat;
    filter: saturate(.74) brightness(.57);
    will-change: transform, opacity;
  }

  .cin-darkness,
  .cin-vignette {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }

  .cin-darkness { z-index: 1; background: #000; }
  .cin-vignette {
    z-index: 8;
    background: radial-gradient(circle at 50% 43%, transparent 12%, rgba(0,0,0,.26) 65%, rgba(0,0,0,.86) 110%);
  }

  .cin-particles { position: absolute; inset: 0; z-index: 3; pointer-events: none; }
  .cin-particles i {
    position: absolute;
    display: block;
    border-radius: 50%;
    background: #f0d38e;
    box-shadow: 0 0 8px #c9933a, 0 0 18px rgba(201,147,58,.55);
    opacity: 0;
    animation: cin-particle-rise 6s ease-in-out infinite;
  }

  .phase-awaken .cin-particles i,
  .phase-approach .cin-particles i,
  .phase-orbit .cin-particles i,
  .phase-delivery .cin-particles i,
  .phase-focus .cin-particles i,
  .phase-seal .cin-particles i,
  .phase-unfold .cin-particles i,
  .phase-portal .cin-particles i { opacity: .6; }

  @keyframes cin-particle-rise {
    0%, 100% { transform: translate3d(0,18px,0) scale(.5); opacity: .06; }
    48% { transform: translate3d(13px,-29px,0) scale(1.45); opacity: .9; }
    72% { transform: translate3d(-8px,-51px,0) scale(.82); opacity: .25; }
  }

  .cin-fog {
    position: absolute;
    z-index: 4;
    width: 74vw;
    height: 18vw;
    border-radius: 50%;
    background: rgba(128,148,156,.14);
    filter: blur(46px);
    opacity: 0;
    animation: cin-fog-drift 11s ease-in-out infinite alternate;
  }
  .phase-awaken .cin-fog,
  .phase-approach .cin-fog,
  .phase-orbit .cin-fog,
  .phase-delivery .cin-fog,
  .phase-focus .cin-fog,
  .phase-seal .cin-fog,
  .phase-unfold .cin-fog,
  .phase-portal .cin-fog { opacity: .75; }
  .cin-fog.fog-a { left: -31vw; bottom: 16vh; }
  .cin-fog.fog-b { right: -34vw; top: 12vh; animation-delay: -5.4s; }
  @keyframes cin-fog-drift { to { transform: translate3d(20vw,-2vh,0) scale(1.15); opacity: .36; } }

  .cin-branch {
    position: absolute;
    z-index: 7;
    right: -2vw;
    top: 35vh;
    width: min(33vw, 500px);
    height: 27px;
    border-radius: 90% 10% 80% 20%;
    background: linear-gradient(#26170f, #090706);
    box-shadow: 0 14px 24px rgba(0,0,0,.45);
    transform: rotate(-8deg) translateX(110%);
    transition: transform 1.1s cubic-bezier(.22,1,.36,1);
  }
  .phase-delivery .cin-branch,
  .phase-focus .cin-branch,
  .phase-seal .cin-branch,
  .phase-unfold .cin-branch,
  .phase-portal .cin-branch { transform: rotate(-8deg) translateX(0); }

  .cin-owl-shell {
    position: absolute;
    z-index: 17;
    left: 0;
    top: 0;
    width: 240px;
    height: 190px;
    pointer-events: none;
    will-change: transform, opacity;
  }
  .cin-owl-3d { width: 240px; height: 190px; filter: drop-shadow(0 18px 16px rgba(0,0,0,.58)); }
  .cin-carried-mail {
    position: absolute;
    z-index: 8;
    left: 98px;
    top: 132px;
    width: 51px;
    height: 34px;
    display: grid;
    place-items: center;
    border: 1px solid #70451f;
    background: linear-gradient(145deg,#e4ce9c,#b88950);
    color: #6a1720;
    opacity: 0;
    transform: rotate(-3deg);
    transition: opacity .2s ease;
  }
  .cin-carried-mail.is-visible { opacity: 1; }
  .cin-carried-mail i { width: 17px; height: 17px; display: grid; place-items: center; border-radius: 50%; background: #6c1720; color: #e5bd6a; font-family: Copperplate, Georgia, serif; font-size: 9px; font-style: normal; }

  .cin-table {
    position: absolute;
    z-index: 10;
    left: -3%;
    right: -3%;
    bottom: -7%;
    height: clamp(230px, 34svh, 390px);
    background:
      linear-gradient(90deg, rgba(0,0,0,.32), transparent 35%, rgba(229,189,106,.07)),
      repeating-linear-gradient(88deg, #201209 0 80px, #321d10 82px 85px);
    box-shadow: 0 -28px 88px rgba(0,0,0,.88), inset 0 5px rgba(139,91,42,.2);
    transform-origin: bottom;
    will-change: transform, opacity;
  }
  .cin-table::after { content: ''; position: absolute; inset: 4% 6%; border: 1px solid rgba(201,147,58,.13); }
  .cin-candle { position: absolute; right: 13%; top: 22%; width: 30px; height: 115px; border-radius: 5px; background: linear-gradient(90deg,#a9874d,#ecd58e,#9f783b); box-shadow: 0 0 24px rgba(229,189,106,.28); }
  .cin-candle i { position: absolute; left: 7px; top: -34px; width: 17px; height: 37px; border-radius: 55% 45% 54% 46%; background: #f1b83f; box-shadow: 0 0 22px #e59e2f, 0 0 55px rgba(229,158,47,.62); animation: cin-flame .28s ease-in-out infinite alternate; }
  .cin-candle span { position: absolute; left: 12px; top: -2px; width: 5px; height: 10px; background: #29150b; }
  @keyframes cin-flame { to { transform: rotate(4deg) scaleY(.88); opacity: .88; } }

  .cin-letter-stage {
    position: absolute;
    z-index: 21;
    left: 50%;
    bottom: clamp(70px, 12svh, 135px);
    width: min(510px, 72vw);
    aspect-ratio: 1.48;
    transform-origin: center bottom;
    perspective: 900px;
    will-change: transform, opacity;
  }
  .cin-envelope { position: absolute; inset: 0; border: 1px solid #71502d; background: linear-gradient(145deg,#dfc690,#ad7f48); color: #39220f; box-shadow: 0 28px 55px rgba(0,0,0,.52), inset 0 0 44px rgba(73,41,17,.13); transform-style: preserve-3d; }
  .cin-envelope::after { content: ''; position: absolute; inset: 9px; border: 1px solid rgba(72,43,18,.25); }
  .cin-envelope-flap { position: absolute; inset: 0; background: linear-gradient(145deg,#ead7a8,#b68750); clip-path: polygon(0 0,100% 0,50% 67%); filter: drop-shadow(0 7px 6px rgba(70,39,16,.2)); transform-origin: top; }
  .phase-seal .cin-envelope-flap { animation: cin-flap-loosen 1.1s ease forwards; }
  @keyframes cin-flap-loosen { to { transform: rotateX(17deg); filter: brightness(1.08); } }
  .cin-address { position: absolute; z-index: 4; left: 50%; top: 18%; font-family: Papyrus, "Bradley Hand", fantasy; font-size: clamp(13px,2.1vw,19px); white-space: nowrap; transform: translateX(-50%); }
  .cin-wax-seal { position: absolute; z-index: 5; left: 50%; top: 54%; width: 74px; height: 74px; display: grid; place-items: center; border-radius: 50%; background: radial-gradient(circle at 34% 29%,#a43d46,#681720 59%,#34080d); box-shadow: 0 8px 13px rgba(0,0,0,.35), inset 0 0 0 7px rgba(42,7,11,.25); transform: translate(-50%,-50%); }
  .cin-wax-seal::after { content: ''; position: absolute; inset: 10px; border: 1px solid rgba(229,189,106,.45); border-radius: 50%; }
  .cin-wax-seal span { color: #e5bd6a; font-family: Copperplate, Georgia, serif; font-size: 29px; }
  .phase-seal .cin-wax-seal { animation: cin-seal-glow .62s ease-in-out infinite alternate; }
  @keyframes cin-seal-glow { to { box-shadow: 0 0 27px #e5bd6a, 0 0 63px rgba(229,189,106,.68), inset 0 0 0 7px rgba(42,7,11,.25); transform: translate(-50%,-50%) scale(1.05); } }
  .cin-ribbon { position: absolute; z-index: 4; top: 54%; width: 37%; height: 8px; background: #5e1520; box-shadow: 0 3px 7px rgba(0,0,0,.25); }
  .cin-ribbon.ribbon-left { left: 14%; }
  .cin-ribbon.ribbon-right { right: 14%; }
  .phase-seal .cin-ribbon.ribbon-left { transform: translateX(-28%) rotate(-7deg); transition: transform .8s ease .22s; }
  .phase-seal .cin-ribbon.ribbon-right { transform: translateX(28%) rotate(7deg); transition: transform .8s ease .22s; }

  .cin-open-letter {
    position: absolute;
    left: 50%;
    bottom: -14%;
    width: min(590px, 82vw);
    min-height: clamp(330px, 48svh, 510px);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 58px 42px;
    border: 1px solid #79532c;
    background: radial-gradient(circle at 50% 20%,rgba(255,244,198,.5),transparent 35%), repeating-linear-gradient(4deg,rgba(73,41,15,.04) 0 1px,transparent 2px 7px), linear-gradient(90deg,#a97944,#ead5a3 8%,#ead7aa 50%,#d0ae73 92%,#986838);
    color: #321f0f;
    text-align: center;
    box-shadow: 0 35px 75px rgba(0,0,0,.58);
    transform-origin: center;
  }
  .cin-open-letter::before { content: ''; position: absolute; inset: 19px; border: 1px solid rgba(81,45,17,.3); }
  .cin-letter-roll { position: absolute; left: -9px; right: -9px; height: 28px; border-radius: 18px; background: linear-gradient(#ead59f,#9d6b37 58%,#d9ba7e); box-shadow: 0 7px 11px rgba(44,24,9,.33); }
  .cin-letter-roll.roll-top { top: -8px; }
  .cin-letter-roll.roll-bottom { bottom: -8px; transform: rotate(180deg); }
  .cin-letter-crest { position: relative; z-index: 2; width: 48px; height: 59px; display: grid; place-items: center; border: 2px solid #70431f; background: rgba(94,21,32,.13); color: #5e1520; font-family: Copperplate, Georgia, serif; font-size: 26px; clip-path: polygon(50% 0,95% 17%,88% 75%,50% 100%,12% 75%,5% 17%); }
  .cin-open-letter > span { position: relative; z-index: 2; margin-top: 12px; color: #745026; font: 700 7px/1.2 "Arial Narrow", sans-serif; letter-spacing: .17em; }
  .cin-open-letter h2 { position: relative; z-index: 2; margin: 11px 0 18px; font-family: Copperplate, Georgia, serif; font-size: clamp(40px,5.6vw,68px); font-weight: 500; line-height: .8; }
  .cin-open-letter h2 em { color: #5e1520; font-family: Papyrus, "Bradley Hand", fantasy; font-weight: 400; }
  .cin-open-letter p { position: relative; z-index: 2; margin: 0; font-size: clamp(11px,1.3vw,14px); }

  .cin-quill { position: absolute; z-index: 28; left: 50%; top: 38%; width: 128px; height: 19px; border-radius: 100% 0 100% 0; background: linear-gradient(180deg,#f0dbad,#a48250); transform-origin: right center; filter: drop-shadow(0 0 12px rgba(229,189,106,.75)); }
  .cin-quill::before { content: ''; position: absolute; left: 2px; top: -10px; width: 91px; height: 17px; border-radius: 100% 0; border-top: 1px solid rgba(68,43,20,.5); transform: rotate(-8deg); }
  .cin-quill::after { content: ''; position: absolute; right: -28px; top: 8px; width: 38px; height: 2px; background: #e5bd6a; box-shadow: 0 0 12px #e5bd6a; }
  .cin-quill i { position: absolute; right: -28px; top: 6px; width: 7px; height: 7px; border-radius: 50%; background: #f0d38e; box-shadow: 0 0 19px #e5bd6a; }

  .cin-portal { position: absolute; z-index: 25; left: 50%; top: 47%; width: min(54vw,680px); aspect-ratio: 1; border: 2px solid #e5bd6a; border-radius: 50%; box-shadow: 0 0 25px #c9933a, 0 0 90px rgba(229,189,106,.48), inset 0 0 70px rgba(229,189,106,.16); pointer-events: none; }
  .cin-portal::before, .cin-portal::after, .cin-portal i { content: ''; position: absolute; border: 1px solid rgba(229,189,106,.72); border-radius: 50%; }
  .cin-portal::before { inset: 7%; border-style: dashed; animation: cin-spin 8s linear infinite; }
  .cin-portal::after { inset: 19% -4%; transform: rotate(31deg); }
  .cin-portal i:nth-child(1) { inset: -4% 19%; transform: rotate(-31deg); }
  .cin-portal i:nth-child(2) { inset: 29%; border-color: rgba(229,189,106,.46); }
  .cin-portal i:nth-child(3) { width: 9px; height: 9px; right: 3%; top: 49%; border: 0; background: #f0d38e; box-shadow: 0 0 22px #e5bd6a; }
  @keyframes cin-spin { to { transform: rotate(360deg); } }
  .cin-gold-bloom { position: absolute; z-index: 40; left: 50%; top: 49%; width: 58vmax; aspect-ratio: 1; border-radius: 50%; background: radial-gradient(circle,#fff8d9 0,#e5bd6a 21%,rgba(201,147,58,.72) 42%,transparent 70%); pointer-events: none; }

  .cin-controls { position: absolute; z-index: 70; top: max(21px, env(safe-area-inset-top)); left: max(21px, env(safe-area-inset-left)); right: max(21px, env(safe-area-inset-right)); display: flex; align-items: center; justify-content: space-between; gap: 20px; }
  .cin-controls > span { color: rgba(229,189,106,.62); font: 700 7px/1.2 "Arial Narrow", sans-serif; letter-spacing: .18em; }
  .cin-controls button, .cin-replay { display: flex; align-items: center; gap: 10px; border: 1px solid rgba(201,147,58,.6); background: rgba(5,13,20,.74); color: #e5bd6a; font: 700 8px/1 "Arial Narrow", sans-serif; letter-spacing: .12em; cursor: pointer; backdrop-filter: blur(12px); }
  .cin-controls button { min-height: 44px; padding: 0 15px; }
  .cin-controls button:hover { background: #49141b; }
  .cin-controls svg, .cin-replay svg { width: 15px; }
  .cin-controls button:focus-visible, .cin-replay:focus-visible { outline: 2px solid #f0d38e; outline-offset: 4px; }

  .cin-replay { position: fixed; z-index: 135; right: max(18px, env(safe-area-inset-right)); bottom: max(18px, env(safe-area-inset-bottom)); min-height: 42px; padding: 0 14px; border-color: rgba(201,147,58,.36); background: rgba(5,13,20,.76); text-transform: uppercase; }
  .cin-replay:hover { border-color: #c9933a; background: #381119; }

  @media (max-width: 680px) {
    .cin-key-art { background-position: 10% center; filter: saturate(.72) brightness(.52); }
    .cin-fog { width: 94vw; height: 28vw; filter: blur(25px); }
    .cin-branch { top: 29vh; width: 47vw; }
    .cin-owl-shell { width: 175px; height: 140px; transform-origin: center; }
    .cin-owl-3d { width: 175px; height: 140px; }
    .cin-carried-mail { left: 70px; top: 96px; transform: rotate(-3deg) scale(.82); }
    .cin-table { height: 39svh; bottom: -9%; }
    .cin-candle { right: 8%; transform: scale(.78); transform-origin: bottom; }
    .cin-letter-stage { width: 86vw; bottom: 11svh; }
    .cin-open-letter { width: 88vw; min-height: min(55svh,460px); padding: 52px 25px; }
    .cin-address { font-size: 13px; }
    .cin-wax-seal { width: 62px; height: 62px; }
    .cin-portal { width: 88vw; }
    .cin-controls > span { display: none; }
    .cin-controls { justify-content: flex-end; }
    .cin-controls button { min-height: 42px; padding: 0 12px; }
    .cin-replay span { display: none; }
    .cin-replay { width: 43px; padding: 0; justify-content: center; border-radius: 50%; }
  }

  @media (max-height: 520px) and (orientation: landscape) {
    .cin-table { height: 47svh; }
    .cin-letter-stage { width: min(370px,58vw); bottom: 5svh; transform-origin: center bottom; }
    .cin-open-letter { min-height: 70svh; padding: 37px 28px; }
    .cin-open-letter h2 { font-size: 37px; margin: 6px 0 10px; }
    .cin-letter-crest { width: 35px; height: 43px; font-size: 19px; }
    .cin-candle { display: none; }
  }

  @media (prefers-reduced-motion: reduce) {
    .cin-particles, .cin-fog, .cin-branch, .cin-candle, .cin-quill { display: none !important; }
    .cin-portal::before { animation: none !important; }
    .cin-open-letter, .cin-envelope, .cin-key-art { transition: none !important; }
  }
`;
