import { getCollectionData, getPublishedNews } from './data-service.js';
import { renderHeaderFooter } from './site-common.js';
import { escapeHtml, formatDate, qs } from './utils.js';

function sortItems(items, sortBy) {
  const sorted = [...items];
  if (sortBy === 'oldest') return sorted.sort((a, b) => Number(a.createdAt || 0) - Number(b.createdAt || 0));
  if (sortBy === 'title_asc') return sorted.sort((a, b) => String(a.title || '').localeCompare(String(b.title || '')));
  if (sortBy === 'title_desc') return sorted.sort((a, b) => String(b.title || '').localeCompare(String(a.title || '')));
  return sorted.sort((a, b) => Number(b.createdAt || 0) - Number(a.createdAt || 0));
}

async function init() {
  await renderHeaderFooter();
  const slug = qs('slug');
  const query = (qs('q') || '').trim().toLowerCase();
  const categories = await getCollectionData('categories');
  const category = categories.find(c => c.slug === slug);
  const allNews = await getPublishedNews();
  const baseNews = allNews.filter(item => !slug || String(item.category || '').toLowerCase() === String(category?.name || '').toLowerCase());
  const relatedCategories = categories.filter(item => item.slug !== slug).slice(0, 8);

  const searchInput = document.getElementById('categorySearchInput');
  const sortFilter = document.getElementById('categorySortFilter');
  const summary = document.getElementById('categoryResultSummary');
  searchInput.value = query;

  document.getElementById('categoryTitle').textContent = category?.name || 'Category';
  document.getElementById('categoryDescription').textContent = category?.description || 'Browse category news and updates.';
  document.getElementById('relatedCategories').innerHTML = relatedCategories.map(item => `
    <a class="category-chip" href="category.html?slug=${encodeURIComponent(item.slug)}">${escapeHtml(item.name || '')}</a>
  `).join('') || '<p class="empty-state">No other categories available yet.</p>';

  const renderFilteredNews = () => {
    const term = searchInput.value.trim().toLowerCase();
    const filtered = baseNews.filter(item => {
      if (!term) return true;
      return [item.title, item.summary, item.content, item.author].some(value => String(value || '').toLowerCase().includes(term));
    });
    const sorted = sortItems(filtered, sortFilter.value);
    summary.textContent = sorted.length
      ? `${sorted.length} story${sorted.length > 1 ? 'ies' : ''} found in this category.`
      : 'No stories matched your search in this category.';
    document.getElementById('categoryGrid').innerHTML = sorted.map(item => `
      <article class="news-card wide">
        <a href="article.html?slug=${encodeURIComponent(item.slug)}" class="thumb-link"><img src="${escapeHtml(item.coverImage || 'assets/img/reference-poster.jpg')}" alt="${escapeHtml(item.title)}"></a>
        <div class="news-card-body">
          <div class="news-meta"><span>${escapeHtml(item.category || 'News')}</span><span>${formatDate(item.createdAt)}</span></div>
          <h3><a href="article.html?slug=${encodeURIComponent(item.slug)}">${escapeHtml(item.title)}</a></h3>
          <p>${escapeHtml(item.summary || '')}</p>
        </div>
      </article>
    `).join('') || '<p class="empty-state">No news in this category yet.</p>';
  };

  document.getElementById('categorySearchForm').addEventListener('submit', (e) => {
    e.preventDefault();
    renderFilteredNews();
  });

  document.getElementById('categoryClearBtn').addEventListener('click', () => {
    searchInput.value = '';
    sortFilter.value = 'newest';
    renderFilteredNews();
  });

  renderFilteredNews();
}
init();
