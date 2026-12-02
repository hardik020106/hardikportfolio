import { Fragment, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LINKS, projects, expertise, stack, certs } from "./data";
import Icon from "./Icon";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const chars = (s: string) => s.split(" ").map((w, wi, arr) => (
  <Fragment key={wi}><span className="wd">{w.split("").map((c, i) => <span className="ch" key={i}><span>{c}</span></span>)}</span>{wi < arr.length - 1 ? " " : null}</Fragment>
));
function Photo() {
  const [ok, setOk] = useState(true);
  return (
    <figure className="photo reveal-hero">
      {ok ? <img src="/photo.jpg" alt="Hardik Sikka" onError={() => setOk(false)} /> : <div className="photo-ph mono">Your photo<br />add public/photo.jpg</div>}
      <i className="hd tl" /><i className="hd tr" /><i className="hd bl" /><i className="hd br" />
      <figcaption className="mono">Hardik Sikka / Portrait</figcaption>
    </figure>
  );
}

function GridCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!, ctx = cv.getContext("2d")!;
    let w = 0, h = 0, mx = -999, my = -999, raf = 0;
    const S = 56, dpr = Math.min(devicePixelRatio, 2);
    const size = () => { w = cv.clientWidth; h = cv.clientHeight; cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (let x = 0; x <= w; x += S) for (let y = 0; y <= h; y += S) {
        const d = Math.hypot(x - mx, y - my), k = Math.max(0, 1 - d / 220);
        const ox = ((x - mx) / (d || 1)) * k * 14, oy = ((y - my) / (d || 1)) * k * 14;
        ctx.fillStyle = `rgba(167,139,250,${0.18 + k * 0.8})`;
        ctx.fillRect(x + ox - 1, y + oy - 1, 2 + k * 2, 2 + k * 2);
        if (k > 0.05) { ctx.strokeStyle = `rgba(167,139,250,${k * 0.35})`; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + ox, y + oy); ctx.stroke(); }
      }
      raf = requestAnimationFrame(draw);
    };
    const mv = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; };
    size(); addEventListener("resize", size); addEventListener("pointermove", mv);
    if (reduced()) { mx = my = -999; draw(); cancelAnimationFrame(raf); } else draw();
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", size); removeEventListener("pointermove", mv); };
  }, []);
  return <canvas ref={ref} className="grid-canvas" aria-hidden />;
}

