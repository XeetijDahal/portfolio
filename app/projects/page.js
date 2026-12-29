"use client";
import { useEffect, useState } from "react";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "../../lib/firebase";
import { useLang } from "../Language";
import Loader from "../Loader";
import RichText from "../RichText";
import img from "../img";

const colors = ["#e34c26", "#2965f1", "#b7950b", "#0f9d58", "#8e44ad", "#d6336c", "#0c8599", "#e8590c"];
const isLink = (url) => /^https?:\/\//.test(url || "");

export default function Projects() {
  const { lang, t } = useLang();
  const [items, setItems] = useState(null);

  useEffect(() => {
    getDocs(query(collection(db, "projects"), orderBy("createdAt", "desc")))
      .then((s) => setItems(s.docs.map((d) => ({ id: d.id, ...d.data() }))))
      .catch(() => setItems([]));
  }, []);

  if (!items) return <Loader />;

  return (
    <main className="page">
      <h1>{t.projects}</h1>
      {items.length === 0 && <p>{t.noProjects}</p>}
      <div className="project-list">
        {items.map((p) => {
          const demo = p.demo || p.link; // "link" is from older projects
          const techs = (p.tech || "").split(",").map((x) => x.trim()).filter(Boolean);
          return (
            <div className="project" key={p.id}>
              <div className="project-image">
                {img(p.image) && <img src={img(p.image)} alt={p.title} />}
              </div>
              <div className="project-body">
                <h2>{(lang === "de" && p.titleDe) || p.title}</h2>
                <RichText text={(lang === "de" && p.descriptionDe) || p.description} />
                <div className="techs">
                  {techs.map((name, i) => <span key={i} style={{ background: colors[i % colors.length] }}>{name}</span>)}
                </div>
                <div className="project-links">
                  {isLink(p.github) && <a href={p.github} target="_blank" rel="noreferrer">GitHub</a>}
                  {isLink(demo) && <a href={demo} target="_blank" rel="noreferrer">{lang === "de" ? "Live ansehen" : "Live demo"}</a>}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}