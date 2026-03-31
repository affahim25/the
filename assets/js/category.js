import { getCollectionData, getPublishedNews } from './data-service.js';
import { renderHeaderFooter } from './site-common.js';
import { escapeHtml, formatDate, qs } from './utils.js';

async function init() {
  await renderHeaderFooter();
  const slug = qs('slug');
  const categories = await getCollectionData('categories');
  const category = categories.find(c => c.slug === slug);
  const news = (await getPublishedNews()).filter(item => !slug || item.category?.toLowerCase() === category?.name?.toLowerCase());
  document.getElementById('categoryTitle').textContent = category?.name || 'Category';
  document.getElementById('categoryDescription').textContent = category?.description || 'Browse category news and updates.';
  document.getElementById('categoryGrid').innerHTML = news.map(item => `
    <article class="news-card wide">
      <a href="article.html?slug=${encodeURIComponent(item.slug)}" class="thumb-link"><img src="${escapeHtml(item.coverImage || 'assets/img/reference-poster.jpg')}" alt="${escapeHtml(item.title)}"></a>
      <div class="news-card-body">
        <div class="news-meta"><span>${escapeHtml(item.category || 'News')}</span><span>${formatDate(item.createdAt)}</span></div>
        <h3><a href="article.html?slug=${encodeURIComponent(item.slug)}">${escapeHtml(item.title)}</a></h3>
        <p>${escapeHtml(item.summary || '')}</p>
      </div>
    </article>
  `).join('') || '<p class="empty-state">No news in this category yet.</p>';
}
init();
