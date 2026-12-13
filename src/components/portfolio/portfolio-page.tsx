"use client";

import { useEffect, useRef, useState } from "react";
import { content, type Lang } from "@/content/content";
import { startEngine, type Engine } from "./engine";

const STORAGE_KEY = "portfolio-lang";

export function PortfolioPage() {
  const [lang, setLang] = useState<Lang>("en");
  const langRef = useRef<Lang>("en");
  const engine = useRef<Engine | null>(null);
  const c = content[lang];

  // restore the saved language, or follow the browser the first time
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    const pick: Lang = saved === "ru" || saved === "en" ? saved : navigator.language.toLowerCase().startsWith("ru") ? "ru" : "en";
    if (pick !== "en") setLang(pick);
  }, []);

  useEffect(() => {
    langRef.current = lang;
    document.documentElement.lang = lang;
    engine.current?.refresh();
  }, [lang]);

  useEffect(() => {
    const fam = (v: string) => getComputedStyle(document.body).getPropertyValue(v).trim() || "sans-serif";
    engine.current = startEngine(() => content[langRef.current], {
      disp: fam("--font-unbounded"),
      body: fam("--font-onest"),
    });
    return () => engine.current?.destroy();
  }, []);

  const switchLang = (l: Lang) => {
    localStorage.setItem(STORAGE_KEY, l);
    setLang(l);
  };

  return (
    <>
      <nav aria-label={c.navLabel}>
        <a href="#hero">alishergani</a>
        <div>
          <a href="#way">{c.nav.way}</a>
          <a href="#now" className="hide">{c.nav.now}</a>
          <a href="#skills" className="hide">{c.nav.skills}</a>
          <a href="#tsec">{c.nav.term}</a>
          <a href="#contact" className="hide">{c.nav.contact}</a>
          <button className="btn lang" onClick={() => switchLang(lang === "en" ? "ru" : "en")} aria-label={lang === "en" ? "Переключить на русский" : "Switch to English"}>
            <b>{lang.toUpperCase()}</b> / {lang === "en" ? "RU" : "EN"}
          </button>
          <button className="btn" id="openT" style={{ padding: "5px 10px", font: "400 12px var(--mono)" }}>
            &gt;_ <kbd>⌘K</kbd>
          </button>
        </div>
      </nav>

      <header id="hero">
        <h1>Alisher Meldebek</h1>
        <canvas id="pc" aria-hidden="true" />
        <p>
          <b>{c.role}</b>
          {c.heroRest}
        </p>
        <div className="row">
          <a className="btn main" href="#way">{c.ctaRide}</a>
          <a className="btn" href="https://alishergani.github.io/mycv.pdf" target="_blank" rel="noreferrer">{c.ctaCv}</a>
        </div>
        <div className="facts">
          {c.facts.map((f) => (
            <div key={f.b}><b>{f.b}</b><span>{f.s}</span></div>
          ))}
        </div>
      </header>

      <section id="way" aria-label={c.wayLabel}>
        <div className="stick">
          <canvas id="mc" aria-hidden="true" />
          <div className="head"><h2>{c.wayTitle}</h2><p className="dim">{c.wayHint}</p></div>
          <article className="card" id="card" aria-live="polite" />
          <div className="dots" id="dots" />
        </div>
      </section>

      <section className="sec wrap" id="now">
        <h2>{c.nowTitle}</h2>
        <p className="dim">{c.nowIntro}</p>
        <div className="grid">
          {c.nowCards.map((a) => (
            <article key={a.h}><h3>{a.h}</h3><p>{a.p}</p><span>{a.s}</span></article>
          ))}
        </div>
      </section>

      <section className="sec wrap" id="skills">
        <h2>{c.skillsTitle}</h2>
        <p className="dim">{c.skillsHint}</p>
        <div className="grid">
          {c.skillGroups.map((g) => (
            <article key={g.h}>
              <h3>{g.h}</h3>
              <ul className="tags">
                {g.tags.map((t) => (
                  <li key={t.t} className={t.new ? "new" : undefined}>{t.t}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="sec wrap" id="tsec">
        <h2>{c.termTitle}</h2>
        <p className="dim">{c.termHint1} <kbd>⌘K</kbd> {c.termHint2} <kbd>Ctrl K</kbd>.</p>
        <div id="slot">
          <div className="term" id="term">
            <header><i /><i /><i /> visitor@alisher: ~</header>
            <div id="out" role="log" tabIndex={0} />
            <div className="chips" id="chips" />
            <label className="line">
              ❯
              <input id="cmd" aria-label={c.termAria} autoComplete="off" autoCapitalize="off" spellCheck={false} placeholder="help" />
            </label>
          </div>
        </div>
      </section>

      <footer id="contact">
        <h2>{c.contactTitle}</h2>
        <p className="dim">alishermeldebek@gmail.com</p>
        <div className="row">
          <a className="btn main" href="https://t.me/alialishersher" target="_blank" rel="noreferrer">Telegram</a>
          <a className="btn" href="https://www.linkedin.com/in/alisher-meldebek-293099216/" target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="btn" href="https://github.com/alishergani" target="_blank" rel="noreferrer">GitHub</a>
          <a className="btn" href="mailto:alishermeldebek@gmail.com">{c.mail}</a>
        </div>
      </footer>
      <dialog id="dlg" aria-label="Terminal" />
    </>
  );
}
