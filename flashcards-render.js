// Construit les cartes à partir de flashcards-data.js et les cours à partir de flashcards-cours.js
(() => {
    const t = v => Array.isArray(v) ? `<span class="fr">${v[0]}</span><span class="en">${v[1]}</span>` : v;
    const each = (list, tag, cls = '') => list.map(v => `<${tag}${cls}>${t(v)}</${tag}>`).join('');

    const card = c => `<div class="flashcard" onclick="this.classList.toggle('flipped')"><div class="flashcard-inner">
<div class="flashcard-front"><div class="front-default"><div class="svg-container"><svg viewBox="0 0 24 24">${c.icon}</svg></div><h3>${t(c.title)}</h3></div>
<h3 class="quiz-question">${t(c.question)}</h3><div class="tap-hint">${t(['👆 Taper pour retourner', '👆 Tap to flip'])}</div></div>
<div class="flashcard-back"><h4>${t(c.heading)}</h4>${each(c.paragraphs, 'p')}${c.items ? `<ul>${each(c.items, 'li')}</ul>` : ''}
<div class="tag-list">${each(c.tags, 'span', ' class="tag"')}</div>
<button class="btn btn-cv btn-details" onclick="event.stopPropagation(); openModal('details-${c.course}')">${t(['📖 Chapitres détaillés', '📖 Detailed chapters'])}</button>
<div class="quiz-actions"><button class="btn btn-known" onclick="markCard(event, this, 'known')">${t(['✅ Su', '✅ Known'])}</button><button class="btn btn-review" onclick="markCard(event, this, 'review')">${t(['❌ À revoir', '❌ To review'])}</button></div>
</div></div></div>`;

    const category = c => `<h2 class="category-title">${c.icon} ${t(c.name)}${c.isNew ? ` <span class="badge-new">${t(['Nouveau', 'New'])}</span>` : ''}</h2>`;

    document.querySelector('.flashcard-grid').innerHTML =
        window.FLASHCARDS.map(c => category(c) + c.cards.map(card).join('')).join('');

    document.getElementById('courses').innerHTML = Object.entries(window.COURSES).map(([id, html]) =>
        `<div id="details-${id}" class="modal"><div class="modal-content"><span class="close" onclick="closeModal('details-${id}')">&times;</span>${html}</div></div>`).join('\n');
})();
