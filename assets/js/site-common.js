import { getCollectionData, getSiteDoc } from './data-service.js';
import { escapeHtml } from './utils.js';

function buildNavItems(categories) {
  const categoryTarget = categories?.[0]?.slug
    ? `category.html?slug=${encodeURIComponent(categories[0].slug)}`
    : 'index.html#categories-section';
  return [
    { label: 'Home', href: 'index.html' },
    { label: 'Live Updates', href: 'index.html#live-newsroom' },
    { label: 'News', href: 'news.html' },
    { label: 'Categories', href: categoryTarget },
    { label: 'Gallery', href: 'gallery.html' },
    { label: 'Videos', href: 'videos.html' },
    { label: 'About', href: 'about.html' },
    { label: 'Contact', href: 'contact.html' }
  ];
}

function normalizeCurrentPage() {
  const file = location.pathname.split('/').pop() || 'index.html';
  return file.toLowerCase();
}

function isNavItemActive(item) {
  const currentPage = normalizeCurrentPage();
  const currentHash = location.hash || '';
  if (item.href.startsWith('index.html#')) {
    return currentPage === 'index.html' && currentHash === item.href.replace('index.html', '');
  }
  const itemPage = item.href.split('?')[0].toLowerCase();
  if (itemPage === 'category.html') {
    return currentPage === 'category.html';
  }
  return currentPage === itemPage;
}

function attachNavHandlers(nav) {
  const toggle = nav.querySelector('[data-nav-toggle]');
  const panel = nav.querySelector('[data-nav-panel]');
  if (!toggle || !panel) return;
  toggle.addEventListener('click', () => {
    const next = !panel.classList.contains('show');
    panel.classList.toggle('show', next);
    toggle.setAttribute('aria-expanded', String(next));
  });
  panel.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => panel.classList.remove('show'));
  });
}

export async function renderHeaderFooter() {
  const home = await getSiteDoc('home');
  const categories = await getCollectionData('categories');
  const nav = document.getElementById('mainNav');
  if (nav) {
    const items = buildNavItems(categories);
    nav.innerHTML = `
      <div class="menu-shell">
        <div class="menu-brand">Sections</div>
        <button class="menu-toggle" type="button" aria-label="Open menu" aria-expanded="false" data-nav-toggle>☰</button>
        <div class="menu-links" data-nav-panel>
          ${items.map(item => `<a class="${isNavItemActive(item) ? 'active' : ''}" href="${item.href}">${escapeHtml(item.label)}</a>`).join('')}
        </div>
      </div>
    `;
    attachNavHandlers(nav);
  }
  document.querySelectorAll('[data-site-title]').forEach(el => { el.textContent = home.title || ''; el.hidden = true; });
  document.querySelectorAll('[data-site-subtitle]').forEach(el => el.textContent = home.subtitle || 'Department of Mass Communication and Journalism');
  document.querySelectorAll('[data-site-slogan]').forEach(el => el.textContent = home.slogan || 'INFORM. INSPIRE. INFLUENCE.');
  const headerLogo = String(home.headerLogoImage || '').trim();
  document.querySelectorAll('[data-site-title-image]').forEach(img => {
    const titleEl = img.parentElement?.querySelector('[data-site-title]');
    if (titleEl) titleEl.hidden = true;
    img.onerror = () => {
      img.hidden = true;
      img.removeAttribute('src');
    };
    if (headerLogo) {
      img.src = headerLogo;
      img.hidden = false;
    } else {
      img.hidden = true;
      img.removeAttribute('src');
    }
  });
  const breaking = document.getElementById('breakingBar');
  if (breaking) breaking.textContent = home.breakingText || 'Student newsroom updates will appear here.';
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
  const today = document.getElementById('todayDate');
  if (today) today.textContent = new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
}