export default function App() {
  const root = useRef<HTMLDivElement>(null);
  const [load, setLoad] = useState(0);
  const [chapter, setChapter] = useState("01 / 07 — HELLO");
  const [open, setOpen] = useState(0);
  const [tc, setTc] = useState("00:00:00");

  useEffect(() => { const t = Date.now(); const i = setInterval(() => { const s = Math.floor((Date.now() - t) / 1000); setTc([s / 3600, (s / 60) % 60, s % 60].map((n) => String(Math.floor(n)).padStart(2, "0")).join(":")); }, 1000); return () => clearInterval(i); }, []);

  useEffect(() => {
    const rm = reduced();
    const ctx = gsap.context(() => {
      const hero = () => {
        gsap.from(".hero .ch > span", { yPercent: 110, duration: rm ? 0 : 1.1, ease: "expo.out", stagger: 0.035 });
        gsap.from(".hero-fade", { opacity: 0, y: 24, duration: rm ? 0 : 0.9, stagger: 0.12, delay: 0.5 });
      };
      const o = { n: 0 };
      gsap.to(o, { n: 100, duration: rm ? 0.1 : 1.8, ease: "power2.inOut", onUpdate: () => setLoad(Math.round(o.n)),
        onComplete: () => { gsap.to(".loader", { yPercent: -100, duration: rm ? 0 : 0.9, ease: "expo.inOut", onComplete: () => { gsap.set(".loader", { display: "none" }); hero(); } }); } });
      if (rm) return;
      const disc = document.querySelector<HTMLElement>(".disc");
      if (disc) { const qx = gsap.quickTo(disc, "x", { duration: 0.7, ease: "power3" }), qy = gsap.quickTo(disc, "y", { duration: 0.7, ease: "power3" });
        const hero = document.querySelector<HTMLElement>(".hero")!; qx(hero.clientWidth * 0.34); qy(hero.clientHeight * 0.42);
        hero.addEventListener("pointermove", (e) => { const r = hero.getBoundingClientRect(); qx(e.clientX - r.left); qy(e.clientY - r.top); }); }
      const mf = gsap.timeline({ scrollTrigger: { trigger: ".manifesto", start: "top top", end: "+=3200", scrub: 0.6, pin: true } });
      [".mf1", ".mf2", ".mf3"].forEach((s, i) => { mf.fromTo(s, { opacity: 0, y: 80 }, { opacity: 1, y: 0, duration: 1 }); if (i < 2) mf.to(s, { opacity: 0, y: -80, duration: 1 }, "+=0.6"); });
      mf.to(".mf3", { opacity: 0, duration: 0.5 }, "+=0.6").to(".manifesto", { backgroundColor: "#f4f1fa", color: "#0a0612", duration: 0.6 }, "<").fromTo(".mf4", { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 1 });
      gsap.utils.toArray<HTMLElement>(".word").forEach((el) => gsap.fromTo(el, { opacity: 0.12 }, { opacity: 1, scrollTrigger: { trigger: el, start: "top 85%", end: "top 55%", scrub: true } }));
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => gsap.from(el, { opacity: 0, y: 60, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" } }));
      gsap.utils.toArray<HTMLElement>(".sec-title").forEach((el) => gsap.from(el.querySelectorAll(".ch > span"), { yPercent: 110, duration: 0.9, ease: "expo.out", stagger: 0.025, scrollTrigger: { trigger: el, start: "top 85%" } }));
      gsap.utils.toArray<HTMLElement>(".proj-vis").forEach((el) => gsap.fromTo(el.querySelector(".vis-in"), { yPercent: -8 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: el, scrub: true } }));
      gsap.to(".hero-name", { yPercent: -18, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.to(".marquee-track", { xPercent: -50, ease: "none", repeat: -1, duration: 28 });
      document.querySelectorAll<HTMLElement>(".mag").forEach((b) => {
        b.addEventListener("pointermove", (e) => { const r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.25, duration: 0.3 }); });
        b.addEventListener("pointerleave", () => gsap.to(b, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1,0.5)" }));
      });
      document.querySelectorAll<HTMLElement>("[data-ch]").forEach((s) => ScrollTrigger.create({ trigger: s, start: "top 50%", end: "bottom 50%", onToggle: (st) => st.isActive && setChapter(s.dataset.ch!) }));
    }, root);
    const cur = document.querySelector<HTMLElement>(".cursor");
    const mv = (e: PointerEvent) => cur && (cur.style.transform = `translate(${e.clientX}px,${e.clientY}px)`);
    const over = (e: Event) => cur?.classList.toggle("on", !!(e.target as HTMLElement).closest("a,button,.acc-row"));
    addEventListener("pointermove", mv); addEventListener("pointerover", over);
    return () => { ctx.revert(); removeEventListener("pointermove", mv); removeEventListener("pointerover", over); };
  }, []);

  const statement = "I build intelligent systems that turn complex problems into practical solutions.".split(" ");
  return (
    <div ref={root}>
      <div className="loader" aria-hidden><span className="mono">Booting / hardik.sikka</span><b>{String(load).padStart(3, "0")}</b></div>
      <div className="cursor" aria-hidden />
      <div className="grain" aria-hidden />
      <header className="nav">
        <a href="#top" className="logo" aria-label="Back to top">HS<i /></a>
        <nav className="mono" aria-label="Main">
          {["work", "expertise", "stack", "about", "contact"].map((s) => <a key={s} href={`#${s}`}>{s}</a>)}
        </nav>
      </header>
      <div className="hud mono" aria-hidden><span>{tc}</span><span>{chapter}</span><span>MP, IN 23.26N 77.41E</span></div>

      <main id="top">
        <section className="hero" data-ch="01 / 07 — HELLO">
          <GridCanvas />
          <div className="disc" aria-hidden />
          <p className="mono status hero-fade"><i className="live" />Open to AI / ML internships</p>
          <div className="hero-main"><h1 className="hero-name" aria-label="Hardik Sikka"><span>{chars("HARDIK")}</span><span className="o">{chars("SIKKA")}</span></h1><Photo /></div>
          <div className="hero-foot">
            <p className="tag hero-fade">Building intelligence.<br />Engineering what's next.</p>
            <div className="ctas hero-fade">
              <a className="btn solid mag" href="#work">View selected work ↓</a>
              <a className="btn mag" href={LINKS.resume} download>Download resume</a>
              <a className="btn mag" href="#contact">Contact me</a>
            </div>
          </div>
          <p className="mono role hero-fade">AI ENGINEER / BUILDING INTELLIGENT SYSTEMS</p>
        </section>

        <div className="marquee" aria-hidden><div className="marquee-track mono">{Array.from({ length: 2 }).map((_, k) => <span key={k}>RAG ◆ AGENTS ◆ LLMOPS ◆ FASTAPI ◆ LANGGRAPH ◆ EMBEDDINGS ◆ VECTOR SEARCH ◆ EVALUATION ◆ </span>)}</div></div>

        <section className="philo" data-ch="02 / 07 — PHILOSOPHY">
          <p className="eyebrow mono">02 — Philosophy</p>
          <p className="statement">{statement.map((w, i) => <span className="word" key={i}>{w} </span>)}</p>
        </section>

        <section id="work" className="work" data-ch="03 / 07 — SELECTED WORK">
          <p className="eyebrow mono">03 — Selected work</p>
          <h2 className="sec-title" aria-label="Selected work">{chars("SELECTED WORK")}<i className="sq" aria-hidden /></h2>
          {projects.map((p) => (
            <article className="proj reveal" key={p.n}>
              <div className="proj-vis" role="img" aria-label={`${p.title} pipeline preview`}>
                <div className="vis-in">
                  <span className="mono ph">Screenshot placeholder · replace with a real capture of this project</span>
                  <ol className="pipe">{p.steps.map((s, i) => <li key={s}><b className="mono">{String(i + 1).padStart(2, "0")}</b>{s}</li>)}</ol>
                </div>
                <i className="hd tl" /><i className="hd tr" /><i className="hd bl" /><i className="hd br" />
              </div>
              <div className="proj-info">
                <p className="mono num">FIG. {p.n}</p>
                <h3>{p.title}</h3>
                <p className="lede">{p.desc}</p>
                <dl className="mono">
                  <dt>Problem</dt><dd>{p.problem}</dd>
                  <dt>Implementation</dt><dd>{p.steps.join(" → ")}</dd>
                  <dt>Stack</dt><dd className="chips">{p.stack.map((s) => <span key={s}>{s}</span>)}</dd>
                </dl>
                <a className="btn mag" href={p.repo} target="_blank" rel="noopener noreferrer"><FaGithub /> View on GitHub ↗</a>
              </div>
            </article>
          ))}
        </section>

        <section className="manifesto" data-ch="04 / 07 — MANIFESTO" aria-label="Manifesto">
          <p className="mono mf-eb">Manifesto</p>
          <h2 className="mf mf1">The models change<br />every week.</h2>
          <h2 className="mf mf2"><span className="box">Fundamentals<i className="hd tl" /><i className="hd tr" /><i className="hd bl" /><i className="hd br" /></span><br />don't<i className="sq" aria-hidden /></h2>
          <h2 className="mf mf3">Anyone can prompt.<br /><span className="o">Few can ship.</span></h2>
          <h2 className="mf mf4">I build it to work<i className="sq" aria-hidden /></h2>
        </section>

        <section id="expertise" className="expertise" data-ch="04 / 07 — EXPERTISE">
          <p className="eyebrow mono">04 — What I build</p>
          <h2 className="sec-title" aria-label="What I build">{chars("WHAT I BUILD")}<i className="sq" aria-hidden /></h2>
          <div className="acc">
            {expertise.map(([t, d], i) => (
              <button key={t} className={`acc-row ${open === i ? "open" : ""}`} onMouseEnter={() => setOpen(i)} onClick={() => setOpen(i)} aria-expanded={open === i}>
                <span className="mono">0{i + 1}</span><b>{t}</b><span className="acc-d">{d}</span>
              </button>
            ))}
          </div>
        </section>

        <section id="stack" className="stack" data-ch="05 / 07 — STACK">
          <p className="eyebrow mono">05 — Technology stack</p>
          <h2 className="sec-title" aria-label="Stack">{chars("THE STACK")}<i className="sq" aria-hidden /></h2>
          <div className="stack-grid">
            {stack.map(([cat, items]) => (
              <div className="reveal" key={cat}>
                <h3 className="mono">{cat}</h3>
                <ul>{items.map((s) => <li key={s}><Icon name={s} />{s}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="about" data-ch="06 / 07 — ABOUT">
          <p className="eyebrow mono">06 — About</p>
          <div className="about-grid">
            <p className="about-lede reveal">An engineering student who treats AI as something to build, test and ship.</p>
            <div className="reveal">
              <p>I'm Hardik, a B.Tech Computer Science student (AI/ML specialisation) at VIT Bhopal, 2024–2028, with a CGPA of 8.31 up to the 5th semester. I build production-oriented LLM applications with LangChain, LangGraph, FastAPI, RAG and Docker: multi-agent workflows, document Q&amp;A systems and containerised ML APIs.</p>
              <p>I'm looking for an AI / LLM engineering internship where I can work on real systems.</p>
              <ul className="certs mono">{certs.map(([y, t, o]) => <li key={t}><b>{y}</b><span>{t}<em>{o}</em></span></li>)}</ul>
              <p className="mono links"><a href={LINKS.github} target="_blank" rel="noopener noreferrer"><FaGithub /> GitHub ↗</a><a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer"><FaLinkedinIn /> LinkedIn ↗</a></p>
            </div>
          </div>
        </section>

        <section id="contact" className="contact" data-ch="07 / 07 — CONTACT">
          <p className="eyebrow mono">07 — Contact</p>
          <h2 className="sec-title big" aria-label="Have an interesting problem? Let's build something intelligent.">{chars("HAVE AN INTERESTING PROBLEM?")}<br /><span className="o">{chars("LET'S BUILD SOMETHING INTELLIGENT.")}</span></h2>
          <div className="ctas">
            <a className="btn solid mag" href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
            <a className="btn mag" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a className="btn mag" href={LINKS.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a className="btn mag" href={LINKS.resume} download>Resume ↓</a>
          </div>
        </section>
      </main>
      <div className="giant" aria-hidden>HARDIK SIKKA<i className="sq" /></div>
      <footer className="foot mono"><span>© 2026 Hardik Sikka</span><span>Bhopal, India</span><a href="#top">Back to top ↑</a></footer>
    </div>
  );
}
