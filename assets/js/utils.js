export const $ = (id) => document.getElementById(id);

export function escapeHtml(str = "") {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export function slugify(text = "") {
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function formatDate(ts) {
  if (!ts) return "";
  const d = typeof ts === 'number' ? new Date(ts) : ts?.toDate ? ts.toDate() : new Date(ts);
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

export function textToParagraphs(text = "") {
  return String(text)
    .split(/\n{2,}/)
    .map(block => `<p>${escapeHtml(block).replaceAll('\n', '<br/>')}</p>`)
    .join("");
}

export function embedFromUrl(url = "") {
  const clean = url.trim();
  if (!clean) return "";
  if (clean.includes("youtube.com/embed/") || clean.includes("facebook.com/plugins/video.php")) return clean;
  try {
    const u = new URL(clean);
    if (u.hostname.includes("youtu.be")) return `https://www.youtube.com/embed/${u.pathname.slice(1)}`;
    if (u.hostname.includes("youtube.com")) {
      const id = u.searchParams.get("v");
      if (id) return `https://www.youtube.com/embed/${id}`;
    }
    if (u.hostname.includes("facebook.com") && !clean.includes("plugins/video.php")) {
      return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(clean)}&show_text=false&width=560`;
    }
  } catch (e) {
    console.warn('Invalid URL', e);
  }
  return clean;
}

export function qs(key) {
  return new URLSearchParams(location.search).get(key);
}
