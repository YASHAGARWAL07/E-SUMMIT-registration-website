"use client";

import Link from "./AppLink";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Clock3,
  Feather,
  Globe2,
  Mail,
  MapPin,
  Menu,
  ScrollText,
  Sparkles,
  Users2,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { eventZones, festMeta, introduction, schedules } from "./enac-content";
import Owl3D from "./Owl3D";

const navItems = [
  ["About", "about"],
  ["Four Zones", "zones"],
  ["Three Days", "three-days"],
  ["Registration", "contact"],
] as const;

const zoneRoutes = [
  "/zones/main-stage",
  "/zones/hackathon",
  "/zones/startup-ideation",
  "/zones/fun-engagement",
] as const;

const dayHighlights = [
  ["Opening Ceremony", "Pitch-e-thon Round 1", "Hackathon Begins", "Mentor Review 1"],
  ["Guest Session 2", "Founder Meet", "Business Quiz", "Hackathon Ends"],
  ["Final Hackathon Presentations", "Shark Tank / Incubation Pitch Round", "Panel Discussion", "Closing Ceremony & Prize Distribution"],
] as const;

const sparks = Array.from({ length: 44 }, (_, index) => ({
  left: `${(index * 43 + 7) % 99}%`,
  top: `${(index * 61 + 3) % 96}%`,
  delay: `${(index % 12) * -1.3}s`,
  duration: `${5 + (index % 8) * 1.25}s`,
  size: `${1 + (index % 3)}px`,
}));

