"use client";

import { useEffect, useRef, useState } from "react";
import counts from "./stateStudentCounts.json";
import regions from "./indiaRegions.json";
import styles from "./StudentMap.module.css";

// Boundaries derived from covid19india/covid19india-react, public/maps/india.json.
const states = regions.filter(region => region.state);

export default function StudentMap() {
  const section = useRef(null);
  const [index, setIndex] = useState(0);
  const [hovering, setHovering] = useState(false);
  const active = states[index];
  const pins = [7, 14, 21, 0].map(offset => states[(index + offset) % states.length]);
  useEffect(() => {
    if (hovering) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let timer;
    function updatePlayback() {
      clearInterval(timer);
      if (!visible || document.hidden || motion.matches) return;
      timer = setInterval(() => {
        const offset = 1 + Math.floor(Math.random() * (states.length - 1));
        setIndex(current => (current + offset) % states.length);
      }, 2500);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updatePlayback();
    });
    observer.observe(section.current);
    motion.addEventListener("change", updatePlayback);
    document.addEventListener("visibilitychange", updatePlayback);
    return () => {
      observer.disconnect();
      clearInterval(timer);
      motion.removeEventListener("change", updatePlayback);
      document.removeEventListener("visibilitychange", updatePlayback);
    };
  }, [hovering, index]);

  function choose(value) {
    setIndex(value);
  }

  return (
    <section ref={section} id="students-across-india" className={styles.journey} aria-labelledby="india-heading">
      <div className={styles.stage}>
        <div className={styles.copy}>
          <h2 id="india-heading">Students <em>across India.</em></h2>
          <p>Choose a state on the map to explore Furosity’s student community.</p>
          <div className={styles.controls}><label><span className={styles.label}>State</span>
            <select value={index} onChange={e => choose(Number(e.target.value))}>
              {states.map((r,i) => <option key={r.name} value={i}>{r.name}</option>)}
            </select>
          </label></div>
          <div className={styles.readout}>
            <strong>{active.name}</strong>
            <span>{Number.isInteger(counts[active.name])
              ? counts[active.name].toLocaleString("en-IN") + (counts[active.name] === 1 ? " student" : " students")
              : "Student count pending"}</span>
            {/* <small>Illustrative enrollment data</small> */}
          </div>
        </div>
        <div className={styles.atlas}>
          <div className={styles.courseRail} aria-hidden="true">
            <figure style={{ "--x": "13%", "--y": "13%", "--tilt": "-8deg" }}><svg viewBox="0 0 49 44" fill="none" stroke="#395571" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path fill="#aacbda" d="M16 19v-6q0-6 8-6h7q5 0 5 6v6q0 5-6 5H18q-4 0-4 5H9q-4 0-4-6t5-6h12"/><path fill="#ffd198" d="M33 25v6q0 6-8 6h-6q-5 0-5-6v-3q0-5 6-5h11q6 0 6-6h4q4 0 4 6t-6 6h-9"/><path d="M25 11h1m-4 22h1"/></svg></figure>
            <figure style={{ "--x": "32%", "--y": "4%", "--tilt": "5deg" }}><svg viewBox="0 0 49 44" fill="none" stroke="#395571" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><rect x="5" y="7" width="39" height="25" rx="3" fill="#d8e9e6"/><path d="M6 14h37m-28 5-4 4 4 4m17-8 4 4-4 4m-5-10-4 11M4 36h42"/></svg></figure>
            <figure style={{ "--x": "7%", "--y": "42%", "--tilt": "-5deg" }}><svg viewBox="0 0 49 44" fill="none" stroke="#395571" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d="M24 18v8M9 30v-4h31v4"/><g fill="#b4d5cf"><rect x="15" y="6" width="18" height="12" rx="2"/><rect x="3" y="30" width="12" height="8" rx="2"/><rect x="33" y="30" width="12" height="8" rx="2"/></g></svg></figure>
            <figure style={{ "--x": "19%", "--y": "64%", "--tilt": "7deg" }}><svg viewBox="0 0 49 44" fill="none" stroke="#395571" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path fill="#ffd6ac" d="M6 6h36v23H22l-10 9v-9H6z"/><path d="m12 13 6 5-6 5m11-1h10"/></svg></figure>
            <figure style={{ "--x": "9%", "--y": "83%", "--tilt": "-7deg" }}><svg viewBox="0 0 49 44" fill="none" stroke="#395571" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><rect x="5" y="12" width="31" height="25" rx="3" fill="#dae9ec"/><path d="m8 32 8-9 5 5 5-6 7 9"/><path fill="#ffbf7a" d="m36 3 2.5 7L46 13l-7.5 2.5L36 23l-3-7.5-7-2.5 7-3z"/></svg></figure>
            <figure style={{ "--x": "37%", "--y": "94%", "--tilt": "4deg" }}><svg viewBox="0 0 49 44" fill="none" stroke="#395571" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><rect x="12" y="9" width="25" height="26" rx="4" fill="#f9d6ba"/><path d="M17 4v5m7-5v5m8-5v5M17 35v5m7-5v5m8-5v5M7 15h5m-5 7h5m-5 7h5m25-14h5m-5 7h5m-5 7h5"/><rect x="18" y="15" width="13" height="14" rx="2"/></svg></figure>
          </div>
        <figure className={styles.figure}>
          <svg viewBox="0 0 490 510" aria-label={`Map of India highlighting ${active.name}`} role="img">
            <defs><pattern id="india-hatching" patternUnits="userSpaceOnUse" width="6" height="6" patternTransform="rotate(35)">
              <rect width="6" height="6" fill="#f1f7fb" /><path d="M0 0v6" stroke="#abc7d6" strokeWidth="2"/>
            </pattern></defs>
            {regions.map(r => {
              const stateIndex = states.indexOf(r);
              return <path key={r.name} data-state={r.state ? r.name : undefined} d={r.path}
                className={r === active ? styles.active : styles.region}
                onPointerEnter={e => { if (r.state && e.pointerType !== "touch") { setHovering(true); choose(stateIndex); } }}
                onPointerLeave={() => setHovering(false)}
                onClick={r.state ? () => choose(stateIndex) : undefined} />;
            })}
            {pins.map(r => (
              <g key={r.name} pointerEvents="none" transform={`translate(${r.x} ${r.y})`} aria-hidden="true">
                <g className={styles.pin} data-active={r === active}>
                  <ellipse cx="0" cy="1" rx="7" ry="2.2" fill="#233857" opacity=".18" />
                  <path d="M0 0C-3-5-10-12-10-18a10 10 0 1 1 20 0C10-12 3-5 0 0Z" stroke="white" strokeWidth="1.5"/>
                  <circle cy="-18" r="3.5" fill="#fffaf2"/>
                </g>
              </g>
            ))}
          </svg>
          
        </figure>
          <div className={styles.courseRail} aria-hidden="true">
            <figure style={{ "--x": "74%", "--y": "9%", "--tilt": "7deg" }}><svg viewBox="0 0 49 44" fill="none" stroke="#395571" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path fill="#ffcf91" d="m28 3-17 21h12l-4 16 19-25H25z"/><path d="M6 21q0-12 12-15m22 18q-1 11-11 14"/></svg></figure>
            <figure style={{ "--x": "91%", "--y": "20%", "--tilt": "-6deg" }}><svg viewBox="0 0 49 44" fill="none" stroke="#395571" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d="M13 22h9V10h8m-8 12v12h8"/><g fill="#b9d6cf"><rect x="3" y="17" width="11" height="10" rx="2"/><rect x="30" y="5" width="14" height="10" rx="2"/><rect x="30" y="29" width="14" height="10" rx="2"/></g></svg></figure>
            <figure style={{ "--x": "92%", "--y": "55%", "--tilt": "5deg" }}><svg viewBox="0 0 49 44" fill="none" stroke="#395571" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path fill="#b3cdd9" d="M24 4q8 6 16 6v11q-1 11-16 19Q9 32 8 21V10q9 0 16-6z"/><path d="m16 22 6 6 11-13"/></svg></figure>
            <figure style={{ "--x": "76%", "--y": "72%", "--tilt": "-7deg" }}><svg viewBox="0 0 49 44" fill="none" stroke="#395571" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path fill="#f7cfac" d="M23 5q8 5 16 6v10q-2 11-16 18Q9 32 8 21V11q8-1 15-6z"/><path d="m16 25 6-11 9 10-15 1"/><g fill="#fff"><circle cx="16" cy="25" r="2"/><circle cx="22" cy="14" r="2"/><circle cx="31" cy="24" r="2"/></g></svg></figure>
            <figure style={{ "--x": "88%", "--y": "90%", "--tilt": "4deg" }}><svg viewBox="0 0 49 44" fill="none" stroke="#395571" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path fill="#bfdae4" d="M12 30a8 8 0 0 1-1-16 12 12 0 0 1 23-1 9 9 0 0 1 2 18z"/><path d="M24 37V20m-5 6 5-6 6 6"/></svg></figure>
          </div>
        </div>
      </div>
    </section>
  );
}
