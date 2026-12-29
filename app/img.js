export default function img(url = "") {
  const id = url.includes("drive.google.com") && url.match(/\/d\/([\w-]+)/)?.[1];
  if (id) return `https://drive.google.com/thumbnail?id=${id}&sz=w1200`;
  return url.startsWith("https://") || url.startsWith("/") ? url : null;
}