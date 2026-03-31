import { getCollectionData } from './data-service.js';
import { renderHeaderFooter } from './site-common.js';
import { escapeHtml } from './utils.js';

async function init() {
  await renderHeaderFooter();
  const gallery = await getCollectionData('gallery');
  document.getElementById('galleryPageGrid').innerHTML = gallery.map(item => `
    <figure class="gallery-card large"><img src="${escapeHtml(item.imageUrl || '')}" alt="${escapeHtml(item.title || '')}"><figcaption>${escapeHtml(item.title || '')}</figcaption></figure>
  `).join('');
}
init();
