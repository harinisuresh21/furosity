"use client";

import { useEffect, useState } from "react";
import styles from "./Enquiry.module.css";

export default function Enquiry({ course, intent = "Courses", initialSlug = "", popup = false } = {}) {
  const [courses, setCourses] = useState(course ? [course] : []);
  const [loadError, setLoadError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [status, setStatus] = useState("");
  useEffect(() => {
    if (course) return;
    const controller = new AbortController();
    async function load() {
      try {
        const res = await fetch("/api/courses", { signal: controller.signal });
        if (!res.ok) throw new Error();
        setCourses(await res.json());
      } catch {
        if (!controller.signal.aborted) setLoadError(true);
      }
    }
    load();
    return () => controller.abort();
  }, [attempt, course]);

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-furosity-request": "web" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!response.ok) {
        setStatus(response.status === 422 ? "Check your contact details and selected course." : "Couldn’t send your enquiry. Please try again.");
        return;
      }
      form.reset();
      setStatus("Thank you. The Furosity team will contact you about your request.");
    } catch {
      setStatus("Couldn’t send your enquiry. Please try again.");
    }
  }

  return (
    <section id={popup ? "first-demo" : "enquiry"} className={course || popup ? styles.compact : styles.section} aria-labelledby={popup ? "first-demo-heading" : "enquiry-heading"}>
      {course || popup ? <header className={styles.requestHead}>
        <p>{popup ? "Furosity Edutech" : "Course enquiry"}</p>
        <h2 id={popup ? "first-demo-heading" : "enquiry-heading"}>{popup ? "Book a demo class" : course.title}</h2>
        <span>{popup ? "Choose a course and our team will contact you to arrange your demo." : "Leave your details to request the full syllabus."}</span>
      </header> : <header className={styles.intro}>
        <h2 id="enquiry-heading">{intent === "Demo" ? <>Book a <em>demo</em></> : intent === "Enrollment" ? <>Enroll <em>now</em></> : <>Course <em>enquiry</em></>}</h2>
        <svg viewBox="0 0 240 28" className={styles.underline} aria-hidden="true">
          <path pathLength="1" d="M4 19Q94 2 231 9Q125 10 57 23" />
        </svg>
        <p>{intent === "Demo" ? "Choose a course and leave your details. Our team will contact you to arrange your demo." : intent === "Enrollment" ? "Tell us which course you want to join. Our team will contact you about enrollment and provide portal access once you’re enrolled." : "Which course caught your eye? Leave your details and tell us what you’d like to know."}</p>
        <svg className={styles.sketchbooks} viewBox="0 0 438 199" fill="none" stroke="#283951" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
          <g transform="rotate(-11 113 108)">
            <rect x="20" y="74" width="159" height="99" rx="5" fill="#a9c1bd" />
            <path d="M24 159h148v9H23z" fill="#fff2d8" /><path d="M29 164h131" strokeWidth="1" />
            <rect x="30" y="38" width="147" height="112" rx="5" fill="#eda66d" />
            <path d="M45 39v110m5-110v110" stroke="#925530" strokeWidth="1.3" />
            <rect x="68" y="59" width="76" height="36" rx="2" fill="#fff9e8" />
            <path d="m85 70-7 7 7 5m28-13 8 6-8 8m-12-16-8 20" />
          </g>
          <g transform="rotate(7 253 114)">
            <path d="M120 68q52-12 119 0 48-24 119-17l4 112q-65-2-119 21-62-14-119-4z" fill="#506681" />
            <path d="M118 61q55-12 119 1 51-26 118-17l3 112q-65-1-118 20-62-14-119-3z" fill="#fff1d8" />
            <path d="M116 54q59-11 120 3 49-25 117-18l2 112q-59-3-116 20-65-15-120-3z" fill="#fffcf1" />
            <path d="m236 57 3 114" />
            {[74,94,114,134,154].map(y => <path key={y} d={`M230 ${y}q8-8 15-4`} strokeWidth="3" />)}
            <g stroke="#748598" strokeWidth="1.4">
              <path d="m137 79 67-1 1 40-69 1zM137 88l67-1m-59-4h2m5 0h2m7 0h2" />
              <path d="m147 110 12-13 10 8 10-11 14 13m-54 28 58-1m-57 10 40 1" />
              <path d="m256 66 70-12m-70 20 49-8m-47 65 66-10m-66 18 42-7" />
            </g>
            <path className={styles.scribble} pathLength="1" d="m259 115 15-17 13 7 26-28m-11 2 13-4-2 12" />
            <path d="m322 41 11-1 1 29-6-5-5 7z" fill="#f1a168" />
          </g>
          <g transform="rotate(-54 367 103)">
            <path d="M316 97h103v12H316l-18-6z" fill="#ffbc70" />
            <path d="m298 103 18-6v12z" fill="#f7dfbd" /><path d="m298 103 6-2v4z" fill="#27374b" />
            <path d="M322 102h81m-81 4h81" strokeWidth="1" />
            <path d="M405 97h12q7 5 1 12h-13z" fill="#eb9a80" />
          </g>
        </svg>
        <svg className={styles.ideaTrail} viewBox="0 0 132 300" fill="none" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
          <g transform="rotate(12 65 62)" stroke="#283951" strokeWidth="2.4">
            <path fill="#ffd69c" d="M52 87c0-13-15-18-15-37a27 27 0 0 1 54 0c0 16-13 25-15 37z"/>
            <path d="m59 85-7-29 12 9 12-10-8 30"/>
            <path fill="#abc4be" d="M51 85h26l-3 12-8 6-10-5z"/>
            <path d="m54 91 20-2m-17 8 15-3"/>
            <path stroke="#b45526" d="m63 13 1-10m27 20 8-8M101 44l12-3M32 26l-8-7m4 28-12-2"/>
          </g>
          <path stroke="#ab592b" strokeWidth="2" strokeDasharray="4 6" d="M15 292c38-30 67-35 66-65-1-26-37-22-35-2 3 27 51 4 43-36-7-33-39-35-35-58 4-18 25-21 34-12 10 11 4 23-8 23-16 0-9-31 40-34"/>
          <path stroke="#ab592b" strokeWidth="2.3" d="m111 101 11 6-8 9"/>
        </svg>
      </header>}
      <form className={styles.form} onSubmit={submit} onChange={() => { if (status !== "sending") setStatus(""); }}>
        <input type="hidden" name="intent" value={intent} />
        <label>Name<input name="name" autoComplete="name" maxLength={80} required /></label>
        <label>Phone number<input type="tel" name="phone" autoComplete="tel" maxLength={32} required /></label>
        <label className={styles.full}>Email address<input type="email" name="email" autoComplete="email" maxLength={254} required /></label>
        {course ? <input type="hidden" name="course_slug" value={course.slug} /> : <label className={styles.full}>Select course<select name="course_slug" key={courses.length} defaultValue={course?.slug || (courses.some(c => c.slug === initialSlug) ? initialSlug : "")} required>
          <option value="" disabled>{courses.length ? "Choose a course" : loadError ? "Courses unavailable" : "Loading courses…"}</option>
          {courses.map(c => <option key={c.slug} value={c.slug}>{c.title}</option>)}
        </select></label>}
        {loadError && <button type="button" onClick={() => { setLoadError(false); setAttempt(attempt + 1); }}>Reload courses</button>}
        <label className={styles.full}>Additional message (optional)<textarea name="message" rows={3} maxLength={2500} /></label>
        <button className={styles.submit} disabled={!courses.length || status === "sending"}>{status === "sending" ? "Submitting…" : intent === "Demo" ? "Request demo" : intent === "Enrollment" ? "Send enrollment enquiry" : "Submit enquiry"} <span aria-hidden="true">↗</span></button>
        <p className={styles.full} role="status">{status === "sending" ? "" : status}</p>
      </form>
    </section>
  );
}
