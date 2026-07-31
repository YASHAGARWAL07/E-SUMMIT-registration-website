"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  Orbit,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { FormEvent, useState } from "react";

const interests = ["Guest Sessions", "Workshops", "Competitions", "Fun Activities"];

export default function AccessPage() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [showPassword, setShowPassword] = useState(false);
  const [selected, setSelected] = useState<string[]>(["Competitions"]);
  const [submitted, setSubmitted] = useState(false);

  const submitLogin = (event: FormEvent) => {
    event.preventDefault();
    setMode("register");
  };

  const submitRegistration = (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const toggleInterest = (interest: string) => {
    setSelected((current) => current.includes(interest) ? current.filter((item) => item !== interest) : [...current, interest]);
  };

  return (
    <main className="access-page">
      <div className="access-art" aria-hidden="true">
        <div className="access-image" />
        <div className="access-grid" />
        <div className="access-orbits"><i /><i /><i /></div>
        <div className="access-art-copy">
          <span>ENAC / 2026</span>
          <h1>YOUR LETTER<br />HAS <em>ARRIVED.</em></h1>
          <p>Cross the threshold into a three-day gathering of daring builders, founders and visionaries.</p>
        </div>
        <div className="access-status"><i /><span>OWL POST REGISTRY</span><strong>DEMO MODE</strong></div>
      </div>

      <section className="access-panel">
        <header className="access-header">
          <Link href="/" aria-label="Return to ENAC homepage"><span className="brand-orbit"><i /></span><strong>ENAC</strong></Link>
          <Link href="/" className="back-link"><ArrowLeft size={16} /> Back to experience</Link>
        </header>

        <div className="access-content">
          <AnimatePresence mode="wait">
            {mode === "login" ? (
              <motion.div key="login" className="login-view" initial={{ opacity: 0, x: -22 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 22 }} transition={{ duration: .38 }}>
                <div className="access-eyebrow"><Orbit size={15} /> PARTICIPANT ACCESS / 01</div>
                <h2>ENTER THE<br /><span>ACADEMY.</span></h2>
                <p className="access-intro">Identify yourself to unseal your ENAC E-Summit 2026 invitation.</p>

                <button className="google-button" type="button" onClick={() => setMode("register")}>
                  <span className="google-mark">G</span> Continue with Google <ArrowRight size={17} />
                </button>
                <div className="form-divider"><span>OR USE EMAIL</span></div>

                <form onSubmit={submitLogin}>
                  <label className="field-label">
                    <span>Email address</span>
                    <div><Mail size={17} /><input type="email" placeholder="you@university.edu" required /></div>
                  </label>
                  <label className="field-label">
                    <span>Password</span>
                    <div><LockKeyhole size={17} /><input type={showPassword ? "text" : "password"} placeholder="Enter your password" required minLength={6} /><button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div>
                  </label>
                  <div className="login-options">
                    <label><input type="checkbox" defaultChecked /><span><Check size={11} /></span> Remember me</label>
                    <button type="button">Forgot password?</button>
                  </div>
                  <button className="submit-access" type="submit">CONTINUE TO REGISTRATION <ArrowRight /></button>
                </form>
                <p className="create-account">New to ENAC? <button onClick={() => setMode("register")}>Create an account</button></p>
                <div className="demo-notice"><ShieldCheck size={16} /><span>This is a visual demo. No account or personal information will be stored.</span></div>
              </motion.div>
            ) : submitted ? (
              <motion.div key="success" className="success-view" initial={{ opacity: 0, scale: .97 }} animate={{ opacity: 1, scale: 1 }}>
                <div className="success-signal"><div><Check /></div><i /><i /></div>
                <span>LETTER SEALED</span>
                <h2>THE SPELL<br /><em>IS CAST.</em></h2>
                <p>Your demo registration is complete. In the real experience, a confirmation owl would arrive in your inbox.</p>
                <button onClick={() => { setSubmitted(false); setMode("login"); }}>RESET DEMO <ArrowRight /></button>
                <Link href="/">RETURN TO THE EXPERIENCE</Link>
              </motion.div>
            ) : (
              <motion.div key="register" className="register-view" initial={{ opacity: 0, x: 22 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -22 }} transition={{ duration: .38 }}>
                <div className="access-eyebrow"><Sparkles size={15} /> ACADEMY REGISTER / 02</div>
                <div className="registration-heading"><div><h2>CHOOSE YOUR<br /><span>MAGICAL PATH.</span></h2><p>Tell us who you are and where your curiosity is pointing.</p></div><button onClick={() => setMode("login")}><ArrowLeft size={15} /> Sign out</button></div>
                <form className="registration-form" onSubmit={submitRegistration}>
                  <div className="form-grid">
                    <label className="simple-field"><span>Full name</span><input required placeholder="Your name" /></label>
                    <label className="simple-field"><span>Email</span><input required type="email" placeholder="you@university.edu" /></label>
                    <label className="simple-field"><span>Phone number</span><input required type="tel" placeholder="+91 00000 00000" /></label>
                    <label className="simple-field"><span>College / University</span><input required placeholder="Institution name" /></label>
                    <label className="simple-field"><span>Course</span><input required placeholder="e.g. B.Tech, B.Des, MBA" /></label>
                    <label className="simple-field"><span>Passing year</span><div className="select-wrap"><select required defaultValue=""><option value="" disabled>Select year</option><option>2026</option><option>2027</option><option>2028</option><option>2029</option><option>2030</option></select><ChevronDown size={16} /></div></label>
                  </div>
                  <fieldset className="interest-fieldset">
                    <legend>What are you here for?</legend>
                    <p>Select every track that pulls you in.</p>
                    <div>
                      {interests.map((interest, index) => (
                        <label key={interest} className={selected.includes(interest) ? "selected" : ""}>
                          <input type="checkbox" checked={selected.includes(interest)} onChange={() => toggleInterest(interest)} />
                          <span>0{index + 1}</span><strong>{interest}</strong><i><Check size={14} /></i>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  <label className="consent"><input type="checkbox" required /><span><Check size={11} /></span><p>I understand this is a frontend demonstration and no submission will be stored.</p></label>
                  <button className="submit-access" type="submit">SUBMIT DEMO REGISTRATION <ArrowRight /></button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <footer className="access-footer"><span>ENAC E-SUMMIT 2026</span><span>CURAJ / INDIA / WHERE INNOVATION MEETS MAGIC</span></footer>
      </section>
    </main>
  );
}
