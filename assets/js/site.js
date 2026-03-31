import { db } from "./firebase-init.js";
import { $, escapeHtml } from "./utils.js";
import {
  doc, getDoc, collection, getDocs, query, orderBy, limit
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

async function loadHome() {
  const snap = await getDoc(doc(db, "site", "home"));
  if (!snap.exists()) return;
  const d = snap.data();
  $("siteTitle").textContent = d.title || "The Daily Anirban";
  $("siteSubtitle").textContent = d.subtitle || "Department of Mass Communication and Journalism";
  $("siteSlogan").textContent = d.slogan || "INFORM. INSPIRE. INFLUENCE.";
  $("leftTitle").textContent = d.leftTitle || "The New Generation of DUMCJ";
  $("leftText").textContent = d.leftText || "";
  $("centerTitle").textContent = d.centerTitle || "অনির্বাণ";
  $("centerText").textContent = d.centerText || "";
  $("rightTitle").textContent = d.rightTitle || "The Legacy of Dhaka University";
  $("rightText").textContent = d.rightText || "";
  if (d.groupImage) $("groupImage").src = d.groupImage;
  if (d.legacyImage) $("legacyImage").src = d.legacyImage;
  document.title = d.title || "The Daily Anirban";
}

async function loadAbout() {
  const snap = await getDoc(doc(db, "site", "about"));
  const d = snap.exists() ? snap.data() : {};
  $("aboutHistory").textContent = d.history || "Add your department history from admin panel.";
  $("aboutMission").textContent = d.mission || "Add your mission from admin panel.";
  $("aboutVision").textContent = d.vision || "Add your vision from admin panel.";
}

async function loadContact() {
  const snap = await getDoc(doc(db, "site", "contact"));
  const d = snap.exists() ? snap.data() : {};
  $("contactEmail").textContent = d.email || "Not added yet";
  $("contactPhone").textContent = d.phone || "Not added yet";
  $("contactAddress").textContent = d.address || "Not added yet";
  $("contactFacebook").href = d.facebook || "#";
  if (d.mapEmbed) $("contactMap").src = d.mapEmbed;
}

async function loadEditorial() {
  const wrap = $("editorialBoard");
  const qy = query(collection(db, "editorial_members"), orderBy("order", "asc"), limit(9));
  const snaps = await getDocs(qy);
  if (snaps.empty) {
    wrap.innerHTML = `<div class="empty-note" style="grid-column:1/-1">No editorial members yet.</div>`;
    return;
  }
  wrap.innerHTML = snaps.docs.map(docu => {
    const d = docu.data();
    return `
      <div class="name-card">
        <img src="${escapeHtml(d.imageUrl || 'https://via.placeholder.com/300x300?text=Member')}" alt="${escapeHtml(d.name || 'Member')}" />
        <h4>${escapeHtml(d.name || '')}</h4>
        <p>${escapeHtml(d.role || '')}</p>
      </div>
    `;
  }).join("");
}

async function loadGallery() {
  const wrap = $("galleryGrid");
  const snaps = await getDocs(query(collection(db, "gallery"), orderBy("createdAt", "desc"), limit(8)));
  if (snaps.empty) {
    wrap.innerHTML = `<div class="empty-note" style="grid-column:1/-1">No gallery images yet.</div>`;
    return;
  }
  wrap.innerHTML = snaps.docs.map(docu => {
    const d = docu.data();
    return `
      <div class="gallery-card">
        <img src="${escapeHtml(d.imageUrl || '')}" alt="${escapeHtml(d.title || 'Gallery image')}" />
        <div class="cap">${escapeHtml(d.title || '')}</div>
      </div>
    `;
  }).join("");
}

async function loadVideos() {
  const wrap = $("videoGrid");
  const snaps = await getDocs(query(collection(db, "videos"), orderBy("createdAt", "desc"), limit(6)));
  if (snaps.empty) {
    wrap.innerHTML = `<div class="empty-note" style="grid-column:1/-1">No videos yet.</div>`;
    return;
  }
  wrap.innerHTML = snaps.docs.map(docu => {
    const d = docu.data();
    return `
      <div class="video-card">
        <iframe src="${escapeHtml(d.embedUrl || '')}" title="${escapeHtml(d.title || 'Video')}" allowfullscreen></iframe>
        <div class="cap">${escapeHtml(d.title || '')}</div>
      </div>
    `;
  }).join("");
}

async function init() {
  $("year").textContent = new Date().getFullYear();
  try {
    await Promise.all([loadHome(), loadAbout(), loadContact(), loadEditorial(), loadGallery(), loadVideos()]);
  } catch (err) {
    console.error(err);
  }
}

init();
