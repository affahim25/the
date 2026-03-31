import { getPublishedNews, getNewsBySlug } from './data-service.js';
import { renderHeaderFooter } from './site-common.js';
import { escapeHtml, formatDate, qs, textToParagraphs } from './utils.js';

async function init() {
  await renderHeaderFooter();
  const slug = qs('slug');
  const article = await getNewsBySlug(slug);
  const wrap = document.getElementById('articleWrap');
  if (!article) {
    wrap.innerHTML = '<h2>Article not found</h2><p>The requested article is not available.</p>';
    return;
  }
  document.title = `${article.title} | The Daily Anirban`;
  wrap.innerHTML = `
    <div class="article-head">
      <div class="news-meta"><span>${escapeHtml(article.category || 'News')}</span><span>${formatDate(article.createdAt)}</span></div>
      <h1>${escapeHtml(article.title)}</h1>
      <p class="article-byline">By ${escapeHtml(article.author || 'News Desk')}</p>
    </div>
    <img class="article-cover" src="${escapeHtml(article.coverImage || 'assets/img/reference-poster.jpg')}" alt="${escapeHtml(article.title)}">
    <div class="article-body">${textToParagraphs(article.content || '')}</div>
    ${article.embedUrl ? `<div class="embed-box"><iframe src="${escapeHtml(article.embedUrl)}" title="${escapeHtml(article.title)}" allowfullscreen></iframe></div>` : ''}
  `;
  const related = (await getPublishedNews()).filter(x => x.slug !== slug).slice(0, 3);
  document.getElementById('relatedNews').innerHTML = related.map(item => `
    <article class="mini-card">
      <img src="${escapeHtml(item.coverImage || 'assets/img/reference-poster.jpg')}" alt="${escapeHtml(item.title)}">
      <div>
        <div class="news-meta"><span>${escapeHtml(item.category || 'News')}</span><span>${formatDate(item.createdAt)}</span></div>
        <h4><a href="article.html?slug=${encodeURIComponent(item.slug)}">${escapeHtml(item.title)}</a></h4>
      </div>
    </article>
  `).join('');
}
init();
