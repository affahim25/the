import { db, isFirebaseConfigured } from './firebase-init.js';
import { mockData } from './mock-data.js';
import { slugify } from './utils.js';
import { collection, doc, getDoc, getDocs, setDoc, addDoc, deleteDoc, query, orderBy, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

const LOCAL_KEY = 'daily-anirban-data-v1';
const clone = (obj) => JSON.parse(JSON.stringify(obj));

function normalizeNews(items = []) {
  return items.map(item => ({
    ...item,
    slug: item.slug || slugify(item.title || 'news-item'),
    createdAt: item.createdAt || Date.now(),
    updatedAt: item.updatedAt || Date.now(),
    status: item.status || 'published'
  }));
}

function seedLocalData() {
  const existing = localStorage.getItem(LOCAL_KEY);
  if (existing) return JSON.parse(existing);
  const seeded = clone(mockData);
  seeded.news = normalizeNews(seeded.news);
  localStorage.setItem(LOCAL_KEY, JSON.stringify(seeded));
  return seeded;
}
function getLocalData() { return seedLocalData(); }
function saveLocalData(data) { localStorage.setItem(LOCAL_KEY, JSON.stringify(data)); }
function sortByOrder(items = []) { return [...items].sort((a, b) => (a.order ?? 999) - (b.order ?? 999)); }
function sortByDateDesc(items = []) { return [...items].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)); }

async function getSiteDocLocal(docId) {
  const data = getLocalData();
  return clone(data.site?.[docId] || {});
}
async function setSiteDocLocal(docId, payload) {
  const data = getLocalData();
  data.site = data.site || {};
  data.site[docId] = { ...(data.site[docId] || {}), ...payload };
  saveLocalData(data);
}
async function getCollectionLocal(name) {
  const data = getLocalData();
  const list = clone(data[name] || []);
  if (['news', 'gallery', 'videos', 'notices'].includes(name)) return sortByDateDesc(list);
  if (['categories', 'editorial_members', 'live_updates'].includes(name)) return sortByOrder(list);
  return list;
}
async function saveItemLocal(name, item) {
  const data = getLocalData();
  const arr = data[name] || [];
  const id = item.id || `${name}-${Date.now()}`;
  const normalized = { ...item, id, createdAt: item.createdAt || Date.now(), updatedAt: Date.now() };
  if (name === 'news') normalized.slug = item.slug || slugify(item.title || 'news-item');
  const idx = arr.findIndex(x => x.id === id);
  if (idx >= 0) arr[idx] = { ...arr[idx], ...normalized };
  else arr.push(normalized);
  data[name] = arr;
  saveLocalData(data);
  return normalized;
}
async function deleteItemLocal(name, id) {
  const data = getLocalData();
  data[name] = (data[name] || []).filter(x => x.id !== id);
  saveLocalData(data);
}

async function getSiteDocRemote(docId) {
  const snap = await getDoc(doc(db, 'site', docId));
  return snap.exists() ? { id: snap.id, ...snap.data() } : {};
}
async function setSiteDocRemote(docId, payload) {
  await setDoc(doc(db, 'site', docId), { ...payload, updatedAt: serverTimestamp() }, { merge: true });
}
async function getCollectionRemote(name) {
  const key = (name === 'editorial_members' || name === 'categories' || name === 'live_updates') ? 'order' : 'createdAt';
  const dir = (name === 'editorial_members' || name === 'categories' || name === 'live_updates') ? 'asc' : 'desc';
  const q = query(collection(db, name), orderBy(key, dir));
  const snaps = await getDocs(q);
  return snaps.docs.map(d => ({ id: d.id, ...d.data() }));
}
async function saveItemRemote(name, item) {
  const payload = { ...item, updatedAt: serverTimestamp() };
  if (name === 'news') payload.slug = item.slug || slugify(item.title || 'news-item');
  if (!item.createdAt) payload.createdAt = serverTimestamp();
  if (item.id) {
    const { id, ...rest } = payload;
    await setDoc(doc(db, name, item.id), rest, { merge: true });
    return { id: item.id, ...rest };
  }
  const { id, ...rest } = payload;
  const ref = await addDoc(collection(db, name), rest);
  return { id: ref.id, ...rest };
}
async function deleteItemRemote(name, id) { await deleteDoc(doc(db, name, id)); }

export async function getSiteDoc(docId) { return isFirebaseConfigured ? getSiteDocRemote(docId) : getSiteDocLocal(docId); }
export async function setSiteDoc(docId, payload) { return isFirebaseConfigured ? setSiteDocRemote(docId, payload) : setSiteDocLocal(docId, payload); }
export async function getCollectionData(name) { return isFirebaseConfigured ? getCollectionRemote(name) : getCollectionLocal(name); }
export async function saveCollectionItem(name, item) { return isFirebaseConfigured ? saveItemRemote(name, item) : saveItemLocal(name, item); }
export async function deleteCollectionItem(name, id) { return isFirebaseConfigured ? deleteItemRemote(name, id) : deleteItemLocal(name, id); }
export async function getPublishedNews() {
  const items = await getCollectionData('news');
  return items.filter(x => (x.status || 'published') === 'published');
}
export async function getNewsBySlug(slug) {
  const items = await getPublishedNews();
  return items.find(x => x.slug === slug) || null;
}
export async function searchNews(term = '') {
  const q = term.trim().toLowerCase();
  const items = await getPublishedNews();
  if (!q) return items;
  return items.filter(item => [item.title, item.summary, item.content, item.category, item.author].some(v => String(v || '').toLowerCase().includes(q)));
}
export function resetDemoData() {
  localStorage.removeItem(LOCAL_KEY);
  seedLocalData();
}
seedLocalData();
