"use client";

import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  ChevronDown,
  Clock3,
  Code2,
  Feather,
  Flame,
  Globe2,
  Mail,
  MapPin,
  Menu,
  Mic2,
  Shield,
  Sparkles,
  Trophy,
  Users2,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const navItems = [
  ["About", "about"],
  ["Events", "events"],
  ["Schedule", "schedule"],
  ["Speakers", "speakers"],
  ["Guilds", "guilds"],
  ["Gallery", "gallery"],
  ["Sponsors", "sponsors"],
  ["Contact", "contact"],
];

const guilds = [
  { name: "Crimson Gryphon", virtue: "Courage", title: "Guest Sessions", description: "Hear from visionaries, founders and leaders who dared to imagine first.", icon: Mic2, tone: "crimson", sigil: "G" },
  { name: "Verdant Serpent", virtue: "Ambition", title: "Workshops", description: "Learn, build and enchant your practical skills beside expert makers.", icon: Code2, tone: "verdant", sigil: "S" },
  { name: "Azure Raven", virtue: "Wisdom", title: "Competitions", description: "Compete, innovate, create and win across India’s sharpest student teams.", icon: Trophy, tone: "azure", sigil: "R" },
  { name: "Golden Badger", virtue: "Fellowship", title: "Fest Adventures", description: "Unwind with surprising challenges, games and unforgettable encounters.", icon: Sparkles, tone: "golden", sigil: "B" },
];

const events = [
  { name: "E-Pitch Café", subtitle: "Startup Track", date: "15 September 2026", place: "The Grand Hall", mark: "EP" },
  { name: "Hack@Impact", subtitle: "48-Hour Build Spell", date: "13–15 September 2026", place: "The Forge Dungeons", mark: "HI" },
  { name: "Venture Verse", subtitle: "Investment Challenge", date: "14 September 2026", place: "The Council Tower", mark: "VV" },
  { name: "Strategy Showdown", subtitle: "Business Duel", date: "14 September 2026", place: "The Map Chamber", mark: "SS" },
];

const schedules = [
  {
    day: "I",
    date: "13 September",
    name: "The Arrival",
    events: [
      ["09:00", "The gates awaken", "Grand Courtyard"],
      ["11:00", "Opening enchantment", "Great Hall"],
      ["14:00", "Founder prophecies", "Astral Theatre"],
      ["19:00", "Guild welcome feast", "Great Hall"],
    ],
  },
  {
    day: "II",
    date: "14 September",
    name: "The Trials",
    events: [
      ["08:00", "Hack@Impact begins", "Forge Dungeons"],
      ["10:30", "Prototype incantations", "Maker Chambers"],
      ["15:00", "Mentor office hours", "Council Tower"],
      ["21:00", "Midnight checkpoint", "Forge Dungeons"],
    ],
  },
  {
    day: "III",
    date: "15 September",
    name: "The Ascension",
    events: [
      ["09:30", "E-Pitch finals", "Great Hall"],
      ["12:00", "The demo menagerie", "Arcade Gallery"],
      ["16:00", "Council deliberation", "High Chamber"],
      ["18:30", "Awards by candlelight", "Great Hall"],
    ],
  },
];

const faqs = [
  ["Who may receive an invitation?", "Students from every college and university across India are welcome. No prior spellcraft—or startup experience—is required."],
  ["Must I be an engineering student?", "No. Developers, designers, researchers, founders, business students and curious makers from every discipline belong here."],
  ["Where is the academy gathering?", "Central University of Rajasthan is the host venue. Arrival, accommodation and campus guidance will be sent with confirmed invitations."],
  ["May I enter more than one trial?", "Yes. You may build a journey across talks, workshops, competitions and fest adventures, subject to timing and capacity."],
];

const sparks = Array.from({ length: 46 }, (_, index) => ({
  left: `${(index * 43 + 7) % 99}%`,
  top: `${(index * 61 + 3) % 96}%`,
  delay: `${(index % 12) * -1.3}s`,
  duration: `${5 + (index % 8) * 1.25}s`,
  size: `${1 + (index % 3)}px`,
}));

