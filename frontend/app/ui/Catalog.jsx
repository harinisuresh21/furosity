"use client";
import { useState } from "react";
import styles from "../courses/CatalogIntro.module.css";
import Link from "next/link";
export default function Catalog({ courses }) {
  const [search, setSearch] = useState(""),
    [topic, setTopic] = useState(""),
    [level, setLevel] = useState("");
  const matches = courses.filter(
    (c) =>
      (!level || c.level === level) &&
      (!topic || c.topic === topic) &&
      (c.title + " " + c.summary + " " + c.topic)
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
  );
  function clear() {
    setSearch("");
    setTopic("");
    setLevel("");
  }

  return (
    <section id="course-library" className={styles.library} aria-label="Course library">
      <aside className={styles.tools} aria-label="Course filters">
        <h2>Find a course</h2>
        <label>Search<input type="search" placeholder="Search courses" value={search} onChange={e => setSearch(e.target.value)} /></label>
        <label>Topic<select aria-label="Topic" value={topic} onChange={e => setTopic(e.target.value)}>
          <option value="">All topics</option>
          {[...new Set(courses.map(c => c.topic))].map(item => <option key={item}>{item}</option>)}
        </select></label>
        <label>Level<select aria-label="Level" value={level} onChange={e => setLevel(e.target.value)}>
          <option value="">All levels</option>
          {[...new Set(courses.map(c => c.level))].map(item => <option key={item}>{item}</option>)}
        </select></label>
        {(search || topic || level) && <button onClick={clear}>Clear filters</button>}
      </aside>
      <div>
        <p role="status" className={styles.count}>{matches.length} {matches.length === 1 ? "course" : "courses"}</p>
        <div className={styles.grid}>
          {matches.map((c,i) => (
            <article className={styles.card} key={c.slug} style={{"--delay": Math.min(i, 4) * 45 + "ms"}}>
              <Link href={"/courses/" + c.slug}>
                <div className={styles.art}><img src={"/media/" + c.image + ".webp"} alt="" loading="lazy" /><span>{c.level}</span></div>
                <div className={styles.info}>
                  <small>{c.topic}</small><h2>{c.title}</h2>
                  <p>{c.project || c.summary}</p>
                  <strong>View syllabus <span aria-hidden="true">↗</span></strong>
                </div>
              </Link>
            </article>
          ))}
        </div>
        {!matches.length && <div className={styles.empty}><h2>No matching courses</h2><p>Try another keyword or clear your filters to explore the full catalog.</p><button onClick={clear}>Show all courses</button></div>}
      </div>
    </section>
  );
}
