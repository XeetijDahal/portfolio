"use client";
import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../lib/firebase";
import { useLang } from "../Language";
import Loader from "../Loader";
import RichText from "../RichText";
import myPhoto from "../../public/images/kshitijdahalphoto.jpg";

// turns a Drive or Google Docs share link into a download link
function download(url = "") {
  if (!url.startsWith("https://")) return null;
  const id = url.match(/\/d\/([\w-]+)/)?.[1];
  if (id && url.includes("drive.google.com")) return `https://drive.google.com/uc?export=download&id=${id}`;
  if (id && url.includes("docs.google.com/document")) return `https://docs.google.com/document/d/${id}/export?format=pdf`;
  return url;
}

const read = (...path) => getDoc(doc(db, ...path)).then((s) => s.data() || {}).catch(() => ({}));

export default function About() {
  const { lang } = useLang();
  const [data, setData] = useState(null);

  useEffect(() => {
    Promise.all([read("cv", "main"), read("links", "main")]).then(([me, links]) => setData({ me, links }));
  }, []);

  if (!data) return <Loader />;
  const { me, links } = data;
  const en = download(links.cvEn);
  const de = download(links.cvDe);

  return (
    <main className="page about-grid">
      <div className="photo-frame">
        <img src={myPhoto.src} alt={me[lang]?.name || "Kshitij Dahal"} />
      </div>
      <div className="about-box">
        <h1>{lang === "de" ? "Über mich" : "About me"}</h1>
        <RichText text={me[lang]?.aboutPage} />
        {(en || de) && (
          <details className="download">
            <summary>{lang === "de" ? "Lebenslauf herunterladen" : "Download CV"}</summary>
            {en && <a href={en}>English</a>}
            {de && <a href={de}>Deutsch</a>}
          </details>
        )}
      </div>
    </main>
  );
}