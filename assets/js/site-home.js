import { getCollectionData, getPublishedNews, getSiteDoc } from './data-service.js';
import { renderHeaderFooter } from './site-common.js';
import { escapeHtml, formatDate } from './utils.js';

function newsCard(item) {
  return `
    <article class="news-card">
      <a href="article.html?slug=${encodeURIComponent(item.slug)}" class="thumb-link">
        <img src="${escapeHtml(item.coverImage || 'assets/img/reference-poster.jpg')}" alt="${escapeHtml(item.title)}" />
      </a>
      <div class="news-card-body">
        <div class="news-meta"><span>${escapeHtml(item.category || 'News')}</span><span>${formatDate(item.createdAt)}</span></div>
        <h3><a href="article.html?slug=${encodeURIComponent(item.slug)}">${escapeHtml(item.title)}</a></h3>
        <p>${escapeHtml(item.summary || '')}</p>
      </div>
    </article>
  `;
}

function compactStory(item, index) {
  return `
    <article class="story-compact">
      <span class="story-rank">${String(index + 1).padStart(2, '0')}</span>
      <div>
        <div class="story-meta">${escapeHtml(item.category || 'News')} • ${formatDate(item.createdAt)}</div>
        <h3><a href="article.html?slug=${encodeURIComponent(item.slug)}">${escapeHtml(item.title)}</a></h3>
      </div>
    </article>
  `;
}

