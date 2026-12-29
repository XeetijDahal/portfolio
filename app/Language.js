"use client";
import Link from "next/link";
import { createContext, useContext, useEffect, useState } from "react";

const text = {
  en: { home: "Home", blog: "Blog", projects: "Projects", about: "About me", noPosts: "No posts yet.", noProjects: "No projects yet.", view: "View project", error: "Posts could not be loaded." },
  de: { home: "Start", blog: "Blog", projects: "Projekte", about: "Über mich", noPosts: "Noch keine Beiträge.", noProjects: "Noch keine Projekte.", view: "Projekt ansehen", error: "Beiträge konnten nicht geladen werden." },
};
const Context = createContext();
export const useLang = () => useContext(Context);

function save(key, value) {
  try { localStorage.setItem(key, value); } catch {}
}

export default function LanguageProvider({ children }) {
  const [lang, setLang] = useState("en");
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    let savedLang, savedTheme;
    try { savedLang = localStorage.getItem("lang"); savedTheme = localStorage.getItem("theme"); } catch {}
    if (savedLang === "de") setLang("de");
    setTheme(savedTheme || (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"));
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dataset.theme = theme;
  }, [lang, theme]);

  const chooseLang = (l) => { setLang(l); save("lang", l); };
  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    save("theme", next);
  };

  const t = text[lang];
  return (
    <Context.Provider value={{ lang, t }}>
      <header>
        <Link href="/">{t.home}</Link>
        <Link href="/blog">{t.blog}</Link>
        <Link href="/projects">{t.projects}</Link>
        <Link href="/about">{t.about}</Link>
        <div className="flags">
          <button type="button" className="theme-btn" onClick={toggleTheme} aria-label="Switch light or dark mode">
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
          <button type="button" onClick={() => chooseLang("en")} aria-label="English" aria-pressed={lang === "en"}>
            <svg viewBox="0 0 60 40">
              <path fill="#012169" d="M0 0h60v40H0z" />
              <path stroke="#fff" strokeWidth="8" d="M0 0l60 40M60 0L0 40" />
              <path stroke="#C8102E" strokeWidth="3" d="M0 0l60 40M60 0L0 40" />
              <path stroke="#fff" strokeWidth="13" d="M30 0v40M0 20h60" />
              <path stroke="#C8102E" strokeWidth="8" d="M30 0v40M0 20h60" />
            </svg>
          </button>
          <button type="button" onClick={() => chooseLang("de")} aria-label="Deutsch" aria-pressed={lang === "de"}>
            <svg viewBox="0 0 60 40">
              <path fill="#000" d="M0 0h60v14H0z" />
              <path fill="#DD0000" d="M0 13h60v14H0z" />
              <path fill="#FFCE00" d="M0 27h60v13H0z" />
            </svg>
          </button>
        </div>
      </header>
      {children}
    </Context.Provider>
  );
}