const reveal = {
  initial: { opacity: 0, y: 34, filter: "blur(7px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, margin: "-70px" },
  transition: { duration: 0.82, ease: [0.22, 1, 0.36, 1] as const },
};

function CountUp({ target, suffix = "" }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const visible = useInView(ref, { once: true, margin: "-90px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!visible) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / 1250, 1);
      setValue(Math.round(target * (1 - Math.pow(1 - progress, 4))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, visible]);

  return <span ref={ref}>{value}{suffix}</span>;
}

function OrnamentHeading({ eyebrow, children }: { eyebrow: string; children: React.ReactNode }) {
  return <motion.div className="ornament-heading" {...reveal}><span><i />{eyebrow}<i /></span><h2>{children}</h2></motion.div>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [owlPhase, setOwlPhase] = useState<"idle" | "flying" | "sealed" | "open">("idle");
  const deliveryTimer = useRef<number | null>(null);

  useEffect(() => {
    const onPointer = (event: PointerEvent) => {
      document.documentElement.style.setProperty("--mx", `${event.clientX / window.innerWidth - 0.5}`);
      document.documentElement.style.setProperty("--my", `${event.clientY / window.innerHeight - 0.5}`);
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      if (deliveryTimer.current) window.clearTimeout(deliveryTimer.current);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const summonOwl = () => {
    if (owlPhase !== "idle") return;
    setOwlPhase("flying");
    deliveryTimer.current = window.setTimeout(() => setOwlPhase("sealed"), 3250);
  };

  const closeOwlPost = () => setOwlPhase("idle");

  return (
    <main className="wizard-page home-overview">
      <div className="enchanted-atmosphere" aria-hidden="true">
        <div className="night-vignette" />
        <div className="star-field">{sparks.map((spark, index) => <i key={index} style={{ left: spark.left, top: spark.top, animationDelay: spark.delay, animationDuration: spark.duration, width: spark.size, height: spark.size }} />)}</div>
        <span className="mist mist-a" /><span className="mist mist-b" />
        <div className="floating-parchments"><i /><i /><i /><i /><i /></div>
      </div>

      <header className="wizard-nav">
        <button className="academy-mark" onClick={() => scrollTo("home")} aria-label="Return to the castle"><span>E</span><i /><b>ENAC</b></button>
        <nav aria-label="Festival navigation">{navItems.map(([label, id]) => <button key={id} onClick={() => scrollTo(id)}>{label}</button>)}</nav>
        <button className="owl-post-nav" onClick={summonOwl}><Mail /><span>Owl Post</span><i /></button>
        <button className="wizard-menu-button" onClick={() => setMenuOpen(true)} aria-label="Open the enchanted map"><Menu /></button>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div className="wizard-mobile-menu" initial={{ opacity: 0, clipPath: "circle(0% at 92% 5%)" }} animate={{ opacity: 1, clipPath: "circle(145% at 92% 5%)" }} exit={{ opacity: 0, clipPath: "circle(0% at 92% 5%)" }} transition={{ duration: .65, ease: [0.22, 1, .36, 1] }}>
            <div className="map-texture" />
            <div className="wizard-mobile-head"><span>THE ENCHANTED MAP</span><button onClick={() => setMenuOpen(false)} aria-label="Close the enchanted map"><X /></button></div>
            <div className="wizard-mobile-links">{navItems.map(([label, id], index) => <motion.button key={id} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .12 + index * .05 }} onClick={() => scrollTo(id)}><span>0{index + 1}</span>{label}<Feather /></motion.button>)}</div>
            <button className="mobile-owl-post" onClick={() => { setMenuOpen(false); window.setTimeout(summonOwl, 350); }}><Mail /> SUMMON OWL POST <ArrowUpRight /></button>
          </motion.div>
        )}
      </AnimatePresence>

      <section className="wizard-hero" id="home">
        <motion.div className="hero-key-art" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.5, delay: .25, ease: [0.22, 1, .36, 1] }} />
        <div className="hero-moon-aura" aria-hidden="true" />
        <div className="hero-owl-aura" aria-hidden="true" />
        <motion.div className="hero-owl-3d-wrap" initial={{ x: "58vw", y: "-24vh", rotate: -14, scale: .42, opacity: 0 }} animate={{ x: ["58vw", "26vw", "7vw", 0], y: ["-24vh", "-5vh", "5vh", 0], rotate: [-14, 8, -4, 0], scale: [.42, .72, 1.08, 1], opacity: [0, 1, 1, 1] }} transition={{ duration: 3.25, delay: .45, times: [0, .36, .76, 1], ease: [0.22, 1, .36, 1] }}>
          <Owl3D className="hero-owl-3d" interactive eager />
          <span className="owl-mail-badge" aria-hidden="true"><Mail /><i>E</i></span>
          <span className="hero-owl-hint">LIVE 3D OWL · DRAG TO LOOK AROUND</span>
        </motion.div>
        <div className="hero-smoke" />
        <div className="hero-clouds" />
        <div className="hero-magic-sweep" aria-hidden="true" />
        <div className="hero-flying-letters" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
        <div className="hero-constellation" aria-hidden="true"><i /><i /><i /><i /></div>
        <h1 className="sr-only">{festMeta.title} - Where Innovation Meets Magic</h1>
        <div className="mobile-hero-title"><span>ENAC</span><strong>3-DAY FEST</strong><em>2026</em><p>Innovation & Entrepreneurship</p></div>
        <motion.div className="hero-cta" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .7, duration: .75 }}>
          <button onClick={() => scrollTo("zones")}><BookOpen /><span>Enter the Four Zones</span><ArrowRight /></button>
          <button className="register-spell" onClick={summonOwl}><Mail /><span>Receive Invitation</span><Sparkles /></button>
        </motion.div>
        <motion.div className="hero-note" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .9 }}><i />Organised by {festMeta.organizer}<i /></motion.div>
      </section>

      <section className="about-section section-pad home-about" id="about">
        <div className="about-visual"><div className="castle-window" /><div className="moving-train"><i /><i /><span /></div><div className="visual-owl"><span /><i /><i /></div></div>
        <motion.div className="about-copy" {...reveal}>
          <span>THE FESTIVAL AT A GLANCE</span>
          <h2>ONE FEST.<br /><em>FOUR WORLDS.</em></h2>
          <p className="dropcap">{introduction[0]}</p>
          <p>{introduction[2]}</p>
          <button onClick={() => scrollTo("zones")}>CHOOSE AN ACTIVITY ZONE <Feather /></button>
        </motion.div>
        <div className="magic-numbers">
          {[[3, "", "Full Days"], [4, "", "Activity Zones"], [30, " Hrs", "Approx. Hackathon"], [13, "", "Major Events"]].map(([value, suffix, label]) => <motion.div key={label as string} {...reveal}><strong><CountUp target={value as number} suffix={suffix as string} /></strong><span>{label as string}</span><i /></motion.div>)}
        </div>
      </section>

      <section className="guilds-section section-pad home-zones" id="zones">
        <OrnamentHeading eyebrow="Choose a doorway; details live within">THE FOUR ACTIVITY ZONES</OrnamentHeading>
        <p className="section-deck">Each zone has its own programme, related events, timetable and participation status—so the homepage stays focused.</p>
        <div className="guild-grid zone-grid home-zone-grid">
          {eventZones.map((zone, index) => (
            <motion.article className={`guild-banner ${zone.tone}`} key={zone.name} {...reveal} transition={{ ...reveal.transition, delay: index * .08 }}>
              <div className="guild-top"><div className="guild-shield"><span>{zone.sigil}</span><MapPin /></div><div><p>ZONE 0{index + 1}</p><h3>{zone.name}</h3></div></div>
              <strong>{zone.purpose}</strong>
              <ul>{zone.events.slice(0, 4).map((event) => <li key={event}>{event}</li>)}</ul>
              <Link className="zone-door" href={zoneRoutes[index]}>ENTER THIS ZONE <ArrowUpRight /></Link>
              <i className="banner-tassel left" /><i className="banner-tassel right" />
            </motion.article>
          ))}
        </div>
      </section>

      <section className="home-days section-pad" id="three-days">
        <OrnamentHeading eyebrow="A concise view of the journey">THREE DAYS AT A GLANCE</OrnamentHeading>
        <div className="home-day-grid">
          {schedules.map((schedule, index) => (
            <motion.article key={schedule.day} {...reveal} transition={{ ...reveal.transition, delay: index * .08 }}>
              <div><span>DAY {schedule.day}</span><time>{schedule.date}</time></div>
              <h3>{schedule.theme}</h3>
              <ul>{dayHighlights[index].map((event) => <li key={event}><Sparkles />{event}</li>)}</ul>
              <p><Clock3 />{schedule.events.length} scheduled programme moments</p>
              <Link href={index === 0 ? "/zones/startup-ideation" : index === 1 ? "/zones/hackathon" : "/zones/main-stage"}>EXPLORE RELATED ZONE <ArrowRight /></Link>
            </motion.article>
          ))}
        </div>
        <p className="source-note">Detailed timings are grouped inside the relevant zone pages.</p>
      </section>

      <section className="join-magic" id="contact">
        <div className="join-bg" /><div className="join-veil" />
        <motion.div className="join-copy proposal-contact" {...reveal}><span>YOUR INVITATION AWAITS</span><h2>CHOOSE YOUR<br /><em>PATH.</em></h2><p>{festMeta.dates} · {festMeta.duration}</p><p>{festMeta.venue}</p><small>Choose your activity zone, assemble your team and join the ENAC community for three days of building, pitching and discovery.</small><Link href="/access"><ScrollText /> BEGIN REGISTRATION <ArrowRight /></Link></motion.div>
        <div className="join-owl"><Owl3D className="join-owl-3d" /><span className="owl-mail-badge" aria-hidden="true"><Mail /><i>E</i></span></div>
      </section>

      <footer className="wizard-footer">
        <div className="footer-crest"><div className="academy-mark"><span>E</span><i /><b>ENAC</b></div><p>{festMeta.organizer}</p></div>
        <div className="footer-links"><span>FOUR ZONES</span>{eventZones.map((zone, index) => <Link key={zone.name} href={zoneRoutes[index]}>{zone.name}</Link>)}</div>
        <div className="footer-links"><span>FESTIVAL</span><button onClick={() => scrollTo("about")}>About</button><button onClick={() => scrollTo("three-days")}>Three-day overview</button><Link href="/access">Registration</Link></div>
        <div className="footer-location"><span>PROPOSED VENUE</span><strong>CURAJ<br />Campus Zones</strong><p>Seminar hall, classrooms, labs and open activity areas</p></div>
        <div className="footer-bottom"><span>© ENAC · ENGINEERS NETWORK AT CURAJ</span><a className="model-credit" href="https://sketchfab.com/3d-models/owl-d177e1fbcce940cba32e434cc5a62f1a" target="_blank" rel="noreferrer">Animated 3D Owl · po · CC BY</a><div><Globe2 /><Users2 /><Mail /></div></div>
      </footer>

      <AnimatePresence>
        {owlPhase === "flying" && <motion.div key="flying-courier" className="flying-courier" initial={{ x: "120vw", y: "-22vh", rotate: -13, scale: .52 }} animate={{ x: ["120vw", "91vw", "65vw", "44vw"], y: ["-22vh", "4vh", "27vh", "38vh"], rotate: [-13, 7, -5, 0], scale: [.52, .78, 1.08, .9] }} exit={{ opacity: 0, scale: .4 }} transition={{ duration: 3.15, times: [0, .34, .73, 1], ease: [0.22, 1, .36, 1] }} aria-hidden="true"><Owl3D className="flying-owl-3d" eager /><span className="owl-mail-badge"><Mail /><i>E</i></span><div className="magic-trail"><i /><i /><i /><i /><i /></div></motion.div>}
        {(owlPhase === "sealed" || owlPhase === "open") && <motion.div key="owl-post-overlay" className="owl-post-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closeOwlPost}><button className="letter-close" onClick={closeOwlPost} aria-label="Close the owl post"><X /></button><AnimatePresence mode="wait">{owlPhase === "sealed" ? <motion.button key="sealed" className="sealed-envelope" initial={{ opacity: 0, y: -80, rotate: -8, scale: .75 }} animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }} exit={{ opacity: 0, scale: 1.15 }} transition={{ type: "spring", damping: 17 }} onClick={(event) => { event.stopPropagation(); setOwlPhase("open"); }}><div className="envelope-flap" /><div className="wax-seal"><span>E</span></div><p>FOR THE CURIOUS BUILDER</p><span>BREAK THE SEAL</span></motion.button> : <motion.article key="open" className="opened-letter" initial={{ opacity: 0, scaleY: .05, rotate: -2 }} animate={{ opacity: 1, scaleY: 1, rotate: 0 }} exit={{ opacity: 0, scale: .9 }} transition={{ duration: .75, ease: [0.22, 1, .36, 1] }} onClick={(event) => event.stopPropagation()}><i className="letter-roll top" /><i className="letter-roll bottom" /><div className="letter-crest">E</div><span>{festMeta.organizer}</span><h2>CHOOSE<br /><em>YOUR ZONE.</em></h2><p>Four activity worlds await, each with its own events, timetable and programme details.</p><div className="letter-details"><span><CalendarDays />{festMeta.dates}</span><span><MapPin />CURAJ campus</span></div><div className="letter-actions"><button onClick={() => { closeOwlPost(); window.setTimeout(() => scrollTo("zones"), 250); }}>VIEW FOUR ZONES <Feather /></button><Link href="/access">REGISTRATION STATUS <ScrollText /></Link></div></motion.article>}</AnimatePresence></motion.div>}
      </AnimatePresence>
    </main>
  );
}
