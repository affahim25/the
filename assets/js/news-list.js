import { getCollectionData, searchNews } from './data-service.js';
import { renderHeaderFooter } from './site-common.js';
import { escapeHtml, formatDate, qs } from './utils.js';

const PAGE_SIZE = 6;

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

function sortItems(items, sortBy) {
  const sorted = [...items];
  if (sortBy === 'oldest') return sorted.sort((a, b) => Number(a.createdAt || 0) - Number(b.createdAt || 0));
  if (sortBy === 'title_asc') return sorted.sort((a, b) => String(a.title || '').localeCompare(String(b.title || '')));
  if (sortBy === 'title_desc') return sorted.sort((a, b) => String(b.title || '').localeCompare(String(a.title || '')));
  return sorted.sort((a, b) => Number(b.createdAt || 0) - Number(a.createdAt || 0));
}

function renderPagination(totalItems, currentPage) {
  const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
  const wrap = document.getElementById('newsPagination');
  if (totalItems <= PAGE_SIZE) {
    wrap.innerHTML = '';
    return;
  }
  const prevDisabled = currentPage <= 1 ? 'disabled' : '';
  const nextDisabled = currentPage >= totalPages ? 'disabled' : '';
  wrap.innerHTML = `
    <button type="button" class="alt" data-page="${currentPage - 1}" ${prevDisabled}>Previous</button>
    <span class="pagination-label">Page ${currentPage} of ${totalPages}</span>
    <button type="button" class="alt" data-page="${currentPage + 1}" ${nextDisabled}>Next</button>
  `;
}

async function init() {
  await renderHeaderFooter();
  const categories = await getCollectionData('categories');
  const searchTerm = qs('q') || '';
  const state = { page: 1 };
  let results = await searchNews(searchTerm);
  document.getElementById('searchInput').value = searchTerm;
  document.getElementById('categoryFilter').innerHTML = '<option value="">All categories</option>' + categories.map(c => `<option value="${escapeHtml(c.name)}">${escapeHtml(c.name)}</option>`).join('');

  const resultSummary = document.getElementById('resultSummary');
  const categoryFilter = document.getElementById('categoryFilter');
  const sortFilter = document.getElementById('sortFilter');

  const applyFilters = async (resetPage = false) => {
    if (resetPage) state.page = 1;
    const term = document.getElementById('searchInput').value.trim();
    const cat = categoryFilter.value;
    const sortBy = sortFilter.value;
    results = await searchNews(term);
    if (cat) results = results.filter(x => String(x.category || '').toLowerCase() === cat.toLowerCase());
    results = sortItems(results, sortBy);
    const totalItems = results.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
    if (state.page > totalPages) state.page = totalPages;
    const startIndex = (state.page - 1) * PAGE_SIZE;
    const pagedItems = results.slice(startIndex, startIndex + PAGE_SIZE);
    renderCards(pagedItems);
    renderPagination(totalItems, state.page);
    resultSummary.textContent = totalItems
      ? `Showing ${startIndex + 1}-${Math.min(startIndex + PAGE_SIZE, totalItems)} of ${totalItems} stories`
      : 'No stories matched your current filters.';
  };

  document.getElementById('newsSearchForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    await applyFilters(true);
  });

  document.getElementById('clearFiltersBtn').addEventListener('click', async () => {
    document.getElementById('searchInput').value = '';
    categoryFilter.value = '';
    sortFilter.value = 'newest';
    await applyFilters(true);
  });

  document.getElementById('newsPagination').addEventListener('click', async (e) => {
    const btn = e.target.closest('button[data-page]');
    if (!btn) return;
    const page = Number(btn.dataset.page);
    if (Number.isNaN(page) || page < 1) return;
    state.page = page;
    await applyFilters();
  });

  await applyFilters(true);
}
init();
