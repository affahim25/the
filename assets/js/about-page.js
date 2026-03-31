import { getCollectionData, getSiteDoc } from './data-service.js';
import { renderHeaderFooter } from './site-common.js';
import { escapeHtml } from './utils.js';

async function init() {
  await renderHeaderFooter();
  const [about, members] = await Promise.all([getSiteDoc('about'), getCollectionData('editorial_members')]);
  document.getElementById('historyText').textContent = about.history || '';
  document.getElementById('missionText').textContent = about.mission || '';
  document.getElementById('visionText').textContent = about.vision || '';
  document.getElementById('aboutMembers').innerHTML = members.map(member => `
    <div class="member-card">
      <img src="${escapeHtml(member.imageUrl || 'assets/img/reference-poster.jpg')}" alt="${escapeHtml(member.name || '')}">
      <h4>${escapeHtml(member.name || '')}</h4>
      <p>${escapeHtml(member.role || '')}</p>
    </div>
  `).join('');
}
init();
