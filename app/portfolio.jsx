"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Ellipsis, X } from "lucide-react";
import portrait from "./portrait.jpeg";
import sonyVaio from "./about/sony-vaio.webp";
import Gallery from "./work/gallery";
import "./portfolio.css";

const email = "siddharth002b@gmail.com";
const mail = "mailto:" + email;

function LaptopPreview() {
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const open = hovered || pinned;

  return (
    <span
      className="laptop-preview"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setPinned(!pinned)}
        onBlur={() => setPinned(false)}
        onKeyDown={(event) => {
          if (event.key === "Escape" && open) {
            event.stopPropagation();
            setHovered(false);
            setPinned(false);
          }
        }}
      >
        sony vaio
      </button>
      {open && (
        <span className="laptop-photo">
          <Image src={sonyVaio} alt="Sony Vaio laptop with a blue display" sizes="84px" />
        </span>
      )}
    </span>
  );
}

function Biography() {
  return (
    <article className="panel story" aria-label="About me" tabIndex={0}>
      <h2>Who?</h2>
      <p>I was born in Pune, Maharashtra, and I’ve moved every few years since then. I’ve lived in Maharashtra, Punjab, Delhi, Jharkhand, Telangana, Assam, Bhubaneswar and Karnataka. and all that moving has made me a weird combination of cultures and dialects.</p>
      <h2>Why?</h2>
      <p>I have always been intrigued with puzzles and computers. In my early teenage years my parents would get me a new puzzle every year on my birthday. Although at age 15, they got me my first laptop (<LaptopPreview />) and i have not stopped playing with computers ever since. One night after watching <em>the social network</em> , I stayed up the whole night learning how to make websites and eventually, I ended up pursuing a B.Tech in IT (2021-2025).</p>
      <p>But there is another side to this story.</p>
      <p>Along with teaching me how to use a computer, my dad also taught me how to use a paintbrush. Although i could never paint as well as i wanted to, I did spend a majority of my life learning how to sketch and consuming as much art as i could. Sadly i don’t do that as much now, but this was also part of the foundation that led me here.</p>
      <p>In my second year of college, I found out about web &amp; product design. By my third year, I had started freelancing and interning as a UX designer. Before the end of my final year, I decided to switch to becoming a full-time product designer.</p>
      <p>I still code from time to time, and with AI in the picture, the line between designers and engineers keeps getting smaller.</p>
      <p>I still code from time to time, and with AI in the picture, i spend my weekends developing small apps and tools for myself.</p>
    </article>
  );
}

function Close({ onClick, label }) {
  return <button className="close" aria-label={label} onClick={onClick}><X size={10} strokeWidth={3} /></button>;
}

function Profile({ expanded, setView, menu }) {
  const collapse = () => setView("about");
  return (
    <div className={expanded ? "profile expanded" : "profile"}>
      <div className="identity">
        <section className="panel details">
          <header>
            <h1>Siddharth Borman</h1>
            <Close label={expanded ? "Collapse biography" : "Close About"} onClick={expanded ? collapse : () => setView("closed")} />
          </header>
          <div>
            <p>Design generalist and developer working across product, brand and web.</p>
            <p>creating rectangles <a href="https://www.instagram.com/studiocanine/">@studiocanine</a></p>
          </div>
          <div>
            <h2>Contact</h2>
            <a href={mail}>{email}</a>
            <h2>Follow</h2>
            <div className="social">
              <a href="https://www.instagram.com/">Instagram</a>
              <a href="https://www.linkedin.com/">LinkedIn</a>
              <a href="https://x.com/">Twitter</a>
            </div>
          </div>
          {(expanded || menu) && <a className={menu ? "action" : "action desktop"} href={mail}>Contact</a>}
          {!menu && <button className={expanded ? "action mobile" : "action"} aria-expanded={expanded} onClick={() => setView(expanded ? "about" : "expanded")}>About me?</button>}
        </section>
        {expanded && <Image className="portrait" src={portrait} alt="Siddharth taking a mirror selfie" sizes="(min-width: 269px) 269px, 94vw" loading="eager" />}
      </div>
      {expanded && <>
        <Biography />
        <div className="desktop separator"><Close label="Collapse biography" onClick={collapse} /></div>
      </>}
    </div>
  );
}

export default function Portfolio({ work = false, experiments = false }) {
  const previous = experiments ? "/work" : "/about";
  const next = work || experiments ? "/about" : "/work";
  const [view, setView] = useState("about");
  const [menu, setMenu] = useState(false);
  const router = useRouter();
  const expanded = view === "expanded";
  function show(next) {
    setView(next);
    setMenu(false);
    window.scrollTo(0, 0);
  }

  useEffect(() => {
    function onKey(event) {
      if (event.metaKey || event.ctrlKey || event.altKey || event.repeat) return;
      const key = event.key;
      if (key === "Escape") {
        if (menu) setMenu(false);
        else if (expanded) show("about");
      }
      if (key === "1" || (key === "ArrowLeft" && !experiments)) {
        if (work || experiments) router.push("/about");
        else show("about");
      }
      if (key === "2" || (key === "ArrowLeft" && experiments)) router.push("/work");
      if (key === "ArrowRight") router.push(next);
      if (key === "4") window.location.href = mail;
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router, work, experiments, next, expanded, menu]);

  const about = work || experiments ? <Link href="/about">About</Link> : <button aria-current="page" onClick={() => show("about")}>About</button>;
  const experimentsTab = <button disabled title="Under construction">Experiments</button>;
  const workLink = <Link aria-current={work ? "page" : undefined} href="/work" onClick={() => setMenu(false)}>Work</Link>;
  return (
    <main className={'portfolio' + (work ? ' work' : expanded ? ' reading' : '')}>
      <div className="stage" onClick={() => setMenu(false)}>
        {experiments && <h1 className="panel notice">Under construction</h1>}
        {(work || view === "closed") && <div className={work ? "desktop chips" : "chips"}>{about}</div>}
        {work ? <Gallery /> : !experiments && view !== "closed" && <Profile expanded={expanded} setView={show} menu={menu} />}
        {!experiments && !expanded && <nav className="desktop chips" aria-label="Sections">
          {!work && workLink}
          {experimentsTab}
          <span className="separator"><a href={mail}>Contact</a></span>
        </nav>}
      </div>
      <nav className="desktop shortcuts" aria-label="Keyboard shortcuts">
        {[about, workLink, experimentsTab, <a key="contact" href={mail}>Contact</a>].map((item, i) =>
          <div key={i}><kbd aria-hidden="true">{i + 1}</kbd>{item}</div>
        )}
        <div className="arrows">
          <button aria-label={experiments ? "Work" : "About"} onClick={() => work || experiments ? router.push(previous) : show("about")}><ArrowLeft /></button>
          <Link href={next} aria-label={work || experiments ? "About" : "Work"}><ArrowRight /></Link>
          <span>Navigate</span>
        </div>
      </nav>
      <button className="desktop resume" disabled title="Resume unavailable">Download Resume</button>
      <nav className="mobile dock" aria-label="Navigation">
        {menu && <div className="choices">{workLink}{about}{experimentsTab}</div>}
        <button aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} onClick={() => setMenu(!menu)}>
          {menu ? <X size={14} /> : <Ellipsis size={14} strokeWidth={3} />}
        </button>
        <a href={mail}>Contact</a>
      </nav>
    </main>
  );
}
