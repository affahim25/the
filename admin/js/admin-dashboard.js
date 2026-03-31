import { auth, isFirebaseConfigured } from '../../assets/js/firebase-init.js';
import { getCollectionData, getSiteDoc, setSiteDoc, saveCollectionItem, deleteCollectionItem, resetDemoData } from '../../assets/js/data-service.js';
import { $, embedFromUrl, escapeHtml, formatDate, slugify } from '../../assets/js/utils.js';
import { hasCloudinaryConfig, uploadImageToCloudinary } from '../../assets/js/cloudinary.js';
import { signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";

function showStatus(msg) {
  const el = $('status');
  el.style.display = 'block';
  el.innerHTML = escapeHtml(msg);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function requireAccess() {
  if (isFirebaseConfigured && auth) onAuthStateChanged(auth, user => { if (!user) location.href = 'login.html'; });
  else if (localStorage.getItem('demo-admin-session') !== '1') location.href = 'login.html';
}
requireAccess();

const state = { categories: [], news: [], members: [], gallery: [], videos: [], notices: [], live_updates: [] };

async function fileToDataUrl(file) {
  return await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Image file could not be read.'));
    reader.readAsDataURL(file);
  });
}

function bindImageUpload(fileInputId, targetInputId) {
  const fileInput = $(fileInputId);
  const targetInput = $(targetInputId);
  if (!fileInput || !targetInput) return;
  fileInput.addEventListener('change', async () => {
    const file = fileInput.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showStatus('Please choose an image file.');
      fileInput.value = '';
      return;
    }
    if (file.size > 1024 * 1024 * 1.8) {
      showStatus('Logo image should be under about 1.8MB for smooth saving.');
      fileInput.value = '';
      return;
    }
    targetInput.value = await fileToDataUrl(file);
    showStatus(`${file.name} was added to the field. Click Save Home Content to store it.`);
  });
}

function setOverview() {
  $('totalNews').textContent = state.news.length;
  $('totalCategories').textContent = state.categories.length;
  $('totalMembers').textContent = state.members.length;
  $('totalGallery').textContent = state.gallery.length;
  $('totalVideos').textContent = state.videos.length;
  $('totalNotices').textContent = state.notices.length;
}

function fillSelects() {
  $('news_category').innerHTML = state.categories.map(c => `<option value="${escapeHtml(c.name)}">${escapeHtml(c.name)}</option>`).join('');
}

function bindHomeForm(home) {
  ['title','subtitle','slogan','breakingText','headerLogoImage','leftTitle','centerTitle','centerLogoImage','leftText','centerText','rightTitle','groupImage','legacyImage','rightText'].forEach(key => {
    const el = $('home_' + key);
    if (el) el.value = home[key] || '';
  });
  ['home_headerLogoUpload','home_centerLogoUpload'].forEach(id => {
    const input = $(id);
    if (input) input.value = '';
  });
}

function bindAboutForm(about) {
  $('about_history').value = about.history || '';
  $('about_mission').value = about.mission || '';
  $('about_vision').value = about.vision || '';
}

function bindContactForm(contact) {
  $('contact_email').value = contact.email || '';
  $('contact_phone').value = contact.phone || '';
  $('contact_address').value = contact.address || '';
  $('contact_facebook').value = contact.facebook || '';
  $('contact_mapEmbed').value = contact.mapEmbed || '';
}

