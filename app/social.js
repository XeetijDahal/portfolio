"use client";
import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../lib/firebase";
import { FaGithub, FaInstagram, FaLinkedinIn, FaXTwitter, FaYoutube } from "react-icons/fa6";

const links = [
  { key: "youtube", name: "YouTube", Icon: FaYoutube, color: "#FF0000" },
  { key: "instagram", name: "Instagram", Icon: FaInstagram, color: "#E4405F" },
  { key: "twitter", name: "X (Twitter)", Icon: FaXTwitter, color: "#000000" },
  { key: "github", name: "GitHub", Icon: FaGithub, color: "#181717" },
  { key: "linkedin", name: "LinkedIn", Icon: FaLinkedinIn, color: "#0A66C2" },
];

export default function Social() {
  const [urls, setUrls] = useState({});

  useEffect(() => {
    getDoc(doc(db, "links", "main")).then((s) => setUrls(s.data() || {})).catch(() => {});
  }, []);

  return (
    <nav className="social" aria-label="Social links">
      {links.filter((l) => urls[l.key]?.startsWith("https://")).map(({ key, name, Icon, color }) => (
        <a key={key} style={{ "--brand": color }} href={urls[key]} target="_blank" rel="noopener noreferrer" aria-label={name} title={name}>
          <Icon />
        </a>
      ))}
    </nav>
  );
}