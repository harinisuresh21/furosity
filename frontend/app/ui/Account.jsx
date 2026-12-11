"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
export default function Account({ register, course }) {
  const [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  const router = useRouter();
  const target = course ? "?course=" + encodeURIComponent(course) : "";
  async function submit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    const fields = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const r = await fetch("/api/" + (register ? "register" : "login"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-furosity-request": "web",
        },
        body: JSON.stringify(fields),
      });
      const data = await r.json();
      if (!r.ok)
        throw new Error(
          typeof data.detail === "string"
            ? data.detail
            : "Please check the form fields.",
        );
      router.push(
        course ? "/courses/" + encodeURIComponent(course) : "/dashboard",
      );
      router.refresh();
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }
  return (
    <section className="account-wrap">
      <div className="account-panel">
        <h1>{register ? "Get started" : "Welcome back"}</h1>
        <p>
          {register
            ? "Create your Furosity student account."
            : "Log in to your Furosity dashboard."}
        </p>
        <form onSubmit={submit}>
          {register && (
            <label>
              Your name
              <input name="name" autoComplete="name" required maxLength={80} />
            </label>
          )}
          <label>
            Email address
            <input
              type="email"
              name="email"
              autoComplete="email"
              required
              maxLength={254}
            />
          </label>
          <label>
            Password
            <input
              type="password"
              name="password"
              autoComplete={register ? "new-password" : "current-password"}
              required
              minLength={register ? 10 : 1}
              maxLength={128}
            />
          </label>
          {register && <small>Use at least 10 characters.</small>}
          {error && (
            <p role="alert" className="error-text">
              {error}
            </p>
          )}
          <button className="button wide" disabled={busy}>
            {busy ? "Please wait…" : register ? "Create account" : "Log in"}
          </button>
        </form>
        <p>
          {register ? "Already registered? " : "New to Furosity? "}
          <Link href={(register ? "/login" : "/register") + target}>
            {register ? "Log in" : "Create an account"}
          </Link>
        </p>
      </div>
    </section>
  );
}