function renderCategoriesTable() {
  $('categoriesTable').innerHTML = state.categories.map(item => `<tr><td>${escapeHtml(item.name || '')}</td><td>${escapeHtml(item.slug || '')}</td><td>${escapeHtml(String(item.order || ''))}</td><td><button data-edit-category="${item.id}">Edit</button> <button class="alt" data-delete-category="${item.id}">Delete</button></td></tr>`).join('');
}
function renderNewsTable() {
  $('newsTable').innerHTML = state.news.map(item => `<tr><td>${escapeHtml(item.title || '')}<br><small>${formatDate(item.createdAt)}</small></td><td>${escapeHtml(item.category || '')}</td><td>${escapeHtml(item.status || '')}</td><td><button data-edit-news="${item.id}">Edit</button> <button class="alt" data-delete-news="${item.id}">Delete</button></td></tr>`).join('');
}
function renderMembersTable() {
  $('membersTable').innerHTML = state.members.map(item => `<tr><td>${escapeHtml(item.name || '')}</td><td>${escapeHtml(item.role || '')}</td><td>${escapeHtml(String(item.order || ''))}</td><td><button data-edit-member="${item.id}">Edit</button> <button class="alt" data-delete-member="${item.id}">Delete</button></td></tr>`).join('');
}
function renderGalleryTable() {
  $('galleryTable').innerHTML = state.gallery.map(item => `<tr><td>${escapeHtml(item.title || '')}</td><td><img class="preview-thumb" src="${escapeHtml(item.imageUrl || '')}" alt="${escapeHtml(item.title || '')}"></td><td><button data-edit-gallery="${item.id}">Edit</button> <button class="alt" data-delete-gallery="${item.id}">Delete</button></td></tr>`).join('');
}
function renderVideosTable() {
  $('videosTable').innerHTML = state.videos.map(item => `<tr><td>${escapeHtml(item.title || '')}</td><td>${escapeHtml(item.platform || '')}</td><td><button data-edit-video="${item.id}">Edit</button> <button class="alt" data-delete-video="${item.id}">Delete</button></td></tr>`).join('');
}
function renderNoticesTable() {
  $('noticesTable').innerHTML = state.notices.map(item => `<tr><td>${escapeHtml(item.title || '')}</td><td>${escapeHtml(item.priority || '')}</td><td><button data-edit-notice="${item.id}">Edit</button> <button class="alt" data-delete-notice="${item.id}">Delete</button></td></tr>`).join('');
}
function renderLiveUpdatesTable() {
  $('liveUpdatesTable').innerHTML = state.live_updates.map(item => `<tr><td>${escapeHtml(item.headline || '')}<br><small>${formatDate(item.createdAt)}</small></td><td>${escapeHtml(item.tag || '')}</td><td>${escapeHtml(item.status || '')}</td><td><button data-edit-live="${item.id}">Edit</button> <button class="alt" data-delete-live="${item.id}">Delete</button></td></tr>`).join('');
}

function fillForm(prefix, item, keys) {
  keys.forEach(key => {
    const el = $(`${prefix}_${key}`);
    if (el) el.value = item[key] ?? '';
  });
}
function resetForm(prefix, keys) {
  keys.forEach(key => {
    const el = $(`${prefix}_${key}`);
    if (el) el.value = '';
  });
}

async function reload() {
  const [home, about, contact, categories, news, members, gallery, videos, notices, liveUpdates] = await Promise.all([
    getSiteDoc('home'),
    getSiteDoc('about'),
    getSiteDoc('contact'),
    getCollectionData('categories'),
    getCollectionData('news'),
    getCollectionData('editorial_members'),
    getCollectionData('gallery'),
    getCollectionData('videos'),
    getCollectionData('notices'),
    getCollectionData('live_updates')
  ]);

  state.categories = categories;
  state.news = news;
  state.members = members;
  state.gallery = gallery;
  state.videos = videos;
  state.notices = notices;
  state.live_updates = liveUpdates;

  setOverview();
  bindHomeForm(home);
  bindAboutForm(about);
  bindContactForm(contact);
  fillSelects();
  renderCategoriesTable();
  renderNewsTable();
  renderMembersTable();
  renderGalleryTable();
  renderVideosTable();
  renderNoticesTable();
  renderLiveUpdatesTable();
}

