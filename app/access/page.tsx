"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  GraduationCap,
  MapPin,
  ScrollText,
  ShieldCheck,
  Users2,
} from "lucide-react";
import { motion } from "framer-motion";

const statusFacts = [
  {
    label: "Festival dates",
    value: "13–15 September 2026",
    detail: "Three full days",
    icon: CalendarDays,
  },
  {
    label: "Proposed venue",
    value: "CURAJ campus",
    detail: "Seminar hall or auditorium, classrooms, labs, open areas and activity zones",
    icon: MapPin,
  },
  {
    label: "Hackathon teams",
    value: "2–4 members",
    detail: "Approximately 30 hours from Day 1 to Day 2",
    icon: Users2,
  },
  {
    label: "School programme",
    value: "Classes IX–XII",
    detail: "A separate programme for school participants",
    icon: GraduationCap,
  },
];

export default function AccessPage() {
  return (
    <main className="access-page">
      <div className="access-art" aria-hidden="true">
        <div className="access-image" />
        <div className="access-grid" />
        <div className="access-orbits"><i /><i /><i /></div>
        <div className="access-art-copy">
          <span>ENAC · 13–15 SEPTEMBER 2026</span>
          <h1>THE FESTIVAL<br />AWAITS <em>YOU.</em></h1>
          <p>Three days of innovation, technical learning, entrepreneurship, pitching, building and continuous engagement at CURAJ.</p>
        </div>
        <div className="access-status"><i /><span>REGISTRATION SCROLL</span><strong>STATUS NOTICE</strong></div>
      </div>

      <section className="access-panel">
        <header className="access-header">
          <Link href="/" aria-label="Return to the ENAC festival homepage"><span className="brand-orbit"><i /></span><strong>ENAC</strong></Link>
          <Link href="/" className="back-link"><ArrowLeft size={16} /> Back to festival</Link>
        </header>

        <div className="access-content">
          <motion.div
            className="registration-status-view"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="access-eyebrow"><ScrollText size={15} /> OFFICIAL PROPOSAL STATUS / 01</div>
            <h2>REGISTRATION<br /><span>TO BE ANNOUNCED.</span></h2>
            <p className="access-intro"><strong>ENAC 3-Day Innovation &amp; Entrepreneurship Fest</strong> is organised by ENAC – Engineers Network at CURAJ.</p>

            <div className="status-facts">
              {statusFacts.map((fact, index) => {
                const FactIcon = fact.icon;
                return (
                  <motion.article
                    key={fact.label}
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.12 + index * 0.07 }}
                  >
                    <FactIcon size={18} />
                    <div><span>{fact.label}</span><strong>{fact.value}</strong><p>{fact.detail}</p></div>
                  </motion.article>
                );
              })}
            </div>

            <div className="status-note">
              <ShieldCheck size={19} />
              <div>
                <strong>No registration details have been published in the proposal.</strong>
                <p>It contains no registration URL, deadline, contact name, email address or phone number. Official participation details must be announced by ENAC.</p>
              </div>
            </div>

            <div className="status-actions">
              <Link className="submit-access" href="/#three-days">VIEW THE THREE-DAY OVERVIEW <ArrowRight /></Link>
              <Link href="/"><ArrowLeft size={15} /> RETURN TO THE FESTIVAL</Link>
            </div>
          </motion.div>
        </div>

        <footer className="access-footer"><span>ENAC 3-DAY INNOVATION &amp; ENTREPRENEURSHIP FEST</span><span>ORGANISED BY ENAC – ENGINEERS NETWORK AT CURAJ</span></footer>
      </section>
    </main>
  );
}
