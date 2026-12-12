"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
export default function Account() {
  const [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  const router = useRouter();
  async function submit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    const fields = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const r = await fetch("/api/login", {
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
      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }
  return (
    <section className="account-wrap">
      <div className="account-panel">
        <h1>Student portal access</h1>
        <p>Enter the credentials provided by the Furosity team.</p>
        <form onSubmit={submit}>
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
              autoComplete="current-password"
              required
              minLength={1}
              maxLength={128}
            />
          </label>
          {error && (
            <p role="alert" className="error-text">
              {error}
            </p>
          )}
          <button className="button wide" disabled={busy}>
            {busy ? "Please wait…" : "Enter portal"}
          </button>
        </form>

      </div>
    </section>
  );
}
