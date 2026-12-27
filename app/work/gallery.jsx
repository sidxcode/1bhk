"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ProjectCard, slides } from "./project-card";

// The outer copies allow continuous scrolling while a gesture is in progress.
const loop = Array(5).fill(slides).flat();
const middle = 2 * slides.length;

export default function Gallery() {
  const track = useRef(null);
  const active = useRef(middle + 1);
  const [current, setCurrent] = useState(1);

  function go(index, behavior = "auto") {
    track.current.children[index].scrollIntoView({ block: "center", inline: "center", behavior });
  }

  useLayoutEffect(() => {
    const strip = track.current;
    const page = strip.closest(".work");
    let idle;
    function sync() {
      const horizontal = strip.scrollWidth > strip.clientWidth;
      const distance = horizontal ? strip.scrollWidth - strip.clientWidth : page.scrollHeight - page.clientHeight;
      if (!distance) return;
      const offset = horizontal ? strip.scrollLeft : page.scrollTop;
      const step = distance / (loop.length - 1);
      const position = Math.max(0, Math.min(loop.length - 1, offset / step));
      active.current = Math.round(position);
      setCurrent(active.current % slides.length);

      // Preserve the fractional offset during long, uninterrupted gestures.
      if (position < 2 || position > loop.length - 3) {
        const shift = (position < 2 ? middle : -middle) * step;
        const scroller = horizontal ? strip : page;
        scroller.scrollBy({ [horizontal ? "left" : "top"]: shift, behavior: "instant" });
      }
      clearTimeout(idle);
      idle = setTimeout(recenter, 220);
    }

    function recenter() {
      const index = middle + active.current % slides.length;
      if (index !== active.current) {
        active.current = index;
        go(index, "instant");
      }
    }

    function center() {
      go(active.current, "instant");
      sync();
    }

    // Fixed controls bypass the native scroller. Narrow windows also
    // need vertical wheel input translated into horizontal movement.
    let settle;
    function onWheel(event) {
      if (event.ctrlKey || event.shiftKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
      const horizontal = strip.scrollWidth > strip.clientWidth;
      if (horizontal ? page.scrollHeight > window.innerHeight : !event.target.closest(".shortcuts, .resume")) return;
      event.preventDefault();
      const scroller = horizontal ? strip : page;
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
      scroller.style.scrollSnapType = "none";
      scroller.scrollBy({ [horizontal ? "left" : "top"]: event.deltaY * unit, behavior: "instant" });
      clearTimeout(settle);
      settle = setTimeout(() => {
        scroller.style.removeProperty("scroll-snap-type");
        go(active.current);
      }, 120);
    }

    center();
    const observer = new ResizeObserver(center);
    observer.observe(strip);
    page.addEventListener("scroll", sync);
    page.addEventListener("wheel", onWheel, { passive: false });
    strip.addEventListener("scroll", sync);
    return () => {
      observer.disconnect();
      clearTimeout(idle);
      clearTimeout(settle);
      page.removeEventListener("wheel", onWheel);
      page.removeEventListener("scroll", sync);
      strip.removeEventListener("scroll", sync);
    };
  }, []);

  return (
    <section className="gallery" aria-label="Selected work">
      <div className="track" ref={track} tabIndex={0} aria-label="Project previews">
        {loop.map(({ id, name }, index) =>
          <div className="slide" key={id + index} aria-hidden={index < middle || index >= middle + slides.length}>
            <button aria-label={name} tabIndex={index < middle || index >= middle + slides.length ? -1 : 0} aria-current={current === index % slides.length} onClick={() => go(index)} />
          </div>
        )}
      </div>
      <ProjectCard index={current} />
      <div className="mobile arrows">
        <button aria-label="Previous project" onClick={() => go(active.current - 1)}><ArrowLeft /></button>
        <button aria-label="Next project" onClick={() => go(active.current + 1)}><ArrowRight /></button>
      </div>
    </section>
  );
}
