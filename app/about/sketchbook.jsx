"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./book.module.css";

const sheets = 8;

export default function Sketchbook() {
  const [page, setPage] = useState(0);
  const [moving, setMoving] = useState(null);
  const start = useRef(null);
  const closed = page === 0 || page === sheets;

  function turn(direction) {
    const next = page + direction;
    if (moving !== null || next < 0 || next > sheets) return;
    setMoving(Math.min(page, next));
    setPage(next);
  }

  useEffect(() => {
    if (moving === null) return;
    const timeout = setTimeout(() => setMoving(null),
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 950);
    return () => clearTimeout(timeout);
  }, [moving]);

  useEffect(() => {
    function onKey(event) {
      if (event.altKey || event.metaKey || event.ctrlKey) return;
      if (event.key === "ArrowLeft") turn(-1);
      if (event.key === "ArrowRight") turn(1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <section className={styles.stage} aria-label="Sketchbook">
      <div className={styles.scene}
        onPointerDown={event => {
          start.current = event.clientX;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerCancel={() => { start.current = null; }}
        onPointerUp={event => {
          if (start.current === null) return;
          const delta = event.clientX - start.current;
          start.current = null;
          const rect = event.currentTarget.getBoundingClientRect();
          const side = event.clientX < rect.left + rect.width / 2 ? -1 : 1;
          turn(Math.abs(delta) > 24 ? -Math.sign(delta) : closed ? (page ? -1 : 1) : side);
        }}>
        <div aria-hidden="true" className={styles.book} style={{
          "--shift": page === 0 ? "-25%" : page === sheets ? "25%" : "0%",
          "--tilt": closed ? "22deg" : "0deg",
          "--twist": closed ? "-1.5deg" : "0deg",
        }}>
          {Array.from({length: sheets}, (_, i) => {
            const left = i < page;
            const cover = i === 0 || i === sheets - 1;
            return (
              <div key={i} className={styles.leaf}
                data-left={left} data-cover={cover} data-moving={moving === i}
                style={{"--depth": (left ? i : sheets - i - 1) * 0.85 + "px"}}>
                <div className={styles.sheet} />
              </div>
            );
          })}
        </div>
      </div>
      <span className="sr-only" aria-live="polite">
        {closed ? (page ? "Back cover" : "Front cover") : `Spread ${page} of ${sheets - 1}`}
      </span>
      {[-1, 1].map(dir => (
        <button key={dir} type="button" className={styles.arrow}
          aria-label={dir < 0 ? "Previous page" : "Next page"}
          disabled={dir < 0 ? !page : page === sheets} onClick={() => turn(dir)}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
            style={{transform: dir < 0 ? "rotate(180deg)" : undefined}} aria-hidden="true">
            <path d="M4 12h16m-7-7 7 7-7 7"/>
          </svg>
        </button>
      ))}
      <a className="absolute right-6 bottom-0 text-xs font-normal text-neutral-600"
        href="https://www.sketchforfun.com/" target="_blank" rel="noopener noreferrer">
        Inspired by <span className="underline underline-offset-2">Sketchforfun</span>
      </a>
    </section>
  );
}
