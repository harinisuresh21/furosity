"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
const links = [
  ["Services", "/"],
  ["Courses", "/courses"],
  ["Learning", "/learning"],
  ["Dashboard", "/dashboard"],
  ["About", "/about"],
];
export default function Header() {
  const path = usePathname(),
    [open, setOpen] = useState(false);
  useEffect(() => {
    setOpen(false);
  }, [path]);
  return (
    <header className="topbar">
      <Link className="brand" href="/">
        Furosity Edutech<span>.</span>
      </Link>
      <button
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="mainnav"
        onClick={() => setOpen(!open)}
      >
        {open ? "Close" : "Menu"}
      </button>
      <nav id="mainnav" aria-label="Primary" className={open ? "expanded" : ""}>
        {links.map(([label, url]) => {
          const active = url === "/" ? path === url : path.startsWith(url);
          return (
            <Link
              key={url}
              href={url}
              className={active ? "current" : ""}
              aria-current={active ? "page" : undefined}
            >
              {label}
              {url === "/courses" && <span className="chevron">⌄</span>}
            </Link>
          );
        })}
      </nav>
      <div className="account-links">
        <Link className="login" href="/login">
          Login
        </Link>
        <Link className="button compact" href="/register">
          Get Started
        </Link>
      </div>
    </header>
  );
}