$('homeForm').addEventListener('submit', async e => {
  e.preventDefault();
  await setSiteDoc('home', {
    title: $('home_title').value,
    subtitle: $('home_subtitle').value,
    slogan: $('home_slogan').value,
    breakingText: $('home_breakingText').value,
    headerLogoImage: $('home_headerLogoImage').value.trim(),
    leftTitle: $('home_leftTitle').value,
    leftText: $('home_leftText').value,
    centerTitle: $('home_centerTitle').value,
    centerLogoImage: $('home_centerLogoImage').value.trim(),
    centerText: $('home_centerText').value,
    rightTitle: $('home_rightTitle').value,
    rightText: $('home_rightText').value,
    groupImage: $('home_groupImage').value,
    legacyImage: $('home_legacyImage').value
  });
  showStatus('Home content saved.');
});
$('aboutForm').addEventListener('submit', async e => {
  e.preventDefault();
  await setSiteDoc('about', { history: $('about_history').value, mission: $('about_mission').value, vision: $('about_vision').value });
  showStatus('About content saved.');
});
$('contactForm').addEventListener('submit', async e => {
  e.preventDefault();
  await setSiteDoc('contact', { email: $('contact_email').value, phone: $('contact_phone').value, address: $('contact_address').value, facebook: $('contact_facebook').value, mapEmbed: $('contact_mapEmbed').value });
  showStatus('Contact content saved.');
});
$('categoryForm').addEventListener('submit', async e => {
  e.preventDefault();
  await saveCollectionItem('categories', { id: $('category_id').value || undefined, name: $('category_name').value, slug: $('category_slug').value || slugify($('category_name').value), order: Number($('category_order').value || 1), description: $('category_description').value });
  resetForm('category', ['id','name','slug','description']);
  $('category_order').value = 1;
  await reload();
  showStatus('Category saved.');
});
$('newsForm').addEventListener('submit', async e => {
  e.preventDefault();
  await saveCollectionItem('news', { id: $('news_id').value || undefined, title: $('news_title').value, slug: $('news_slug').value || slugify($('news_title').value), author: $('news_author').value, category: $('news_category').value, coverImage: $('news_coverImage').value, status: $('news_status').value, featured: $('news_featured').value === 'true', embedUrl: embedFromUrl($('news_embedUrl').value), summary: $('news_summary').value, content: $('news_content').value });
  resetForm('news', ['id','title','slug','coverImage','embedUrl','summary','content']);
  $('news_author').value = 'News Desk';
  $('news_status').value = 'published';
  $('news_featured').value = 'false';
  await reload();
  showStatus('News saved.');
});
$('liveUpdateForm').addEventListener('submit', async e => {
  e.preventDefault();
  await saveCollectionItem('live_updates', { id: $('live_id').value || undefined, headline: $('live_headline').value, tag: $('live_tag').value, order: Number($('live_order').value || 1), status: $('live_status').value, body: $('live_body').value });
  resetForm('live', ['id','headline','tag','body']);
  $('live_order').value = 1;
  $('live_status').value = 'published';
  $('live_tag').value = 'Live';
  await reload();
  showStatus('Live update saved.');
});
$('memberForm').addEventListener('submit', async e => {
  e.preventDefault();
  await saveCollectionItem('editorial_members', { id: $('member_id').value || undefined, name: $('member_name').value, role: $('member_role').value, order: Number($('member_order').value || 1), imageUrl: $('member_imageUrl').value });
  resetForm('member', ['id','name','role','imageUrl']);
  $('member_order').value = 1;
  await reload();
  showStatus('Member saved.');
});
$('galleryForm').addEventListener('submit', async e => {
  e.preventDefault();
  await saveCollectionItem('gallery', { id: $('gallery_id').value || undefined, title: $('gallery_title').value, imageUrl: $('gallery_imageUrl').value });
  resetForm('gallery', ['id','title','imageUrl']);
  await reload();
  showStatus('Gallery item saved.');
});
$('videoForm').addEventListener('submit', async e => {
  e.preventDefault();
  await saveCollectionItem('videos', { id: $('video_id').value || undefined, title: $('video_title').value, platform: $('video_platform').value, embedUrl: embedFromUrl($('video_embedUrl').value) });
  resetForm('video', ['id','title','embedUrl']);
  $('video_platform').value = 'youtube';
  await reload();
  showStatus('Video saved.');
});
$('noticeForm').addEventListener('submit', async e => {
  e.preventDefault();
  await saveCollectionItem('notices', { id: $('notice_id').value || undefined, title: $('notice_title').value, priority: $('notice_priority').value, body: $('notice_body').value });
  resetForm('notice', ['id','title','body']);
  $('notice_priority').value = 'normal';
  await reload();
  showStatus('Notice saved.');
});