const reveal = {
  initial: { opacity: 0, y: 32, filter: "blur(7px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, margin: "-70px" },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
};

function CountUp({ target, suffix = "" }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const visible = useInView(ref, { once: true, margin: "-100px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!visible) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / 1500, 1);
      setValue(Math.round(target * (1 - Math.pow(1 - progress, 4))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, visible]);

  return <span ref={ref}>{value}{suffix}</span>;
}

function OrnamentHeading({ eyebrow, children }: { eyebrow: string; children: React.ReactNode }) {
  return (
    <motion.div className="ornament-heading" {...reveal}>
      <span><i />{eyebrow}<i /></span>
      <h2>{children}</h2>
    </motion.div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [scheduleDay, setScheduleDay] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [owlPhase, setOwlPhase] = useState<"idle" | "flying" | "sealed" | "open">("idle");
  const [galleryItem, setGalleryItem] = useState<number | null>(null);
  const deliveryTimer = useRef<number | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1100);
    const onPointer = (event: PointerEvent) => {
      document.documentElement.style.setProperty("--mx", `${event.clientX / window.innerWidth - 0.5}`);
      document.documentElement.style.setProperty("--my", `${event.clientY / window.innerHeight - 0.5}`);
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      window.clearTimeout(timer);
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
    deliveryTimer.current = window.setTimeout(() => setOwlPhase("sealed"), 2100);
  };

  const closeOwlPost = () => setOwlPhase("idle");

  return (
    <main className="wizard-page">
      <AnimatePresence>
        {loading && (
          <motion.div className="enchanted-loader" exit={{ opacity: 0 }} transition={{ duration: .55 }}>
            <div className="loader-moon"><span>ENAC</span><i /><i /></div>
            <strong>THE ACADEMY IS AWAKENING</strong>
            <div className="loader-rune"><i /></div>
            <p>Lighting candles · Unsealing letters · Opening gates</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="enchanted-atmosphere" aria-hidden="true">
        <div className="night-vignette" />
        <div className="star-field">{sparks.map((spark, index) => <i key={index} style={{ left: spark.left, top: spark.top, animationDelay: spark.delay, animationDuration: spark.duration, width: spark.size, height: spark.size }} />)}</div>
        <span className="mist mist-a" /><span className="mist mist-b" />
        <div className="floating-parchments"><i /><i /><i /><i /><i /></div>
      </div>

      <header className="wizard-nav">
        <button className="academy-mark" onClick={() => scrollTo("home")} aria-label="Return to the castle">
          <span>E</span><i /><b>ENAC</b>
        </button>
        <nav aria-label="Academy navigation">
          {navItems.map(([label, id]) => <button key={id} onClick={() => scrollTo(id)}>{label}</button>)}
        </nav>
        <button className="owl-post-nav" onClick={summonOwl}><Mail /><span>Owl Post</span><i /></button>
        <button className="wizard-menu-button" onClick={() => setMenuOpen(true)} aria-label="Open the enchanted map"><Menu /></button>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div className="wizard-mobile-menu" initial={{ opacity: 0, clipPath: "circle(0% at 92% 5%)" }} animate={{ opacity: 1, clipPath: "circle(145% at 92% 5%)" }} exit={{ opacity: 0, clipPath: "circle(0% at 92% 5%)" }} transition={{ duration: .65, ease: [0.22, 1, .36, 1] }}>
            <div className="map-texture" />
            <div className="wizard-mobile-head"><span>THE ENCHANTED MAP</span><button onClick={() => setMenuOpen(false)} aria-label="Close the enchanted map"><X /></button></div>
            <div className="wizard-mobile-links">
              {navItems.map(([label, id], index) => <motion.button key={id} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .12 + index * .05 }} onClick={() => scrollTo(id)}><span>0{index + 1}</span>{label}<Feather /></motion.button>)}
            </div>
            <button className="mobile-owl-post" onClick={() => { setMenuOpen(false); window.setTimeout(summonOwl, 350); }}><Mail /> SUMMON OWL POST <ArrowUpRight /></button>
          </motion.div>
        )}
      </AnimatePresence>

      <section className="wizard-hero" id="home">
        <motion.div className="hero-key-art" initial={{ opacity: 0, scale: 1.045 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.5, delay: .85, ease: [0.22, 1, .36, 1] }} />
        <div className="hero-smoke" />
        <h1 className="sr-only">ENAC E-Summit 2026 — Where Innovation Meets Magic</h1>
        <div className="mobile-hero-title">
          <span>ENAC</span><strong>E-SUMMIT</strong><em>2026</em><p>Where Innovation Meets Magic</p>
        </div>
        <motion.div className="hero-cta" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.35, duration: .75 }}>
          <button onClick={() => scrollTo("events")}><BookOpen /><span>Explore Events</span><ArrowRight /></button>
          <button className="register-spell" onClick={summonOwl}><Mail /><span>Receive Invitation</span><Sparkles /></button>
        </motion.div>
        <motion.div className="hero-note" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.55 }}><i />Open to every curious mind across India<i /></motion.div>
        <button className="scroll-quill" onClick={() => scrollTo("invitation")}><Feather /><span>FOLLOW THE LETTER</span><ArrowDown /></button>
      </section>

      <section className="invitation-journey" id="invitation">
        <div className="journey-frame">
          <button className="journey-card courier-card" onClick={summonOwl}><div className="journey-crop crop-owl" /><span>01</span><p>A courier arrives…</p><i /></button>
          <ArrowRight />
          <button className="journey-card" onClick={summonOwl}><div className="journey-crop crop-letter" /><span>02</span><p>Tap the seal…</p><i /></button>
          <ArrowRight />
          <button className="journey-card" onClick={summonOwl}><div className="parchment-preview"><b>To the curious<br />builder,</b><i /></div><span>03</span><p>The invitation unfolds…</p><i /></button>
          <ArrowRight />
          <button className="journey-card" onClick={() => scrollTo("guilds")}><div className="journey-crop crop-castle" /><span>04</span><p>Let the journey begin.</p><i /></button>
        </div>
      </section>

      <section className="guilds-section section-pad" id="guilds">
        <OrnamentHeading eyebrow="The four paths">CHOOSE YOUR GUILD</OrnamentHeading>
        <div className="guild-grid">
          {guilds.map((guild, index) => {
            const GuildIcon = guild.icon;
            return (
              <motion.article className={`guild-banner ${guild.tone}`} key={guild.name} {...reveal} transition={{ ...reveal.transition, delay: index * .08 }}>
                <div className="guild-top"><div className="guild-shield"><span>{guild.sigil}</span><GuildIcon /></div><div><p>HOUSE OF {guild.virtue}</p><h3>{guild.name}</h3></div></div>
                <strong>{guild.title}</strong><p>{guild.description}</p><button onClick={() => scrollTo("events")}>Explore <ArrowUpRight /></button><i className="banner-tassel left" /><i className="banner-tassel right" />
              </motion.article>
            );
          })}
        </div>
      </section>

      <section className="about-section section-pad" id="about">
        <div className="about-visual"><div className="castle-window" /><div className="moving-train"><i /><i /><span /></div><div className="visual-owl"><span /><i /><i /></div></div>
        <motion.div className="about-copy" {...reveal}>
          <span>CHAPTER I · THE GATHERING</span>
          <h2>ABOUT THE<br /><em>FESTIVAL</em></h2>
          <p className="dropcap">ENAC E-Summit is a magical crossroads where innovators, founders, investors and aspiring entrepreneurs gather to share ideas and spark invention.</p>
          <p>Through startup pitches, talks, competitions and networking, it creates a world where bold ideas grow—and the next generation of builders takes shape.</p>
          <button onClick={() => scrollTo("events")}>TURN THE PAGE <Feather /></button>
        </motion.div>
        <div className="magic-numbers">
          {[[3000, "+", "Participants"], [40, "+", "Events"], [20, "+", "Speakers"], [48, " Hrs", "Hackathon"]].map(([value, suffix, label]) => <motion.div key={label as string} {...reveal}><strong><CountUp target={value as number} suffix={suffix as string} /></strong><span>{label as string}</span><i /></motion.div>)}
        </div>
      </section>

      <section className="events-section section-pad" id="events">
        <OrnamentHeading eyebrow="The spellbook of possibility">FEATURED EVENTS</OrnamentHeading>
        <p className="section-deck">Four trials. Four kinds of courage. Every parchment holds a doorway to something extraordinary.</p>
        <div className="scroll-grid">
          {events.map((event, index) => (
            <motion.article className="event-scroll" key={event.name} {...reveal} transition={{ ...reveal.transition, delay: index * .08 }}>
              <i className="scroll-roll top" /><i className="scroll-roll bottom" />
              <div className="scroll-watermark">{event.mark}</div>
              <span>TRIAL 0{index + 1}</span>
              <h3>{event.name}</h3><strong>{event.subtitle}</strong>
              <p><CalendarDays />{event.date}</p><p><MapPin />{event.place}</p>
              <button onClick={summonOwl}>View details <Sparkles /></button>
            </motion.article>
          ))}
        </div>
        <div className="event-owl-corner"><div className="mini-owl"><span /><i /><i /></div><p>Can’t choose a trial?</p><button onClick={summonOwl}>Ask the owl <Mail /></button></div>
      </section>

      <section className="schedule-section section-pad" id="schedule">
        <OrnamentHeading eyebrow="Three enchanted days">THE GREAT HALL SCHEDULE</OrnamentHeading>
        <div className="schedule-tabs" role="tablist" aria-label="Summit schedule days">
          {schedules.map((schedule, index) => <button key={schedule.day} className={scheduleDay === index ? "active" : ""} role="tab" aria-selected={scheduleDay === index} onClick={() => setScheduleDay(index)}><span>DAY {schedule.day}</span><strong>{schedule.name}</strong><p>{schedule.date}</p><i /></button>)}
        </div>
        <AnimatePresence mode="wait">
          <motion.div className="timetable" key={scheduleDay} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }}>
            <div className="timetable-candle"><Flame /><i /><i /></div>
            {schedules[scheduleDay].events.map(([time, title, place], index) => <motion.article key={title} initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * .08 }}><time><Clock3 />{time}</time><span>0{index + 1}</span><h3>{title}</h3><p><MapPin />{place}</p><Feather /></motion.article>)}
          </motion.div>
        </AnimatePresence>
      </section>

      <section className="speakers-section section-pad" id="speakers">
        <OrnamentHeading eyebrow="The council assembles">MAGICAL MINDS & MENTORS</OrnamentHeading>
        <div className="speaker-frames">
          {["Frontier Intelligence", "Zero-to-One Founders", "Design & Culture", "Engineering at Scale"].map((field, index) => <motion.article key={field} className={`speaker-frame frame-${index + 1}`} {...reveal} transition={{ ...reveal.transition, delay: index * .08 }}><div className="portrait"><div className="portrait-castle" /><div className="portrait-shadow" /><i /><i /><span>0{index + 1}</span></div><p>{field}</p><h3>PORTRAIT<br />FORMING SOON</h3><div><span>MOVING FRAME / 2026</span><Sparkles /></div></motion.article>)}
        </div>
      </section>

      <section className="gallery-section section-pad" id="gallery">
        <OrnamentHeading eyebrow="Memories in motion">THE ENCHANTED GALLERY</OrnamentHeading>
        <div className="wizard-gallery">
          {["THE FIRST LETTER", "THE GREAT HALL", "MIDNIGHT BUILD", "THE DUEL", "THE FEAST", "THE FINAL SPELL"].map((label, index) => <motion.button key={label} className={`gallery-frame gallery-frame-${index + 1}`} onClick={() => setGalleryItem(index)} {...reveal}><div className="gallery-picture" style={{ backgroundPosition: `${18 + index * 14}% ${35 + (index % 3) * 22}%` }} /><span>0{index + 1}</span><p>{label}</p><i /><i /></motion.button>)}
        </div>
      </section>

      <section className="sponsors-section section-pad" id="sponsors">
        <OrnamentHeading eyebrow="Patrons of possibility">THE FOUNDING CIRCLE</OrnamentHeading>
        <p className="section-deck">The academy’s doors open because visionary partners believe in the next generation of builders.</p>
        <div className="sponsor-crests">
          {["Founding Patron", "Technology Patron", "Knowledge Patron", "Community Patron", "Media Patron"].map((label, index) => <motion.div key={label} {...reveal} transition={{ ...reveal.transition, delay: index * .07 }}><div className="empty-crest"><Shield /><span>{index + 1}</span></div><p>{label}</p><strong>{index === 0 ? "YOUR CREST" : "OPEN"}</strong></motion.div>)}
        </div>
        <a href="mailto:partners@enacfest.in" className="sponsor-invite"><Feather /><span>REQUEST THE PATRONAGE SCROLL</span><ArrowUpRight /></a>
      </section>

      <section className="faq-section section-pad">
        <div className="faq-book">
          <motion.div className="faq-book-title" {...reveal}><span>CHAPTER IX</span><h2>THE FIELD<br /><em>GUIDE</em></h2><p>Answers for first-time visitors to our enchanted gathering.</p><BookOpen /></motion.div>
          <div className="faq-list">
            {faqs.map(([question, answer], index) => <motion.div className={`faq-item ${openFaq === index ? "open" : ""}`} key={question} {...reveal}><button onClick={() => setOpenFaq(openFaq === index ? -1 : index)} aria-expanded={openFaq === index}><span>0{index + 1}</span><h3>{question}</h3><i><ChevronDown /></i></button><AnimatePresence initial={false}>{openFaq === index && <motion.div className="faq-answer" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}><p>{answer}</p></motion.div>}</AnimatePresence></motion.div>)}
          </div>
        </div>
      </section>

      <section className="join-magic" id="contact">
        <div className="join-bg" /><div className="join-veil" />
        <motion.div className="join-copy" {...reveal}><span>THE LAST PAGE IS YOURS</span><h2>JOIN THE<br /><em>MAGIC.</em></h2><p>Be part of the most enchanting innovation gathering in the land.</p><button onClick={summonOwl}><Mail /> SEND AN OWL <Sparkles /></button></motion.div>
        <div className="join-owl"><div className="css-owl"><span className="owl-face"><i /><i /><b /></span><span className="owl-wing left" /><span className="owl-wing right" /><Mail /></div></div>
      </section>

      <footer className="wizard-footer">
        <div className="footer-crest"><div className="academy-mark"><span>E</span><i /><b>ENAC</b></div><p>Where innovation blooms and entrepreneurial spirits flourish.</p></div>
        <div className="footer-links"><span>NAVIGATE</span>{navItems.slice(0,6).map(([label,id]) => <button key={id} onClick={() => scrollTo(id)}>{label}</button>)}</div>
        <div className="footer-links"><span>CONTACT</span><a href="mailto:hello@enacfest.in">hello@enacfest.in</a><a href="#home">Instagram</a><a href="#home">LinkedIn</a></div>
        <div className="footer-location"><span>LOCATE US</span><strong>Central University<br />of Rajasthan</strong><a href="#home"><MapPin /> VIEW ON MAP</a></div>
        <div className="footer-bottom"><span>© ENAC E-SUMMIT 2026 · ALL MAGIC RESERVED</span><div><Globe2 /><Users2 /><Mail /></div></div>
      </footer>

      <AnimatePresence>
        {owlPhase === "flying" && (
          <motion.div key="flying-courier" className="flying-courier" initial={{ x: "115vw", y: "-25vh", rotate: -10, scale: .65 }} animate={{ x: ["115vw", "68vw", "43vw"], y: ["-25vh", "15vh", "38vh"], rotate: [-10, 5, -2], scale: [.65, 1, .9] }} exit={{ opacity: 0, scale: .4 }} transition={{ duration: 2.05, times: [0,.55,1], ease: [0.22,1,.36,1] }} aria-hidden="true">
            <div className="css-owl"><span className="owl-face"><i /><i /><b /></span><span className="owl-wing left" /><span className="owl-wing right" /><Mail /></div><div className="magic-trail"><i /><i /><i /><i /><i /></div>
          </motion.div>
        )}
        {(owlPhase === "sealed" || owlPhase === "open") && (
          <motion.div key="owl-post-overlay" className="owl-post-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closeOwlPost}>
            <button className="letter-close" onClick={closeOwlPost} aria-label="Close the owl post"><X /></button>
            <AnimatePresence mode="wait">
              {owlPhase === "sealed" ? (
                <motion.button key="sealed" className="sealed-envelope" initial={{ opacity: 0, y: -80, rotate: -8, scale: .75 }} animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }} exit={{ opacity: 0, scale: 1.15 }} transition={{ type: "spring", damping: 17 }} onClick={(event) => { event.stopPropagation(); setOwlPhase("open"); }}>
                  <div className="envelope-flap" /><div className="wax-seal"><span>E</span></div><p>FOR THE CURIOUS BUILDER</p><span>BREAK THE SEAL</span>
                </motion.button>
              ) : (
                <motion.article key="open" className="opened-letter" initial={{ opacity: 0, scaleY: .05, rotate: -2 }} animate={{ opacity: 1, scaleY: 1, rotate: 0 }} exit={{ opacity: 0, scale: .9 }} transition={{ duration: .75, ease: [0.22,1,.36,1] }} onClick={(event) => event.stopPropagation()}>
                  <i className="letter-roll top" /><i className="letter-roll bottom" /><div className="letter-crest">E</div><span>ENAC E-SUMMIT · 2026</span><h2>YOU ARE<br /><em>INVITED.</em></h2><p>To the curious builder,</p><p>Your presence is requested at three days of invention, courage and unexpected magic. Bring an idea, a team—or simply the instinct that you should be building something.</p><div className="letter-details"><span><CalendarDays />13–15 September 2026</span><span><MapPin />Central University of Rajasthan</span></div><div className="letter-actions"><Link href="/access">ACCEPT INVITATION <Sparkles /></Link><button onClick={closeOwlPost}>NOT YET <Feather /></button></div>
                </motion.article>
              )}
            </AnimatePresence>
          </motion.div>
        )}
        {galleryItem !== null && (
          <motion.div key="gallery-overlay" className="gallery-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setGalleryItem(null)}><motion.div className="gallery-lightbox" initial={{ opacity: 0, scale: .92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .92 }} onClick={(event) => event.stopPropagation()}><button onClick={() => setGalleryItem(null)} aria-label="Close gallery"><X /></button><div style={{ backgroundPosition: `${18 + galleryItem * 14}% center` }} /><span>MEMORY 0{galleryItem + 1} · ENAC E-SUMMIT 2026</span></motion.div></motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
