"use client";
import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../lib/firebase";
import { useLang } from "./Language";
import Loader from "./Loader";
import inosuke from "../public/images/inosuke.jpg";
import inosukeIcon from "../public/images/inosuke-gif.gif";
import hinata from "../public/images/hinata.png";
import hinataIcon from "../public/images/hinata-gif.gif";
import sawamura from "../public/images/sawamura.jpg";
import sawamuraIcon from "../public/images/sawamura-gif.gif";
import myPhoto from "../public/images/me.jpeg";

const themes = [
  { id: "inosuke", name: "Inosuke", c: "#4ea8de", bg: inosuke, icon: inosukeIcon },
  { id: "hinata", name: "Hinata", c: "#ff7b00", bg: hinata, icon: hinataIcon },
  { id: "sawamura", name: "Sawamura", c: "#d9d9d9", bg: sawamura, icon: sawamuraIcon },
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
        style={activeTheme ? { backgroundImage: `url(${activeTheme.bg.src})` } : undefined}
      />
      <main className="hero">
        <img className="me" src={myPhoto.src} alt="My photo" />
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
            <img src={t.icon.src} alt={t.name} />
          </button>
        ))}
      </nav>
    </>
  );
}