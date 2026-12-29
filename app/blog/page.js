"use client";
import { useEffect, useState } from "react";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "../../lib/firebase";
import { useLang } from "../Language";
import Loader from "../Loader";
import RichText from "../RichText";
import img from "../img";

// plain text for the two-line preview
const preview = (html = "") =>
  new DOMParser().parseFromString(html.replace(/<\/(p|h2|h3|li)>|<br\s*\/?>/g, " "), "text/html").body.textContent;

export default function Blog() {
  const { lang, t } = useLang();
  const [posts, setPosts] = useState(null);
  const [error, setError] = useState(false);
  const [openId, setOpenId] = useState(null);

  useEffect(() => {
    getDocs(query(collection(db, "posts"), orderBy("createdAt", "desc")))
      .then((s) => setPosts(s.docs.map((d) => ({ id: d.id, ...d.data() }))))
      .catch(() => setError(true));
  }, []);

  if (error) return <main className="page"><p>{t.error}</p></main>;
  if (!posts) return <Loader />;

  const title = (p) => (lang === "de" && p.titleDe) || p.title;
  const content = (p) => (lang === "de" && p.contentDe) || p.content;
  const date = (p) => p.createdAt?.toDate().toLocaleDateString(lang === "de" ? "de-DE" : "en-GB", { dateStyle: "medium" });
  const post = posts.find((p) => p.id === openId);

  if (post) return (
    <main className="page">
      <button className="lang" onClick={() => setOpenId(null)}>← {lang === "de" ? "Zurück" : "Back"}</button>
      <div className="post-box">
        <h1>{title(post)}</h1>
        <p className="post-date">{date(post)}</p>
        {img(post.image) && <img className="card-img" src={img(post.image)} alt="" />}
        <RichText text={content(post)} />
      </div>
    </main>
  );

  return (
    <main className="page">
      <h1>{t.blog}</h1>
      {posts.length === 0 && <p>{t.noPosts}</p>}
      <div className="blog-list">
        {posts.map((p) => (
          <button key={p.id} className="blog-item" onClick={() => { setOpenId(p.id); window.scrollTo(0, 0); }}>
            {img(p.image) && <img src={img(p.image)} alt="" />}
            <span className="blog-text">
              <span className="post-date">{date(p)}</span>
              <strong>{title(p)}</strong>
              <span className="blog-preview">{preview(content(p))}</span>
            </span>
            <span className="blog-arrow" aria-hidden="true">→</span>
          </button>
        ))}
      </div>
    </main>
  );
}