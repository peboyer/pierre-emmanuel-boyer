// Contrôles avant mise en ligne : liens, erreurs JavaScript, traductions, compteurs.
// Lancer en local : cd tests && npm install && npm test
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { pathToFileURL, fileURLToPath } = require('url');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const PAGES = fs.readdirSync(ROOT).filter(f => f.endsWith('.html') && !f.startsWith('google'));

// Textes affichés en anglais qui ressemblent à du français mais sont voulus
// (noms propres, ou exemple de phrase). Ajouter ici les faux positifs.
const ALLOWED_IN_ENGLISH = [
    'pour the foundations', // « pour » : verbe anglais (flashcard Waterfall)
    'Île-de-France', 'Saint-Mandé', 'Vélizy', 'Les Ulis', 'Du Pareil Au Même', 'Lycée de', 'Société Générale',
];

let browser;
before(async () => { browser = await chromium.launch(); });
after(async () => { await browser.close(); });

// Ouvre une page sans accès réseau et note les erreurs JavaScript
async function open(file, lang = 'fr') {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.route(/^https?:/, route => route.abort());
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => {
        // ressources externes bloquées : normal ; fichiers absents : vérifiés par le test des liens
        if (m.type() === 'error' && !/ERR_FAILED|ERR_FILE_NOT_FOUND/.test(m.text())) errors.push(m.text());
    });
    await page.addInitScript(l => localStorage.setItem('lang', l), lang);
    await page.goto(pathToFileURL(path.join(ROOT, file)).href, { waitUntil: 'load' });
    return { page, errors, close: () => context.close() };
}

for (const file of PAGES) {
    test(`${file} : aucune erreur JavaScript (FR, EN, changement de langue)`, async () => {
        for (const lang of ['fr', 'en']) {
            const p = await open(file, lang);
            await p.page.evaluate(() => window.toggleLanguage && window.toggleLanguage());
            await p.page.waitForTimeout(500);
            assert.deepEqual(p.errors, []);
            await p.close();
        }
    });

    test(`${file} : liens et fichiers internes`, async () => {
        const p = await open(file);
        const { links, duplicates } = await p.page.evaluate(() => {
            const ids = [...document.querySelectorAll('[id]')].map(e => e.id);
            return {
                links: [...document.querySelectorAll('a[href], link[href], script[src], img[src]')]
                    .map(e => e.href || e.src).filter(u => typeof u === 'string' && u.startsWith('file:')),
                duplicates: ids.filter((id, i) => ids.indexOf(id) !== i),
            };
        });
        await p.close();
        assert.deepEqual(duplicates, [], 'identifiants en double');

        const broken = [];
        for (const link of new Set(links)) {
            const url = new URL(link);
            const anchor = url.hash.slice(1);
            url.hash = ''; url.search = '';
            let target = fileURLToPath(url);
            if (target.endsWith(path.sep) || target === path.parse(target).root) target = path.join(ROOT, 'index.html');
            // la page 404 utilise des chemins depuis la racine du site (« /portfolio.html »)
            if (!target.startsWith(ROOT)) target = path.join(ROOT, target.slice(path.parse(target).root.length) || 'index.html');
            if (!fs.existsSync(target)) { broken.push(link); continue; }
            if (anchor && target.endsWith('.html')) {
                const t = await open(path.relative(ROOT, target));
                if (!await t.page.evaluate(id => !!document.getElementById(id), anchor)) broken.push(link);
                await t.close();
            }
        }
        assert.deepEqual(broken, [], 'liens cassés');
    });

    test(`${file} : tout est traduit`, async () => {
        const p = await open(file, 'en');
        const found = await p.page.evaluate(() => {
            const problems = [];
            const cls = (el, c) => [...el.children].filter(n => n.classList.contains(c));
            document.querySelectorAll('.fr, .en').forEach(el => {
                const parent = el.parentElement;
                // les sections des études de cas peuvent être découpées différemment d'une langue à l'autre
                const [nf, ne] = [cls(parent, 'fr').length, cls(parent, 'en').length];
                if (el.classList.contains('modal-section') ? !nf || !ne : nf !== ne)
                    problems.push('paire incomplète : ' + el.textContent.trim().slice(0, 80));
                else if (!el.textContent.trim() && !el.children.length)
                    problems.push('traduction vide dans : ' + parent.textContent.trim().slice(0, 80));
            });
            document.querySelectorAll('*').forEach(el => {
                for (const a of el.attributes) {
                    const m = a.name.match(/^data-(?:placeholder-)?(fr|en)(?:-(.+))?$/);
                    if (m && !el.hasAttribute(a.name.replace(m[1], m[1] === 'fr' ? 'en' : 'fr')))
                        problems.push('attribut non traduit : ' + a.name + '="' + a.value + '"');
                }
            });
            // Texte français resté visible en anglais (phrase ajoutée sans sa traduction)
            const french = /[éèêàçùîôœ]|(^|\s)(le|les|des|une|est|pour|avec|votre|vos|sur|aux|ou)(\s|$)/i;
            const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
            for (let node; (node = walker.nextNode());) {
                if (node.parentElement.closest('.fr, script, style, noscript, [lang="fr"]')) continue;
                const text = node.nodeValue.replace(/\s+/g, ' ').trim();
                if (french.test(text)) problems.push('français en mode anglais : ' + text.slice(0, 120));
            }
            return [...new Set(problems)];
        });
        await p.close();
        assert.deepEqual(found.filter(f => !ALLOWED_IN_ENGLISH.some(ok => f.includes(ok))), []);
    });
}

