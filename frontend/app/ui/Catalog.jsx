"use client";
import { useState } from "react";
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
  return (
    <>
      <div className="filters">
        <label className="search">
          <span aria-hidden="true">⌕</span>
          <input
            type="search"
            aria-label="Search courses"
            placeholder="Search courses"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
        {[
          ["topics", topic, setTopic, "topic"],
          ["levels", level, setLevel, "level"],
        ].map(([name, value, set, key]) => (
          <select
            key={key}
            aria-label={"Filter by " + key}
            value={value}
            onChange={(e) => set(e.target.value)}
          >
            <option value="">All {name}</option>
            {[...new Set(courses.map((c) => c[key]))].map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        ))}
      </div>
      <div className="course-grid">
        {matches.map((c) => (
          <article className="card" key={c.slug}>
            <Link tabIndex={-1} aria-hidden="true" href={"/courses/" + c.slug}>
              <img alt="" src={"/media/" + c.image + ".webp"} />
            </Link>
            <div className="card-body">
              <h2>
                <Link href={"/courses/" + c.slug}>{c.title}</Link>
              </h2>
              <p>{c.summary}</p>
              <Link className="button" href={"/courses/" + c.slug}>
                View course <span>→</span>
              </Link>
            </div>
          </article>
        ))}
      </div>
      {!matches.length && (
        <div className="empty">
          <h2>No matching courses</h2>
          <button
            className="text-button"
            onClick={() => {
              setTopic("");
              setLevel("");
              setSearch("");
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </>
  );
}
