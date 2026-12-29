// Construit les cartes à partir de flashcards-data.js et les cours à partir de flashcards-cours.js
(() => {
    const t = v => Array.isArray(v) ? `<span class="fr">${v[0]}</span><span class="en">${v[1]}</span>` : v;
    const each = (list, tag, cls = '') => list.map(v => `<${tag}${cls}>${t(v)}</${tag}>`).join('');

    const card = (c, section) => `<div class="flashcard" onclick="this.classList.toggle('flipped')"><div class="flashcard-inner">
<div class="flashcard-front"><div class="front-default"><div class="svg-container"><svg viewBox="0 0 24 24">${c.icon}</svg></div><h3>${t(c.title)}</h3></div>
<h3 class="quiz-question">${t(c.question)}</h3><div class="tap-hint">${t(['👆 Taper pour retourner', '👆 Tap to flip'])}</div></div>
<div class="flashcard-back"><h4>${t(c.heading)}</h4>${each(c.paragraphs, 'p')}${c.items ? `<ul>${each(c.items, 'li')}</ul>` : ''}
<div class="tag-list">${each(c.tags, 'span', ' class="tag"')}</div>
<button class="btn btn-cv btn-details" onclick="event.stopPropagation(); openCourse('${c.course}', ${section})">${t(['📖 Chapitres détaillés', '📖 Detailed chapters'])}</button>
<div class="quiz-actions"><button class="btn btn-known" onclick="markCard(event, this, 'known')">${t(['✅ Su', '✅ Known'])}</button><button class="btn btn-review" onclick="markCard(event, this, 'review')">${t(['❌ À revoir', '❌ To review'])}</button></div>
</div></div></div>`;

    // Ouvre le cours sur la section de la carte (cours découpés carte par carte, repérés par data-card)
    window.openCourse = (course, section) => {
        const modal = document.getElementById(`details-${course}`);
        openModal(modal.id);
        const target = section > 0 && modal.querySelector(`.chapter[data-card="${section}"]`);
        // après la mise au point automatique sur le bouton « fermer », qui remonte la fenêtre
        setTimeout(() => {
            if (target) target.scrollIntoView({ block: 'start' });
            else modal.scrollTop = 0;
        }, 80);
    };

    // Rang de la carte parmi celles qui partagent le même cours
    const seen = {};
    const cards = list => list.map(c => {
        seen[c.course] = (seen[c.course] ?? -1) + 1;
        return card(c, seen[c.course]);
    }).join('');

    const category = c => `<h2 class="category-title">${c.icon} ${t(c.name)}${c.isNew ? ` <span class="badge-new">${t(['Nouveau', 'New'])}</span>` : ''}</h2>`;

    document.querySelector('.flashcard-grid').innerHTML =
        window.FLASHCARDS.map(c => category(c) + cards(c.cards)).join('');

    // Filtres par catégorie : un bouton par entrée de flashcards-data.js
    const bar = document.getElementById('cardFilterBar');
    const total = window.FLASHCARDS.reduce((n, c) => n + c.cards.length, 0);
    const chip = (id, icon, label, count) => `<button type="button" class="filter-btn${id === 'all' ? ' active' : ''}" data-cat="${id}" aria-pressed="${id === 'all'}">${icon} ${label} <span class="cat-count">${count}</span></button>`;
    bar.innerHTML = chip('all', '📚', t(['Toutes', 'All']), total) + window.FLASHCARDS.map((c, i) => {
        const [icon, label] = c.filter || ['📁', c.name];
        return chip(`cat-${i}`, icon, t(label), c.cards.length);
    }).join('');

    // Chaque titre et ses cartes portent la catégorie (mêmes identifiants que la révision audio)
    let current;
    let index = 0;
    for (const el of document.querySelector('.flashcard-grid').children) {
        if (el.matches('.category-title')) current = `cat-${index++}`;
        el.dataset.cat = current;
    }

    window.filterCards = id => {
        bar.querySelectorAll('.filter-btn').forEach(b => {
            b.classList.toggle('active', b.dataset.cat === id);
            b.setAttribute('aria-pressed', b.dataset.cat === id);
        });
        document.querySelectorAll('.flashcard-grid > *').forEach(el =>
            el.classList.toggle('filtered-out', id !== 'all' && el.dataset.cat !== id));
    };

    bar.addEventListener('click', e => {
        const button = e.target.closest('.filter-btn');
        if (!button) return;
        window.filterCards(button.dataset.cat);
        // La révision audio suit le filtre, sauf si une lecture est en cours
        if (window.syncAudioScope) window.syncAudioScope(button.dataset.cat);
    });

    document.getElementById('courses').innerHTML = Object.entries(window.COURSES).map(([id, html]) =>
        `<div id="details-${id}" class="modal"><div class="modal-content"><span class="close" onclick="closeModal('details-${id}')">&times;</span>${html}</div></div>`).join('\n');
})();
