"use client";

import { useEffect, useState } from "react";
import styles from "./home.module.css";
import { projects } from "./work/projects";

export function useProjectProgress() {
  const [reading, setReading] = useState({ active: projects[0].id, progress: 0 });

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("[data-home-project]"));
    let frame = 0;

    function update() {
      frame = 0;
      if (!sections.length) return;
      const readingLine = Number.parseFloat(getComputedStyle(sections[0]).scrollMarginTop);
      const scroll = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const starts = sections.map((section) =>
        Math.max(0, scroll + section.getBoundingClientRect().top - readingLine)
      );
      const last = starts.length - 1;
      if (last > 0 && starts[last] >= maxScroll) {
        // On tall screens, the last project can be visible before it reaches the reading line.
        const visibleRange = Math.min(window.innerHeight / 4, (maxScroll - starts[last - 1]) / 2);
        starts[last] = Math.max(0, maxScroll - Math.max(1, visibleRange));
      }
      const activeIndex = Math.max(0, starts.findLastIndex((start) => start <= scroll));
      const start = starts[activeIndex];
      const end = Math.min(maxScroll, starts[activeIndex + 1] ?? maxScroll);
      const fraction = (scroll - start) / Math.max(1, end - start);
      const progress = Math.round(Math.max(0, Math.min(1, fraction)) * 100);
      const active = sections[activeIndex].id;
      setReading((previous) => previous.active === active && previous.progress === progress
        ? previous
        : { active, progress });
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  return reading;
}

export default function HomeProjectIndex({ active, progress }) {
  return (
    <nav aria-label="Project index" className={styles.index}>
      <ul>
        {projects.map(({ id, name }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              style={{ "--project-progress": `${id === active ? progress : 0}%` }}
            >
              {name}
            </a>
            {id === active && <span role="progressbar" aria-label={`${name} scroll progress`} aria-valuenow={progress} className="sr-only" />}
          </li>
        ))}
      </ul>
    </nav>
  );
}
