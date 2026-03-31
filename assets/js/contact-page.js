import { getCollectionData, getSiteDoc } from './data-service.js';
import { renderHeaderFooter } from './site-common.js';
import { escapeHtml } from './utils.js';

async function init() {
  await renderHeaderFooter();
  const [contact, notices] = await Promise.all([getSiteDoc('contact'), getCollectionData('notices')]);
  document.getElementById('contactEmail').textContent = contact.email || '';
  document.getElementById('contactPhone').textContent = contact.phone || '';
  document.getElementById('contactAddress').textContent = contact.address || '';
  document.getElementById('contactFacebook').href = contact.facebook || '#';
  document.getElementById('contactMap').src = contact.mapEmbed || '';
  document.getElementById('contactNoticeList').innerHTML = notices.map(item => `<li><strong>${escapeHtml(item.title || '')}</strong> — ${escapeHtml(item.body || '')}</li>`).join('');
}
init();
