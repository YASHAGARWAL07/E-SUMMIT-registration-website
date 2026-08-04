"use client";

import { FormEvent, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  Mail,
  Phone,
  ScrollText,
  Sparkles,
  User,
} from "lucide-react";
import { motion } from "framer-motion";
import Link from "../AppLink";

const zones = [
  ["main-stage", "Main Stage"],
  ["hackathon", "Hackathon"],
  ["startup-ideation", "Startup & Ideation"],
  ["fun-engagement", "Fun & Engagement"],
] as const;

export default function AccessPage() {
  const requestedZone = useMemo(() => new URLSearchParams(window.location.search).get("zone"), []);
  const [selectedZone, setSelectedZone] = useState(
    zones.some(([slug]) => slug === requestedZone) ? requestedZone! : "hackathon",
  );
  const [submitted, setSubmitted] = useState(false);
  const [registrantName, setRegistrantName] = useState("");

  const submitRegistration = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "Participant");
    const payload = Object.fromEntries(form.entries());
    window.localStorage.setItem("enac-registration-draft", JSON.stringify({ ...payload, zone: selectedZone, savedAt: new Date().toISOString() }));
    setRegistrantName(name);
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="access-page">
      <div className="access-art" aria-hidden="true">
        <div className="access-image" />
        <div className="access-grid" />
        <div className="access-orbits"><i /><i /><i /></div>
        <div className="access-art-copy">
          <span>ENAC · 13–15 SEPTEMBER 2026</span>
          <h1>YOUR JOURNEY<br />STARTS <em>HERE.</em></h1>
          <p>Choose a zone, assemble your team and step into three days of innovation, entrepreneurship and fearless experimentation at CURAJ.</p>
        </div>
        <div className="access-status"><i /><span>REGISTRATION PORTAL</span><strong>FRONTEND LIVE</strong></div>
      </div>

      <section className="access-panel">
        <header className="access-header">
          <Link href="/" aria-label="Return to the ENAC festival homepage"><span className="brand-orbit"><i /></span><strong>ENAC</strong></Link>
          <Link href="/" className="back-link"><ArrowLeft size={16} /> Back to festival</Link>
        </header>

        <div className="access-content">
          {!submitted ? (
            <motion.form className="register-view" onSubmit={submitRegistration} initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55 }}>
              <div className="access-eyebrow"><ScrollText size={15} /> PARTICIPANT REGISTRATION / 2026</div>
              <div className="registration-heading"><div><h2>CLAIM YOUR<br /><span>INVITATION.</span></h2><p>Tell ENAC where you want to create, compete and connect.</p></div></div>

              <div className="form-grid">
                <label className="simple-field"><span>Full name</span><div className="field-icon-wrap"><User /><input name="name" type="text" placeholder="Your full name" required /></div></label>
                <label className="simple-field"><span>Email address</span><div className="field-icon-wrap"><Mail /><input name="email" type="email" placeholder="you@example.com" required /></div></label>
                <label className="simple-field"><span>Phone number</span><div className="field-icon-wrap"><Phone /><input name="phone" type="tel" placeholder="+91 98765 43210" required /></div></label>
                <label className="simple-field"><span>College / organisation</span><div className="field-icon-wrap"><Building2 /><input name="institution" type="text" placeholder="Your institution" required /></div></label>
              </div>

              <fieldset className="interest-fieldset">
                <legend>Choose your primary activity zone</legend>
                <p>You can explore every zone during the festival.</p>
                <div>{zones.map(([slug, label], index) => <label key={slug} className={selectedZone === slug ? "selected" : ""}><input type="radio" name="zone" value={slug} checked={selectedZone === slug} onChange={() => setSelectedZone(slug)} /><span>0{index + 1}</span><strong>{label}</strong><i><Check /></i></label>)}</div>
              </fieldset>

              <label className="consent"><input name="updates" type="checkbox" required /><span><Check /></span><p>I agree to receive essential festival, schedule and registration updates from ENAC.</p></label>
              <button className="submit-access" type="submit"><span>CREATE MY FESTIVAL PROFILE</span><ArrowRight /></button>
              <p className="frontend-disclosure"><Sparkles /> Frontend registration is active. Your draft is stored securely on this device until the Express/Mongo submission service is connected.</p>
            </motion.form>
          ) : (
            <motion.div className="success-view" initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .55 }}>
              <div className="success-signal"><i /><i /><div><Check /></div></div>
              <span>FESTIVAL PROFILE CREATED</span>
              <h2>WELCOME,<br /><em>{registrantName.split(" ")[0].toUpperCase()}.</em></h2>
              <p>Your chosen path is saved on this device. ENAC can connect this exact profile to the MERN registration service when the backend phase begins.</p>
              <button onClick={() => setSubmitted(false)}>EDIT MY DETAILS <ArrowRight /></button>
              <Link href="/">RETURN TO THE FESTIVAL</Link>
            </motion.div>
          )}
        </div>

        <footer className="access-footer"><span>ENAC E-SUMMIT 2026</span><span>13–15 SEPTEMBER · CURAJ</span></footer>
      </section>
    </main>
  );
}