async function init() {
  await renderHeaderFooter();
  const [home, about, members, gallery, notices, news, categories, liveUpdates] = await Promise.all([
    getSiteDoc('home'),
    getSiteDoc('about'),
    getCollectionData('editorial_members'),
    getCollectionData('gallery'),
    getCollectionData('notices'),
    getPublishedNews(),
    getCollectionData('categories'),
    getCollectionData('live_updates')
  ]);

  const sortedNews = [...news].sort((a, b) => Number(b.createdAt || 0) - Number(a.createdAt || 0));
  const featured = sortedNews.find(x => x.featured) || sortedNews[0];
  const trending = sortedNews.slice(0, 4);
  const editorsPick = sortedNews.filter(x => x.featured).slice(0, 4);
  const categoriesSorted = [...categories].sort((a, b) => Number(a.order || 0) - Number(b.order || 0));
  const publishedLive = [...liveUpdates]
    .filter(item => (item.status || 'published') === 'published')
    .sort((a, b) => Number(a.order || 999) - Number(b.order || 999) || Number(b.createdAt || 0) - Number(a.createdAt || 0));

  document.getElementById('leftTitle').textContent = home.leftTitle || 'The New Generation of DUMCJ';
  document.getElementById('leftText').textContent = home.leftText || '';
  const centerLogoImage = document.getElementById('centerLogoImage');
  centerLogoImage.onerror = () => {
    centerLogoImage.hidden = true;
    centerLogoImage.removeAttribute('src');
  };
  if (home.centerLogoImage) {
    centerLogoImage.src = home.centerLogoImage;
    centerLogoImage.hidden = false;
  } else {
    centerLogoImage.hidden = true;
    centerLogoImage.removeAttribute('src');
  }
  document.getElementById('centerText').textContent = home.centerText || '';
  document.getElementById('rightTitle').textContent = home.rightTitle || 'The Legacy of Dhaka University';
  document.getElementById('rightText').textContent = home.rightText || '';
  document.getElementById('groupImage').src = home.groupImage || 'assets/img/reference-poster.jpg';
  document.getElementById('legacyImage').src = home.legacyImage || 'assets/img/reference-poster.jpg';
  document.getElementById('aboutHistory').textContent = about.history || '';
  document.getElementById('aboutMission').textContent = about.mission || '';
  document.getElementById('aboutVision').textContent = about.vision || '';

  const breakingText = publishedLive.length
    ? publishedLive.slice(0, 5).map(item => item.headline).join(' • ')
    : (home.breakingText || 'Student newsroom updates will appear here.');
  const breakingBar = document.getElementById('breakingBar');
  if (breakingBar) breakingBar.textContent = breakingText;

  document.getElementById('categoryChips').innerHTML = categoriesSorted.map(cat => `
    <a class="category-chip" href="category.html?slug=${encodeURIComponent(cat.slug)}">${escapeHtml(cat.name)}</a>
  `).join('');

  if (featured) {
    document.getElementById('featuredLead').innerHTML = `
      <div class="featured-media"><img src="${escapeHtml(featured.coverImage || 'assets/img/reference-poster.jpg')}" alt="${escapeHtml(featured.title)}"></div>
      <div class="featured-copy">
        <div class="news-meta"><span>${escapeHtml(featured.category || 'Featured')}</span><span>${formatDate(featured.createdAt)}</span></div>
        <h2><a href="article.html?slug=${encodeURIComponent(featured.slug)}">${escapeHtml(featured.title)}</a></h2>
        <p>${escapeHtml(featured.summary || '')}</p>
        <a class="btn" href="article.html?slug=${encodeURIComponent(featured.slug)}">Read full story</a>
      </div>
    `;
  }

  document.getElementById('trendingList').innerHTML = trending.map(compactStory).join('') || '<p class="empty-state">No stories yet.</p>';
  document.getElementById('editorsPick').innerHTML = (editorsPick.length ? editorsPick : trending).map(compactStory).join('') || '<p class="empty-state">No picks yet.</p>';
  document.getElementById('latestGrid').innerHTML = sortedNews.slice(0, 6).map(newsCard).join('') || '<p>No published news yet.</p>';
  document.getElementById('membersGrid').innerHTML = members.slice(0, 4).map(member => `
    <div class="member-card">
      <img src="${escapeHtml(member.imageUrl || 'assets/img/reference-poster.jpg')}" alt="${escapeHtml(member.name)}">
      <h4>${escapeHtml(member.name || '')}</h4>
      <p>${escapeHtml(member.role || '')}</p>
    </div>
  `).join('');
  document.getElementById('galleryGrid').innerHTML = gallery.slice(0, 6).map(item => `
    <figure class="gallery-card"><img src="${escapeHtml(item.imageUrl || '')}" alt="${escapeHtml(item.title || '')}"><figcaption>${escapeHtml(item.title || '')}</figcaption></figure>
  `).join('');
  document.getElementById('noticeList').innerHTML = notices.slice(0, 4).map(notice => `
    <li><strong>${escapeHtml(notice.title || '')}</strong><span>${escapeHtml(notice.body || '')}</span></li>
  `).join('');

  const deskCounts = categoriesSorted.map(cat => ({
    ...cat,
    count: sortedNews.filter(item => String(item.category || '').toLowerCase() === String(cat.name || '').toLowerCase()).length
  })).sort((a, b) => b.count - a.count || Number(a.order || 0) - Number(b.order || 0));

  document.getElementById('deskGrid').innerHTML = deskCounts.slice(0, 6).map(cat => `
    <a class="desk-card" href="category.html?slug=${encodeURIComponent(cat.slug)}">
      <span class="desk-card-count">${cat.count}</span>
      <h3>${escapeHtml(cat.name)}</h3>
      <p>${escapeHtml(cat.description || 'Read desk stories')}</p>
    </a>
  `).join('');

  const liveLead = document.getElementById('liveLead');
  const liveFeed = document.getElementById('liveFeed');
  if (liveLead && liveFeed) {
    if (publishedLive.length) {
      const lead = publishedLive[0];
      liveLead.innerHTML = `<div class="live-kicker">${escapeHtml(lead.tag || 'Live')}</div><h3>${escapeHtml(lead.headline || '')}</h3><p>${escapeHtml(lead.body || '')}</p><div class="live-timestamp">Updated ${formatDate(lead.updatedAt || lead.createdAt)}</div>`;
      liveFeed.innerHTML = publishedLive.slice(1, 6).map(item => `<article class="live-feed-item"><div class="live-feed-tag">${escapeHtml(item.tag || 'Live')}</div><h4>${escapeHtml(item.headline || '')}</h4><p>${escapeHtml(item.body || '')}</p></article>`).join('') || '<p class="empty-state">No more live updates right now.</p>';
    } else {
      liveLead.innerHTML = '<p class="empty-state">No live updates published yet.</p>';
      liveFeed.innerHTML = '<p class="empty-state">Publish a live update from the admin dashboard to fill this section.</p>';
    }
  }
}

init();
