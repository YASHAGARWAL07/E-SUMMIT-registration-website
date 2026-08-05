import Link from "../../AppLink";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarDays,
  Check,
  Clock3,
  Feather,
  Flame,
  GraduationCap,
  MapPin,
  MoonStar,
  ScrollText,
  Sparkles,
  Trophy,
  Users2,
} from "lucide-react";
import {
  conclusion,
  engagementEvents,
  eventZones,
  expectedOutcomes,
  festMeta,
  hackathon,
  majorEvents,
  objectives,
  pitchTrack,
  prizeCategories,
  programmeContributors,
  safetyMeasures,
  schedules,
  schoolProgram,
  volunteerTeams,
} from "../../enac-content";

const zoneConfigs = {
  "main-stage": {
    index: 0,
    chapter: "I",
    title: "Main Stage Zone",
    shortTitle: "MAIN STAGE",
    overview: "This zone will be used for formal and major events.",
  },
  hackathon: {
    index: 1,
    chapter: "II",
    title: "Hackathon Zone",
    shortTitle: "HACKATHON",
    overview: "This zone will be used for the extended hackathon running from Day 1 evening through Day 2 night.",
  },
  "startup-ideation": {
    index: 2,
    chapter: "III",
    title: "Startup & Ideation Zone",
    shortTitle: "STARTUP & IDEATION",
    overview: "This zone will focus on entrepreneurship and idea development.",
  },
  "fun-engagement": {
    index: 3,
    chapter: "IV",
    title: "Fun & Engagement Zone",
    shortTitle: "FUN & ENGAGEMENT",
    overview: "This zone will remain active from Day 1 through Day 3.",
  },
} as const;

type ZoneSlug = keyof typeof zoneConfigs;
const startupTitles = new Set([
  "Ideathon",
  "Market Research Round",
  "Pitch-e-thon",
  "Shark Tank / Incubation Pitch Round",
  "Incubation Pitch Round",
]);

function isZoneSlug(value: string): value is ZoneSlug {
  return value in zoneConfigs;
}

function scheduleBelongsToZone(slug: ZoneSlug, title: string, zone: string) {
  if (slug === "main-stage") return zone.includes("Main Stage");
  if (slug === "hackathon") return zone.includes("Hackathon") || title.includes("Hackathon");
  if (slug === "startup-ideation") {
    return zone.includes("Startup") || /Pitch-e-thon|Incubation Pitch|Market Research/.test(title);
  }
  return zone.includes("Fun") || zone.includes("Campus Area") || /Presentation Corner|Fun Activities/.test(title);
}

function majorEventBelongsToZone(slug: ZoneSlug, title: string, zone: string) {
  if (slug === "main-stage") return zone.includes("Main Stage") || title.includes("Department-Wise Innovation");
  if (slug === "hackathon") return title.includes("Hackathon");
  if (slug === "startup-ideation") return zone.includes("Startup") || startupTitles.has(title);
  return false;
}

function ZoneHeading({ eyebrow, children }: { eyebrow: string; children: React.ReactNode }) {
  return (
    <div className="ornament-heading zone-heading">
      <span><i />{eyebrow}<i /></span>
      <h2>{children}</h2>
    </div>
  );
}

