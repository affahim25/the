import { getCollectionData } from './data-service.js';
import { renderHeaderFooter } from './site-common.js';
import { escapeHtml } from './utils.js';

async function init() {
  await renderHeaderFooter();
  const videos = await getCollectionData('videos');
  document.getElementById('videosPageGrid').innerHTML = videos.map(item => `
    <div class="video-card page">
      <iframe src="${escapeHtml(item.embedUrl || '')}" title="${escapeHtml(item.title || 'Video')}" allowfullscreen></iframe>
      <h3>${escapeHtml(item.title || '')}</h3>
    </div>
  `).join('');
}
init();
