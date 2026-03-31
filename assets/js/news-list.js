import { getCollectionData, searchNews } from './data-service.js';
import { renderHeaderFooter } from './site-common.js';
import { escapeHtml, formatDate, qs } from './utils.js';

function renderCards(items) {
  const wrap = document.getElementById('newsGrid');
  if (!items.length) { wrap.innerHTML = '<p class="empty-state">No news found.</p>'; return; }
  wrap.innerHTML = items.map(item => `
    <article class="news-card wide">
      <a href="article.html?slug=${encodeURIComponent(item.slug)}" class="thumb-link"><img src="${escapeHtml(item.coverImage || 'assets/img/reference-poster.jpg')}" alt="${escapeHtml(item.title)}"></a>
      <div class="news-card-body">
        <div class="news-meta"><span>${escapeHtml(item.category || 'News')}</span><span>${formatDate(item.createdAt)}</span></div>
        <h3><a href="article.html?slug=${encodeURIComponent(item.slug)}">${escapeHtml(item.title)}</a></h3>
        <p>${escapeHtml(item.summary || '')}</p>
      </div>
    </article>
  `).join('');
}

async function init() {
  await renderHeaderFooter();
  const categories = await getCollectionData('categories');
  const searchTerm = qs('q') || '';
  const results = await searchNews(searchTerm);
  document.getElementById('searchInput').value = searchTerm;
  document.getElementById('categoryFilter').innerHTML = '<option value="">All categories</option>' + categories.map(c => `<option value="${escapeHtml(c.name)}">${escapeHtml(c.name)}</option>`).join('');
  renderCards(results);
  document.getElementById('newsSearchForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const term = document.getElementById('searchInput').value.trim();
    const cat = document.getElementById('categoryFilter').value;
    let items = await searchNews(term);
    if (cat) items = items.filter(x => x.category === cat);
    renderCards(items);
  });
}
init();
