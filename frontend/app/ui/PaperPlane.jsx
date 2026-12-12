"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import styles from "./PaperPlane.module.css";

export default function PaperPlane() {
  const pathname = usePathname();
  const scene = useRef(null);
  const course = useRef(null);
  const trail = useRef(null);
  const plane = useRef(null);

  useEffect(() => {
    const svg = scene.current;
    const route = course.current;
    let length = 0;
    let frame = 0;

    function draw() {
      frame = 0;
      if (!length || !svg.clientWidth) return;
      const range = document.documentElement.scrollHeight - window.innerHeight;
      const progress = range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0;
      const distance = progress * length;
      const point = route.getPointAtLength(distance);
      const before = route.getPointAtLength(Math.max(0, distance - 1));
      const after = route.getPointAtLength(Math.min(length, distance + 1));
      const angle = Math.atan2(after.y - before.y, after.x - before.x) * 180 / Math.PI;
      plane.current.setAttribute("transform", `translate(${point.x} ${point.y}) rotate(${angle})`);
      const points = [];
      for (let d = Math.max(0, distance - 125); d < distance; d += 2) {
        const p = route.getPointAtLength(d);
        points.push(`${p.x},${p.y}`);
      }
      points.push(`${point.x},${point.y}`);
      trail.current.setAttribute("points", points.join(" "));
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }

    function resize() {
      const w = svg.clientWidth;
      if (!w) return;
      route.setAttribute("d", `M24 60 C${w*.2} 84 ${w*.29} 17 ${w*.43} 41 C${w*.52} 69 ${w*.49} 85 ${w*.46} 68 C${w*.41} 30 ${w*.62} 23 ${w*.72} 48 S${w*.88} 73 ${w-24} 34`);
      length = route.getTotalLength();
      schedule();
    }

    const observer = new ResizeObserver(resize);
    observer.observe(svg);
    observer.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    resize();
    return () => {
      window.removeEventListener("scroll", schedule);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return (
    <svg ref={scene} className={styles.flight} aria-hidden="true" focusable="false">
      <path ref={course} fill="none" stroke="none" />
      <polyline ref={trail} className={styles.trail} />
      <g ref={plane} transform="translate(24 60)" stroke="#17253c" strokeWidth="1.6" strokeLinejoin="round">
        <path d="M-17 -12 20 0 -15 12 -9 2Z" fill="#fff9ed" />
        <path d="M-9 2 20 0 -12 6Z" fill="#efa665" />
        <path d="M-12 6 -15 12 -9 2" fill="#ffdab2" />
      </g>
    </svg>
  );
}