export default function ZonePage({ slug }: { slug: string }) {
  if (!isZoneSlug(slug)) {
    return <main className="access-page"><section className="access-panel"><div className="access-content"><div className="registration-status-view"><h2>ZONE<br /><span>NOT FOUND.</span></h2><p className="access-intro">The enchanted map could not find that activity zone.</p><Link className="submit-access" href="/">RETURN TO THE FOUR ZONES <ArrowLeft /></Link></div></div></section></main>;
  }

  const config = zoneConfigs[slug];
  const zone = eventZones[config.index];
  const relatedSchedule = schedules.flatMap((schedule) =>
    schedule.events
      .filter((event) => scheduleBelongsToZone(slug, event.title, event.zone))
      .map((event) => ({ ...event, day: schedule.day, date: schedule.date, theme: schedule.theme })),
  );
  const relatedMajorEvents = majorEvents.filter((event) => majorEventBelongsToZone(slug, event.title, event.zone));
  const eventCards = relatedMajorEvents;

  return (
    <main className={`wizard-page zone-page zone-page--${slug}`}>
      <div className="enchanted-atmosphere zone-atmosphere" aria-hidden="true">
        <div className="night-vignette" />
        <div className="star-field">
          {Array.from({ length: 24 }, (_, index) => (
            <i
              key={index}
              style={{
                left: `${(index * 37 + 5) % 97}%`,
                top: `${(index * 53 + 9) % 91}%`,
                animationDelay: `${(index % 9) * -1.1}s`,
              }}
            />
          ))}
        </div>
        <span className="mist mist-a" /><span className="mist mist-b" />
        <div className="floating-parchments"><i /><i /><i /><i /><i /></div>
      </div>

      <header className="wizard-nav zone-nav">
        <Link className="academy-mark" href="/" aria-label="Return to the ENAC festival homepage"><span>E</span><i /><b>ENAC</b></Link>
        <nav aria-label={`${config.title} navigation`}>
          <Link className="owl-post-nav" href="#overview"><BookOpen /> Overview<i /></Link>
          <Link className="owl-post-nav" href="#timetable"><CalendarDays /> Timetable<i /></Link>
          <Link className="owl-post-nav" href="#details"><ScrollText /> Details<i /></Link>
        </nav>
        <Link className="owl-post-nav" href="/"><ArrowLeft /><span>Four Zones</span><i /></Link>
      </header>

      <section className="join-magic zone-hero">
        <div className="join-bg" /><div className="join-veil" />
        <div className="join-copy proposal-contact zone-hero-copy">
          <span>ZONE {config.chapter} · {festMeta.dates}</span>
          <h1 className="sr-only">{config.title}</h1>
          <h2>{config.shortTitle}</h2>
          <p>{config.overview}</p>
          <p>{festMeta.organizer}</p>
          <Link href="#overview">OPEN THIS ZONE <ArrowRight /></Link>
        </div>
      </section>

      <section className="section-pad zone-section zone-overview" id="overview">
        <ZoneHeading eyebrow="Festival event structure">{config.title}</ZoneHeading>
        <div className="mission-board zone-overview-board">
          <div className="mission-brief zone-overview-copy">
            <span>ZONE OVERVIEW</span>
            <h3>{zone.purpose}</h3>
            <p>{config.overview}</p>
            <div><strong><CalendarDays />Three festival days</strong><strong><MapPin />CURAJ campus</strong></div>
          </div>
          <div className="mission-themes zone-overview-events">
            <span>ACTIVITIES IN THIS ZONE</span>
            <div>{zone.events.map((event) => <b key={event}>{event}</b>)}</div>
          </div>
        </div>
      </section>

      {slug !== "fun-engagement" && (
        <section className="events-section section-pad zone-section zone-events">
          <ZoneHeading eyebrow="Related programme entries">Events in this zone</ZoneHeading>
          <div className="major-event-grid zone-event-grid">
            {eventCards.map((event, index) => (
              <article className="major-event-card zone-event-card" key={event.title}>
                <div><span>{String(index + 1).padStart(2, "0")}</span><i /></div>
                <p>{event.day}</p><h3>{event.title}</h3><strong><MapPin />{event.zone}</strong><p>{event.detail}</p><Sparkles />
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="schedule-section section-pad zone-section zone-schedule" id="timetable">
        <ZoneHeading eyebrow="Your route through the festival">Zone timetable</ZoneHeading>
        <div className="timetable proposal-timetable zone-timetable">
          <div className="timetable-candle"><Flame /><i /><i /></div>
          {relatedSchedule.map((event) => (
            <article key={`${event.day}-${event.time}-${event.title}`}>
              <time><Clock3 />{event.time}</time>
              <span>D{event.day}</span>
              <div><h3>{event.title}</h3><p>Day {event.day} · {event.date} · {event.details}</p></div>
              <strong><MapPin />{event.zone}</strong>
            </article>
          ))}
        </div>
      </section>

      <div id="details" className="zone-details-anchor" />
      {slug === "main-stage" && <MainStageDetails />}
      {slug === "hackathon" && <HackathonDetails />}
      {slug === "startup-ideation" && <StartupDetails />}
      {slug === "fun-engagement" && <FunDetails />}

      <section className="join-magic zone-registration">
        <div className="join-bg" /><div className="join-veil" />
        <div className="join-copy proposal-contact zone-registration-copy">
          <span>ENTER THIS ZONE</span>
          <h2>RESERVE YOUR<br /><em>PLACE.</em></h2>
          <p>Select this activity zone in the registration portal and tell us what you want to build, pitch or explore.</p>
          <p>{festMeta.organizer} · {festMeta.dates}</p>
          <Link href={`/access?zone=${slug}`}>BEGIN REGISTRATION <ScrollText /></Link>
          <Link href="/">BACK TO THE FESTIVAL <ArrowLeft /></Link>
        </div>
      </section>
    </main>
  );
}

function MainStageDetails() {
  return (
    <>
      <section className="section-pad zone-section zone-main-details">
        <ZoneHeading eyebrow="Why ENAC is bringing everyone together">Festival objectives</ZoneHeading>
        <div className="major-event-grid zone-activity-grid">
          {objectives.map((objective, index) => <article className="major-event-card zone-activity-card" key={objective}><div><span>{String(index + 1).padStart(2, "0")}</span><i /></div><h3>{objective}</h3><Sparkles /></article>)}
        </div>
      </section>
      <section className="speakers-section section-pad zone-section zone-main-details">
        <ZoneHeading eyebrow="The people shaping the programme">Programme contributors</ZoneHeading>
        <p className="section-deck zone-source-note">Founders, mentors, faculty experts and judges will guide the stage programme. Speaker reveals will be published as confirmations arrive.</p>
        <div className="speaker-frames contributor-frames zone-contributors">
          {programmeContributors.map(([role, slot], index) => (
            <article key={role} className={`speaker-frame frame-${(index % 4) + 1} zone-contributor-card`}>
              <div className="portrait"><div className="portrait-castle" /><div className="portrait-shadow" /><i /><i /><span>0{index + 1}</span></div>
              <p>{slot}</p><h3>{role}</h3><div><span>CURATED BY ENAC</span><Sparkles /></div>
            </article>
          ))}
        </div>
      </section>
      <section className="section-pad zone-section zone-main-details">
        <ZoneHeading eyebrow="How the three-day fest will run">Safety & volunteer operations</ZoneHeading>
        <div className="mission-board zone-hackathon-board">
          <div className="mission-submissions"><span>SAFETY & DISCIPLINE</span>{safetyMeasures.map((measure) => <div key={measure}><p>{measure}</p><Check /></div>)}</div>
          <div className="mission-submissions"><span>VOLUNTEER TEAM DIVISION</span>{volunteerTeams.map(([team, responsibility]) => <div key={team}><strong>{team}</strong><p>{responsibility}</p><Users2 /></div>)}</div>
        </div>
      </section>
      <section className="section-pad zone-section zone-main-details">
        <ZoneHeading eyebrow="What the fest is designed to create">Expected outcomes</ZoneHeading>
        <div className="major-event-grid zone-activity-grid">
          {expectedOutcomes.map((outcome, index) => <article className="major-event-card zone-activity-card" key={outcome}><div><span>{String(index + 1).padStart(2, "0")}</span><i /></div><h3>{outcome}</h3><Trophy /></article>)}
        </div>
        <div className="mission-board zone-overview-board"><div className="mission-brief zone-overview-copy"><span>CONCLUSION</span><h3>BUILD, PITCH, CONNECT AND CELEBRATE</h3>{conclusion.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div></div>
      </section>
    </>
  );
}

function HackathonDetails() {
  return (
    <section className="section-pad zone-section zone-hackathon-details">
      <ZoneHeading eyebrow="Build through the night">Extended hackathon</ZoneHeading>
      <div className="mission-board zone-hackathon-board">
        <div className="mission-brief"><span>OBJECTIVE</span><h3>SOLVE REAL-WORLD PROBLEMS</h3><p>{hackathon.objective}</p><div><strong><Clock3 />{hackathon.duration}</strong><strong><Users2 />{hackathon.teamSize}</strong></div></div>
        <div className="mission-themes"><span>SUGGESTED THEMES</span><div>{hackathon.themes.map((theme) => <b key={theme}>{theme}</b>)}</div></div>
        <div className="mission-submissions"><span>SUBMISSION REQUIREMENTS</span>{hackathon.submissions.map(([name, detail]) => <div key={name}><strong>{name}</strong><p>{detail}</p><Check /></div>)}</div>
        <div className="judging-runes"><span>JUDGING · 100 MARKS</span>{hackathon.criteria.map(([label, marks]) => <div key={label}><p>{label}</p><i><b style={{ width: `${marks * 4}%` }} /></i><strong>{marks}</strong></div>)}</div>
      </div>
      <div className="overnight-timeline zone-overnight-timeline"><h3><MoonStar /> OVERNIGHT HACKATHON PLAN</h3>{hackathon.overnight.map(([time, activity], index) => <div key={time}><span>{String(index + 1).padStart(2, "0")}</span><time>{time}</time><p>{activity}</p><i /></div>)}</div>
      <PrizeDetails category="Hackathon" />
    </section>
  );
}

function StartupDetails() {
  return (
    <section className="pitch-section section-pad zone-section zone-startup-details">
      <ZoneHeading eyebrow="From Pitch-e-thon to incubation">Pitch track</ZoneHeading>
      <div className="pitch-flow zone-pitch-flow">
        {pitchTrack.flow.map(([day, title, detail], index) => <article key={title}><span>0{index + 1}</span><p>{day}</p><h3>{title}</h3><p>{detail}</p>{index < pitchTrack.flow.length - 1 && <ArrowRight />}</article>)}
      </div>
      <div className="pitch-council zone-pitch-council">
        <div className="pitch-format"><span>SHARK TANK / INCUBATION PITCH FORMAT</span><h3>ONLY SHORTLISTED TEAMS QUALIFY</h3><p>{pitchTrack.eligibility}</p>{pitchTrack.format.map(([segment, time]) => <div key={segment}><strong>{segment}</strong><time>{time}</time></div>)}<h4>THE PANEL</h4><ul>{pitchTrack.panel.map((member) => <li key={member}>{member}</li>)}</ul></div>
        <div className="pitch-scroll"><i className="scroll-roll top" /><i className="scroll-roll bottom" /><span>THE PITCH MUST INCLUDE</span>{pitchTrack.mustInclude.map((item, index) => <p key={item}><b>{String(index + 1).padStart(2, "0")}</b>{item}</p>)}</div>
        <div className="pitch-criteria"><span>JUDGING · 100 MARKS</span>{pitchTrack.criteria.map(([label, marks]) => <div key={label}><p>{label}</p><strong>{marks}</strong></div>)}<h4>POSSIBLE OUTCOMES</h4><div className="outcome-tags">{pitchTrack.outcomes.map((outcome) => <b key={outcome}>{outcome}</b>)}</div><small>{pitchTrack.disclaimer}</small></div>
      </div>
      <PrizeDetails category="Pitch-e-thon & Shark Tank / Incubation Pitch" />
    </section>
  );
}

function FunDetails() {
  return (
    <>
      <section className="section-pad zone-section zone-fun-details">
        <ZoneHeading eyebrow="Continuous engagement across the fest">Activity details</ZoneHeading>
        <div className="major-event-grid zone-activity-grid">
          {engagementEvents.map((event, index) => (
            <article className="major-event-card zone-activity-card" key={event.title}>
              <div><span>{String(index + 1).padStart(2, "0")}</span><i /></div><p>{event.cadence}</p><h3>{event.title}</h3><p>{event.detail}</p>
              {event.items.length > 0 && <p>{event.items.join(" · ")}</p>}<Feather />
            </article>
          ))}
        </div>
      </section>
      <section className="school-section section-pad zone-section zone-school-programme">
        <div className="school-castle" /><div className="school-veil" />
        <div className="school-copy"><span>SEPARATE SCHOOL PROGRAMME</span><h2>YOUNG<br /><em>INNOVATORS</em></h2><strong><GraduationCap />{schoolProgram.audience}</strong><p>{schoolProgram.purpose}</p><p>{schoolProgram.note}</p></div>
        <div className="school-events">{schoolProgram.events.map((event, index) => <div key={event}><span>{String(index + 1).padStart(2, "0")}</span><p>{event}</p><Trophy /></div>)}</div>
      </section>
      <section className="section-pad zone-section zone-fun-prizes"><PrizeDetails category="Parallel Events" /></section>
    </>
  );
}

function PrizeDetails({ category }: { category: string }) {
  const prize = prizeCategories.find((entry) => entry.title === category);
  if (!prize) return null;
  return <div className="mission-board zone-overview-board"><div className="mission-themes zone-overview-events"><span>SUGGESTED PRIZE CATEGORIES</span><h3>{prize.title}</h3><div>{prize.items.map((item) => <b key={item}><Trophy />{item}</b>)}</div></div></div>;
}
