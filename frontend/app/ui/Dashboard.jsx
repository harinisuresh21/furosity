"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
export default function Dashboard() {
  const [data, setData] = useState(null),
    [error, setError] = useState("");
  const router = useRouter();
  async function load() {
    setError("");
    try {
      const r = await fetch("/api/dashboard", { cache: "no-store" });
      if (r.status === 401) {
        router.replace("/portal/access");
        return;
      }
      if (!r.ok) throw Error();
      setData(await r.json());
    } catch {
      setError("Your dashboard could not be loaded.");
    }
  }
  useEffect(() => {
    load();
  }, []);
  async function signout() {
    try {
      const r = await fetch("/api/logout", {
        method: "POST",
        headers: { "x-furosity-request": "web" },
      });
      if (!r.ok) throw Error();
      router.replace("/portal/access");
      router.refresh();
    } catch {
      setError("Unable to sign out. Please retry.");
    }
  }
  if (!data)
    return (
      <section className="shell simple" aria-live="polite">
        {error ? (
          <>
            <p>{error}</p>
            <button className="button" onClick={load}>
              Try again
            </button>
          </>
        ) : (
          <p>Opening your dashboard…</p>
        )}
      </section>
    );
  return (
    <section className="shell simple">
      <div className="dashboard-top">
        <div>
          <span className="level">{data.user.role} portal</span>
          <h1>Welcome, {data.user.name}</h1>
        </div>
        <button className="login" onClick={signout}>
          Sign out
        </button>
      </div>
      {error && <p role="alert">{error}</p>}
      <h2>Your saved courses</h2>
      {data.courses.length ? (
        <div className="saved-list">
          {data.courses.map((c) => (
            <Link key={c.slug} href={"/courses/" + c.slug}>
              <img src={"/media/" + c.image + ".webp"} alt="" />
              <strong>{c.title}</strong>
              <span>View course →</span>
            </Link>
          ))}
        </div>
      ) : (
        <div className="empty">
          <p>Save a course to keep its syllabus and cohort information here.</p>
          <Link className="button" href="/courses">
            Explore courses →
          </Link>
        </div>
      )}
      {data.assignments && (
        <>
          <h2>Assigned courses</h2>
          {data.assignments.length ? (
            data.assignments.map((a) => <p key={a.title}>{a.title}</p>)
          ) : (
            <p>No courses assigned yet.</p>
          )}
        </>
      )}
      {data.overview && (
        <>
          <h2>Course interest</h2>
          {data.overview.map((c) => (
            <p key={c.title}>
              {c.title} · {c.interested} interested
            </p>
          ))}
        </>
      )}
    </section>
  );
}
