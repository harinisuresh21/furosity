"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Enquiry from "./Enquiry";
import styles from "./CourseRequest.module.css";

const seenKey = "furosity.demo-prompt.seen";
let seenThisSession = false;

export default function FirstVisitDemo() {
  const pathname = usePathname();
  const dialog = useRef(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
    if (seenThisSession || /^\/(enquiry|portal|dashboard|register|login)(\/|$)/.test(pathname)) return;
    function seen() {
      try { return Boolean(localStorage.getItem(seenKey)); }
      catch { return seenThisSession; }
    }
    if (seen()) return;
    const start = window.scrollY;
    function onScroll() {
      if (window.scrollY - start < 140 || document.querySelector("dialog[open]") ||
          document.activeElement?.closest("form")) return;
      window.removeEventListener("scroll", onScroll);
      if (!seen()) setOpen(true);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    if (!open || !dialog.current) return;
    dialog.current.showModal();
    seenThisSession = true;
    try { localStorage.setItem(seenKey, "1"); } catch { /* Remember for this session. */ }
  }, [open]);

  if (!open) return null;
  return (
    <dialog ref={dialog} className={styles.dialog} aria-labelledby="first-demo-heading" onClose={() => setOpen(false)}>
      <button type="button" className={styles.close} aria-label="Close demo enquiry" onClick={() => dialog.current.close()}>×</button>
      <Enquiry intent="Demo" popup />
    </dialog>
  );
}