test('données des flashcards et du quiz complètes', async () => {
    const cards = await open('flashcards.html');
    const bad = await cards.page.evaluate(() => {
        const bad = [];
        const check = (v, where) => {
            if (Array.isArray(v) ? v.length !== 2 || v.some(s => !String(s).trim()) : !String(v || '').trim()) bad.push(where);
        };
        window.FLASHCARDS.forEach(cat => {
            check(cat.name, 'nom de catégorie');
            cat.cards.forEach((c, i) => {
                const where = `${cat.name}, carte ${i + 1}`;
                ['title', 'question', 'heading'].forEach(k => check(c[k], `${where} : ${k}`));
                [...c.paragraphs, ...(c.items || []), ...c.tags].forEach(v => check(v, where));
                if (!window.COURSES[c.course]) bad.push(`${where} : cours « ${c.course} » introuvable`);
            });
        });
        return bad;
    });
    await cards.close();
    assert.deepEqual(bad, []);

    const quiz = await open('quizz.html');
    const wrong = await quiz.page.evaluate(() => window.QUESTION_BANK.flatMap((q, i) => {
        const complete = v => v && v.q && v.exp && ['A', 'B', 'C'].every(k => v.opts[k]);
        return complete(q) && complete(q.en) && q.opts[q.ans] && q.cat ? [] : [`question ${i + 1} : ${q.q}`];
    }));
    await quiz.close();
    assert.deepEqual(wrong, []);
});

test('filtres par catégorie des flashcards', async () => {
    const p = await open('flashcards.html');
    const wrong = await p.page.evaluate(() => {
        const shown = () => [...document.querySelectorAll('.flashcard')].filter(c => c.offsetParent).length;
        return [...document.querySelectorAll('#cardFilterBar .filter-btn')].flatMap(button => {
            button.click();
            const expected = +button.querySelector('.cat-count').textContent;
            return shown() === expected ? [] : [`${button.textContent.trim()} : ${shown()} cartes affichées`];
        });
    });
    await p.close();
    assert.deepEqual(wrong, []);
});

test('cours détaillés : une section par carte, dans le même ordre', async () => {
    const p = await open('flashcards.html');
    const wrong = await p.page.evaluate(() => {
        const rank = {};
        return window.FLASHCARDS.flatMap(cat => cat.cards).flatMap(card => {
            const n = rank[card.course] = (rank[card.course] ?? -1) + 1;
            const modal = document.getElementById(`details-${card.course}`);
            if (!modal.querySelector('.chapter[data-card]')) return []; // cours organisé par thèmes
            const title = [].concat(card.title)[0].replace(/&amp;/g, '&');
            const heading = modal.querySelector(`.chapter[data-card="${n}"] h5 .fr`);
            return heading && heading.textContent === `${n + 1}. ${title}` ? [] : [`section manquante : ${title}`];
        });
    });
    await p.close();
    assert.deepEqual(wrong, []);
});

test('compteurs cohérents avec le contenu', async () => {
    const count = async (file, fn) => {
        const p = await open(file);
        const n = await p.page.evaluate(fn);
        await p.close();
        return n;
    };
    const real = {
        'cartes': await count('flashcards.html', () => document.querySelectorAll('.flashcard').length),
        'schémas': await count('flashcards.html', () => document.querySelectorAll('.schema-box').length),
        'questions': await count('quizz.html', () => window.QUESTION_BANK.length),
        'termes': await count('glossaire.html', () => document.querySelectorAll('.term-card').length),
    };
    // Cherche « 62 cartes », « 170 Questions »… dans les textes et les descriptions de toutes les pages
    const patterns = {
        'cartes': /(\d+) (?:study )?(?:cartes|cards|flashcards|fiches)\b/gi,
        'schémas': /(\d+) (?:vector )?(?:schémas|diagrams)\b/gi,
        'questions': /(\d+) (?:certification-style )?questions\b/gi,
        'termes': /(\d+) (?:termes|terms|définitions|concepts)\b/gi,
    };
    const wrong = [];
    for (const file of PAGES) {
        const source = fs.readFileSync(path.join(ROOT, file), 'utf8').replace(/<[^<>]*?(?:span|strong)[^<>]*>/g, '');
        for (const [name, pattern] of Object.entries(patterns)) {
            for (const [text, n] of source.matchAll(pattern)) {
                // les petits nombres (« 10 questions » par session) ne sont pas des totaux
                if (+n > 20 && +n !== real[name]) wrong.push(`${file} annonce « ${text} » (réel : ${real[name]})`);
            }
        }
    }
    assert.deepEqual(wrong, []);
});
