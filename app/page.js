"use client";
import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../lib/firebase";
import { useLang } from "./Language";
import Loader from "./Loader";

const themes = [
  { id: "inosuke", name: "Inosuke", c: "#4ea8de", bg: "/images/inosuke.jpg", icon: "/images/inosuke-gif.gif" },
  { id: "hinata", name: "Hinata", c: "#ff7b00", bg: "/images/hinata.png", icon: "/images/hinata-gif.gif" },
  { id: "sawamura", name: "Sawamura", c: "#d9d9d9", bg: "/images/sawamura.jpg", icon: "/images/sawamura-gif.gif" },
];

export default function Home() {
  const [active, setActive] = useState(null);
  const [me, setMe] = useState(null);
  const { lang } = useLang();

  useEffect(() => {
    getDoc(doc(db, "cv", "main"))
      .then((s) => setMe(s.data() || {}))
      .catch(() => setMe({}));
  }, []);

  if (!me) return <Loader />;

  const activeTheme = themes.find((t) => t.id === active);

  return (
    <>
      <div
        className={activeTheme ? "bg on" : "bg"}
        style={activeTheme ? { backgroundImage: `url(${activeTheme.bg})` } : undefined}
      />
      <main className="hero">
        <img className="me" src="/images/me.jpeg" alt="My photo" />
        <h1>{me[lang]?.name}</h1>
        <p className="about">{me[lang]?.about}</p>
      </main>
      <nav className="icons" aria-label="Themes">
        {themes.map((t) => (
          <button
            key={t.id}
            style={{ "--c": t.c }}
            aria-label={t.name}
            onMouseEnter={() => setActive(t.id)}
            onMouseLeave={() => setActive(null)}
            onFocus={() => setActive(t.id)}
            onBlur={() => setActive(null)}
            onClick={() => setActive(t.id)}
          >
            <img src={t.icon} alt={t.name} />
          </button>
        ))}
      </nav>
    </>
  );
}