document.addEventListener('click', async e => {
  const t = e.target;
  const specs = [
    ['category','categories','categories',['id','name','slug','order','description']],
    ['news','news','news',['id','title','slug','author','category','coverImage','status','featured','embedUrl','summary','content']],
    ['live','live_updates','live_updates',['id','headline','tag','order','status','body']],
    ['member','members','editorial_members',['id','name','role','order','imageUrl']],
    ['gallery','gallery','gallery',['id','title','imageUrl']],
    ['video','videos','videos',['id','title','platform','embedUrl']],
    ['notice','notices','notices',['id','title','priority','body']]
  ];

  for (const [prefix, stateKey, collectionName, keys] of specs) {
    const editId = t.getAttribute(`data-edit-${prefix}`);
    if (editId) {
      const item = state[stateKey].find(x => x.id === editId);
      if (!item) return;
      fillForm(prefix, item, keys);
      if (prefix === 'news') {
        $('news_category').value = item.category || '';
        $('news_status').value = item.status || 'published';
        $('news_featured').value = String(!!item.featured);
      }
      if (prefix === 'video') $('video_platform').value = item.platform || 'youtube';
      if (prefix === 'notice') $('notice_priority').value = item.priority || 'normal';
      if (prefix === 'live') $('live_status').value = item.status || 'published';
      return;
    }

    const deleteId = t.getAttribute(`data-delete-${prefix}`);
    if (deleteId) {
      if (!confirm('Delete this item?')) return;
      await deleteCollectionItem(collectionName, deleteId);
      await reload();
      showStatus('Item deleted.');
      return;
    }
  }
});

async function runCloudinaryUpload(targetId, folder) {
  if (!hasCloudinaryConfig()) {
    showStatus('Cloudinary is not configured yet. Update assets/js/firebase-config.js first.');
    return;
  }
  const picker = document.createElement('input');
  picker.type = 'file';
  picker.accept = 'image/*';
  picker.addEventListener('change', async () => {
    const file = picker.files?.[0];
    if (!file) return;
    try {
      showStatus(`Uploading ${file.name} to Cloudinary...`);
      const result = await uploadImageToCloudinary(file, folder);
      const input = $(targetId);
      if (input) input.value = result.secure_url;
      showStatus('Upload complete. The secure URL was added to the field. Save the form to keep it.');
    } catch (err) {
      showStatus(err.message || 'Upload failed.');
    }
  });
  picker.click();
}

document.querySelectorAll('.upload-btn').forEach(btn => {
  btn.addEventListener('click', () => runCloudinaryUpload(btn.dataset.uploadTarget, btn.dataset.uploadFolder || 'uploads'));
});

$('logoutBtn').addEventListener('click', async e => {
  e.preventDefault();
  if (isFirebaseConfigured && auth) await signOut(auth);
  localStorage.removeItem('demo-admin-session');
  location.href = 'login.html';
});
$('resetDemoBtn').addEventListener('click', e => {
  e.preventDefault();
  if (!confirm('Reset local demo data?')) return;
  resetDemoData();
  reload();
  showStatus('Demo data reset complete.');
});

bindImageUpload('home_headerLogoUpload', 'home_headerLogoImage');
bindImageUpload('home_centerLogoUpload', 'home_centerLogoImage');

if (!hasCloudinaryConfig()) {
  showStatus('Cloudinary is not configured yet. Add your cloud name and unsigned upload preset in assets/js/firebase-config.js to enable one-click uploads.');
}

reload().catch(err => showStatus(err.message || 'Dashboard failed to load.'));
