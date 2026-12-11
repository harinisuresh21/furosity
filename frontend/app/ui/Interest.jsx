"use client";
import { useState } from "react";
import Link from "next/link";
export default function Interest({ slug }) {
  const [open, setOpen] = useState(false),
    [state, setState] = useState("");
  async function save() {
    setState("saving");
    try {
      const r = await fetch("/api/courses/" + slug + "/interest", {
        method: "POST",
        headers: { "x-furosity-request": "web" },
      });
      setState(r.ok ? "saved" : r.status === 401 ? "login" : "error");
    } catch {
      setState("error");
    }
  }
  return (
    <>
      <button
        className="button wide"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        View available cohorts →
      </button>
      {open && (
        <div className="cohort" aria-live="polite">
          <h3>Upcoming cohorts</h3>
          <p>
            Dates will appear here when enrollment opens. Save this course to
            your dashboard.
          </p>
          {state === "saved" ? (
            <Link href="/dashboard">Saved · Open dashboard →</Link>
          ) : state === "login" ? (
            <Link href={"/login?course=" + slug}>
              Log in to save this course →
            </Link>
          ) : (
            <button
              className="text-button"
              onClick={save}
              disabled={state === "saving"}
            >
              {state === "saving" ? "Saving…" : "Save course"}
            </button>
          )}
          {state === "error" && (
            <p role="alert">Couldn’t save the course. Please try again.</p>
          )}
        </div>
      )}
    </>
  );
}
