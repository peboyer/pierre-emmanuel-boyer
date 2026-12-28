// Code commun à toutes les pages : menu, pied de page, langue, thème, clavier.
(function () {
    const root = document.documentElement;
    const page = (location.pathname.split('/').pop() || 'index.html').replace(/^$/, 'index.html');
    const base = document.currentScript.getAttribute('src').replace('common.js', '');
    const store = {
        get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
        set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
    };
    const bi = (fr, en) => `<span class="fr">${fr}</span><span class="en">${en}</span>`;
    const tools = [
        ['portfolio.html', '💼', 'Portfolio', 'Portfolio'],
        ['dashboard.html', '📊', 'Dashboard', 'Dashboard'],
        ['flashcards.html', '🃏', 'Flashcards', 'Flashcards'],
        ['quizz.html', '🎯', 'Quizz IT', 'IT Quiz'],
        ['glossaire.html', '📖', 'Glossaire', 'Glossary']
    ];
    const sections = [
        ['summary', 'Profil', 'Profile'], ['skills', 'Compétences', 'Skills'], ['case-studies', 'Projets', 'Projects'],
        ['experiences', 'Expériences', 'Experience'], ['education', 'Formations', 'Education']
    ];

    const nav = document.getElementById('site-nav');
    if (nav) {
        const top = page === 'portfolio.html'
            ? `<ul class="nav-row nav-row-top">${sections.map(s => `<li><a href="#${s[0]}">${bi(s[1], s[2])}</a></li>`).join('')}</ul>` : '';
        const links = tools.map(t => `<li><a href="${base}${t[0]}"${t[0] === page ? ' aria-current="page"' : ''}>${t[1]} ${bi(t[2], t[3])}</a></li>`).join('');
        nav.innerHTML = `
            <a href="${base}index.html" class="nav-logo" aria-label="Accueil">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
            </a>
            <div class="nav-center">${top}<ul class="nav-row nav-tools">${links}</ul></div>
            <div class="nav-actions">
                ${page === 'index.html' || page === 'portfolio.html' ? '<button type="button" class="header-btn" onclick="openModal(\'contactModal\')">✉️ Contact</button>' : ''}
                <button type="button" class="header-btn" id="langToggle"></button>
                <button type="button" class="header-btn" id="darkModeToggle"></button>
            </div>`;
    }

    function updateButtons() {
        const en = root.lang === 'en';
        const dark = document.body.classList.contains('dark-mode');
        const lang = document.getElementById('langToggle');
        const theme = document.getElementById('darkModeToggle');
        if (lang) {
            lang.textContent = en ? '🇫🇷 FR' : '🇬🇧 EN';
            lang.setAttribute('aria-label', en ? 'Passer en français' : 'Switch to English');
        }
        if (theme) {
            theme.textContent = dark ? (en ? '☀️ Light' : '☀️ Clair') : (en ? '🌙 Dark' : '🌙 Sombre');
            theme.setAttribute('aria-label', en ? 'Toggle dark mode' : 'Basculer le mode sombre');
        }
    }

    // Pour le code des pages : tr() donne la langue affichée, bi() les deux (bascule automatique)
    window.tr = (fr, en) => root.lang === 'en' ? en : fr;
    window.bi = (fr, en) => `<span class="fr">${fr}</span><span class="en">${en}</span>`;

    window.applyLanguage = function (lang) {
        root.lang = lang === 'en' ? 'en' : 'fr';
        store.set('lang', root.lang);
        // Textes qui ne peuvent pas contenir de <span> : attributs, <title>, <option>
        ['placeholder', 'title', 'aria-label'].forEach(attr => {
            document.querySelectorAll(`[data-placeholder-fr], [data-fr-${attr}]`).forEach(el => {
                const value = el.getAttribute(`data-${root.lang}-${attr}`)
                    || (attr === 'placeholder' && el.getAttribute(`data-placeholder-${root.lang}`));
                if (value) el.setAttribute(attr, value);
            });
        });
        document.querySelectorAll('[data-fr-text]').forEach(el => {
            el.textContent = el.getAttribute(`data-${root.lang}-text`);
        });
        updateButtons();
        document.dispatchEvent(new CustomEvent('langchange', { detail: root.lang }));
    };
    window.toggleLanguage = function () {
        applyLanguage(root.lang === 'en' ? 'fr' : 'en');
        if (window.plausible) plausible('Switch Language', { props: { to: root.lang } });
    };
    window.toggleDarkMode = function () {
        const dark = document.body.classList.toggle('dark-mode');
        store.set('theme', dark ? 'dark' : 'light');
        updateButtons();
    };

    // --- Clavier : cartes cliquables, faces des flashcards, fenêtres ---
    function setupKeyboard() {
        document.querySelectorAll('.flashcard, .case-card, span.close').forEach(el => {
            el.tabIndex = 0;
            // les cartes contiennent leurs propres boutons : "group" évite d'imbriquer des boutons
            el.setAttribute('role', el.matches('.flashcard') ? 'group' : 'button');
            if (el.matches('span.close')) el.setAttribute('aria-label', 'Fermer / Close');
            el.addEventListener('keydown', e => {
                if (e.target !== el || (e.key !== 'Enter' && e.key !== ' ')) return;
                e.preventDefault();
                el.click();
            });
        });

        // La face cachée d'une carte ne doit pas recevoir le focus
        document.querySelectorAll('.flashcard').forEach(card => {
            const sync = () => {
                const flipped = card.classList.contains('flipped');
                const front = card.querySelector('.flashcard-front');
                const back = card.querySelector('.flashcard-back');
                if (front.contains(document.activeElement) && flipped || back.contains(document.activeElement) && !flipped) card.focus();
                front.inert = flipped;
                back.inert = !flipped;
            };
            new MutationObserver(sync).observe(card, { attributes: true, attributeFilter: ['class'] });
            sync();
        });

        // Fenêtres : focus à l'ouverture, Tab reste dedans, Échap ferme, retour au point de départ
        const focusable = m => [...m.querySelectorAll('a[href], button, input, select, textarea, [tabindex="0"]')]
            .filter(el => !el.disabled && el.getClientRects().length);
        let lastOutside = null;
        document.addEventListener('focusin', e => { if (!e.target.closest('.modal')) lastOutside = e.target; });
        document.querySelectorAll('.modal').forEach(modal => {
            modal.setAttribute('role', 'dialog');
            modal.setAttribute('aria-modal', 'true');
            let open = false;
            new MutationObserver(() => {
                const now = modal.classList.contains('show');
                if (now === open) return;
                open = now;
                if (now) setTimeout(() => focusable(modal)[0]?.focus(), 50);
                else lastOutside?.focus();
            }).observe(modal, { attributes: true, attributeFilter: ['class'] });
        });
        document.addEventListener('keydown', e => {
            const modal = document.querySelector('.modal.show');
            if (!modal) return;
            if (e.key === 'Escape') { window.closeModal?.(modal.id); return; }
            if (e.key !== 'Tab') return;
            const items = focusable(modal);
            if (!items.length) return;
            const first = items[0], last = items[items.length - 1];
            if (!modal.contains(document.activeElement) || (!e.shiftKey && document.activeElement === last)) { e.preventDefault(); first.focus(); }
            else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        });
    }

    if (store.get('theme') === 'dark') document.body.classList.add('dark-mode');
    root.lang = store.get('lang') === 'en' ? 'en' : 'fr';
    updateButtons();
    document.getElementById('langToggle')?.addEventListener('click', toggleLanguage);
    document.getElementById('darkModeToggle')?.addEventListener('click', toggleDarkMode);

    document.addEventListener('DOMContentLoaded', () => {
        const footer = document.getElementById('site-footer');
        if (footer) footer.innerHTML = `<p>&copy; 2026 Pierre-Emmanuel Boyer.
            <a href="https://www.google.com/maps/search/?api=1&amp;query=Magny-les-Hameaux%2C+78114%2C+France" target="_blank" rel="noopener noreferrer" class="footer-map-link" title="Localiser Magny-les-Hameaux sur Google Maps">
                <span aria-hidden="true">📍</span> ${bi('Magny-les-Hameaux, Île-de-France', 'Magny-les-Hameaux, Île-de-France, France')}
            </a></p>`;
        applyLanguage(root.lang);
        setupKeyboard();
    });
})();
