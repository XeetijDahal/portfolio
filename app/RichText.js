import DOMPurify from "dompurify";

export default function RichText({ text = "" }) {
  // formatted text from the editor starts with a tag; older posts are plain text
  if (!text.trim().startsWith("<")) return <div className="rich plain">{text}</div>;
  return <div className="rich" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(text) }} />;
}