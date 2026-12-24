// Traduction par dictionnaire : window.I18N_EN = { "texte français": "English text" }.
// Un texte absent du dictionnaire reste affiché en français.
(function () {
    const INLINE = new Set(['STRONG', 'EM', 'B', 'I', 'U', 'BR', 'SPAN', 'CODE', 'SUP', 'SUB', 'SMALL', 'TSPAN']);
    const SKIP = '#site-nav, #site-footer, script, style, noscript, .fr, .en, [data-no-i18n]';
    const ATTRS = ['placeholder', 'title', 'aria-label'];
    const originals = new Map(); // nœud -> { fr, set }
    const norm = s => s.replace(/\s+/g, ' ').trim();
    const hasText = s => /\p{L}{2,}/u.test(s);
    const isLeaf = el => [...el.children].every(c => INLINE.has(c.tagName) && !c.id && !c.matches('.fr, .en') && isLeaf(c));

    // Liste les unités traduisibles : éléments « feuilles », textes isolés et attributs
    function units(root) {
        const out = [];
        const visit = el => {
            if (el.matches(SKIP)) return;
            ATTRS.forEach(a => { if (el.hasAttribute(a)) out.push({ el, attr: a }); });
            if (el.childNodes.length && isLeaf(el)) { out.push({ el }); return; }
            el.childNodes.forEach(n => {
                if (n.nodeType === 1) visit(n);
                else if (n.nodeType === 3) out.push({ el: n, text: true });
            });
        };
        visit(root);
        return out;
    }
    const read = u => u.attr ? u.el.getAttribute(u.attr) : u.text ? u.el.nodeValue : u.el.innerHTML;
    const write = (u, v) => u.attr ? u.el.setAttribute(u.attr, v) : u.text ? (u.el.nodeValue = v) : (u.el.innerHTML = v);

    let observer;
    function apply() {
        const en = document.documentElement.lang === 'en';
        const dict = window.I18N_EN || {};
        const patterns = window.I18N_PATTERNS || [];
        observer?.disconnect();
        units(document.body).forEach(u => {
            const current = read(u);
            let saved = originals.get(u.el)?.[u.attr || '_'];
            if (saved && current !== saved.set) saved = null; // le contenu a été régénéré par la page
            const fr = saved ? saved.fr : current;
            const key = norm(fr);
            if (!hasText(key)) return;
            let value = fr;
            if (en) {
                let tr = dict[key];
                if (tr === undefined) {
                    const p = patterns.find(([re]) => re.test(key));
                    if (p) tr = key.replace(p[0], p[1]);
                }
                if (tr !== undefined) value = u.text ? fr.replace(fr.trim(), () => tr) : tr;
            }
            if (value !== current) write(u, value);
            const rec = originals.get(u.el) || {};
            rec[u.attr || '_'] = { fr, set: read(u) };
            originals.set(u.el, rec);
        });
        observer?.observe(document.body, { childList: true, characterData: true, subtree: true });
    }

    window.i18n = { units, read, norm, hasText, apply };
    document.addEventListener('langchange', () => {
        if (!observer) {
            let timer;
            observer = new MutationObserver(() => { clearTimeout(timer); timer = setTimeout(apply, 30); });
        }
        apply();
    });
})();
