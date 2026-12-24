window.I18N_EN = {
 "Évaluation Globale IT": "Global IT Assessment",
 "Simulateur d'examen aléatoire : 120 questions certifiantes (Scrum, PMP, ITIL 4, PRINCE2, Cycle en V, Infra &amp; IA).": "Random exam simulator: 120 certification-style questions (Scrum, PMP, ITIL 4, PRINCE2, V-Model, Infra &amp; AI).",
 "Testez vos connaissances": "Test your knowledge",
 "Banque : 120 questions": "Bank: 120 questions",
 "🏆 Record personnel :": "🏆 Personal best:",
 "📊 Sessions complétées :": "📊 Sessions completed:",
 "Réinitialiser stats": "Reset stats",
 "Filtrer par domaine": "Filter by domain",
 "Toutes catégories (120)": "All categories (120)",
 "🔽 Cycle en V &amp; Waterfall (15)": "🔽 V-Model &amp; Waterfall (15)",
 "🖥️ Gouvernance &amp; Infra (10)": "🖥️ Governance &amp; Infra (10)",
 "🤖 IA &amp; AIOps (20)": "🤖 AI &amp; AIOps (20)",
 "Tirage aléatoire intelligent de 10 questions avec système anti-répétition entre deux sessions consécutives.": "Smart random draw of 10 questions, avoiding repeats between two consecutive sessions.",
 "Progression de la session": "Session progress",
 "0 / 10 réponses": "0 / 10 answers",
 "Soumettre mon Quizz": "Submit my quiz",
 "🎉 Félicitations ! Nouveau record personnel établi !": "🎉 Congratulations! New personal best!",
 "Analyse détaillée de vos réponses :": "Detailed review of your answers:",
 "Nouveau tirage de 10 questions 🔄": "New draw of 10 questions 🔄",
 "Retour en haut": "Back to top"
};
window.I18N_PATTERNS = [
    [/^Score : (.*)$/, 'Score: $1'],
    [/^Banque : (\d+) questions$/, 'Bank: $1 questions'],
    [/^(.+) : (\d+) questions$/, (m, c, n) => (window.catName ? catName(c) : c) + ': ' + n + ' questions'],
    [/^(\d+) \/ 10 réponses$/, '$1 / 10 answers']
];
