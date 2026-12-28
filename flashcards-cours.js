// Cours détaillés (un par identifiant). Les passages bilingues utilisent <span class="fr">…</span><span class="en">…</span>.
window.COURSES = {
'posture': `
            <h4><span class="fr">Cours Détaillé : Posture du Chef de Projet</span><span class="en">Detailed Course: Project Manager Mindset</span></h4>

            <div class="schema-box">
                <svg viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Matrice pouvoir intérêt des parties prenantes" data-fr-aria-label="Matrice pouvoir intérêt des parties prenantes" data-en-aria-label="Stakeholder power interest matrix">
                    <defs><marker id="ar-stake" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#0ea5e9"></path></marker></defs>
                    <text x="320" y="22" font-family="Poppins, sans-serif" font-size="14" font-weight="700" fill="#0ea5e9" text-anchor="middle"><tspan class="fr">MATRICE POUVOIR / INTÉRÊT</tspan><tspan class="en">POWER / INTEREST MATRIX</tspan></text>
                    <rect x="60" y="40" width="250" height="150" rx="10" fill="rgba(245,158,11,0.13)" stroke="#f59e0b" stroke-width="2"></rect>
                    <text x="185" y="103" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#f59e0b" text-anchor="middle"><tspan class="fr">Satisfaire</tspan><tspan class="en">Keep satisfied</tspan></text>
                    <text x="185" y="122" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Direction, financeurs</tspan><tspan class="en">Executives, funders</tspan></text>
                    <text x="185" y="139" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Points courts et ciblés</tspan><tspan class="en">Short, targeted updates</tspan></text>
                    <rect x="330" y="40" width="250" height="150" rx="10" fill="rgba(239,68,68,0.13)" stroke="#ef4444" stroke-width="2"></rect>
                    <text x="455" y="103" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#ef4444" text-anchor="middle"><tspan class="fr">Gérer de près</tspan><tspan class="en">Manage closely</tspan></text>
                    <text x="455" y="122" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Sponsor, métier clé</tspan><tspan class="en">Sponsor, key business owners</tspan></text>
                    <text x="455" y="139" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">COPIL et échanges fréquents</tspan><tspan class="en">SteerCo and frequent contact</tspan></text>
                    <rect x="60" y="205" width="250" height="150" rx="10" fill="rgba(59,130,246,0.13)" stroke="#3b82f6" stroke-width="2"></rect>
                    <text x="185" y="268" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#3b82f6" text-anchor="middle"><tspan class="fr">Surveiller</tspan><tspan class="en">Monitor</tspan></text>
                    <text x="185" y="287" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Fonctions périphériques</tspan><tspan class="en">Peripheral functions</tspan></text>
                    <text x="185" y="304" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Information générale</tspan><tspan class="en">General information</tspan></text>
                    <rect x="330" y="205" width="250" height="150" rx="10" fill="rgba(34,197,94,0.13)" stroke="#22c55e" stroke-width="2"></rect>
                    <text x="455" y="268" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#22c55e" text-anchor="middle"><tspan class="fr">Informer</tspan><tspan class="en">Keep informed</tspan></text>
                    <text x="455" y="287" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Utilisateurs, support</tspan><tspan class="en">Users, support</tspan></text>
                    <text x="455" y="304" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Démos, FAQ, formation</tspan><tspan class="en">Demos, FAQ, training</tspan></text>
                    <line x1="35" y1="355" x2="35" y2="50" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#ar-stake)"></line>
                    <line x1="60" y1="372" x2="575" y2="372" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#ar-stake)"></line>
                    <text x="320" y="392" font-family="Poppins, sans-serif" font-size="12" font-weight="700" fill="currentColor" text-anchor="middle"><tspan class="fr">INTÉRÊT</tspan><tspan class="en">INTEREST</tspan></text>
                    <text x="20" y="32" font-family="Poppins, sans-serif" font-size="12" font-weight="700" fill="currentColor" text-anchor="start"><tspan class="fr">POUVOIR</tspan><tspan class="en">POWER</tspan></text>
                </svg>
                <div class="schema-caption"><span class="fr">Schéma : Matrice Pouvoir / Intérêt — adapter l'effort de communication</span><span class="en">Diagram: Power / Interest matrix — tailoring the communication effort</span></div>
            </div>

            <div class="chapter">
                <h5><span class="fr">Chapitre 1 : Communiquer et engager</span><span class="en">Chapter 1: Communicate and engage</span></h5>
                <p><span class="fr">Le chef de projet passe une grande partie de son temps à <strong>communiquer</strong>. Un plan de communication précise pour chaque public le message, le canal, la fréquence et l'émetteur.</span><span class="en">A project manager spends much of the time <strong>communicating</strong>. A communication plan sets out the message, channel, frequency and sender for each audience.</span></p>
                <ul>
                    <li><span class="fr"><strong>Cartographier</strong> dès le cadrage, puis réviser à chaque phase : les positions évoluent.</span><span class="en"><strong>Map</strong> stakeholders at scoping, then review at each phase: positions change.</span></li>
                    <li><span class="fr"><strong>Écouter activement :</strong> reformuler l'objection avant d'y répondre.</span><span class="en"><strong>Listen actively:</strong> rephrase the objection before answering it.</span></li>
                    <li><span class="fr"><strong>Parler métier :</strong> traduire la technique en impact, délai et coût.</span><span class="en"><strong>Speak business:</strong> translate technology into impact, time and cost.</span></li>
                </ul>
            </div>

            <div class="chapter">
                <h5><span class="fr">Chapitre 2 : Décider et arbitrer</span><span class="en">Chapter 2: Decide and arbitrate</span></h5>
                <p><span class="fr">La gouvernance distingue le <strong>COPROJ</strong> (pilotage opérationnel) du <strong>COPIL</strong> (arbitrages sur le périmètre, le budget et le calendrier). Toute décision est consignée avec sa date et son responsable.</span><span class="en">Governance separates the <strong>project committee</strong> (day-to-day steering) from the <strong>SteerCo</strong> (trade-offs on scope, budget and schedule). Every decision is logged with its date and owner.</span></p>
                <ul>
                    <li><span class="fr"><strong>Alerter tôt :</strong> un risque signalé à temps laisse des options.</span><span class="en"><strong>Escalate early:</strong> a risk raised in time leaves options open.</span></li>
                    <li><span class="fr"><strong>Savoir dire non :</strong> accepter un ajout, c'est nommer ce qu'il décale.</span><span class="en"><strong>Know how to say no:</strong> accepting an addition means naming what it pushes back.</span></li>
                </ul>
            </div>

            <div class="schema-box">
                <svg viewBox="0 0 600 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Déroulé de la gestion d'une crise en production" data-fr-aria-label="Déroulé de la gestion d'une crise en production" data-en-aria-label="Production crisis management flow">
                    <defs><marker id="ar-crise" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#0ea5e9"></path></marker></defs>
                    <text x="300" y="22" font-family="Poppins, sans-serif" font-size="14" font-weight="700" fill="#0ea5e9" text-anchor="middle"><tspan class="fr">CONDUITE D'UNE CRISE</tspan><tspan class="en">RUNNING A CRISIS</tspan></text>
                    <rect x="20" y="45" width="165" height="80" rx="10" fill="rgba(239,68,68,0.13)" stroke="#ef4444" stroke-width="2"></rect>
                    <text x="102.5" y="81.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#ef4444" text-anchor="middle"><tspan class="fr">1. Détecter</tspan><tspan class="en">1. Detect</tspan></text>
                    <text x="102.5" y="100.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Alerte, qualification</tspan><tspan class="en">Alert, assessment</tspan></text>
                    <line x1="189" y1="85" x2="213" y2="85" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#ar-crise)"></line>
                    <rect x="218" y="45" width="165" height="80" rx="10" fill="rgba(245,158,11,0.13)" stroke="#f59e0b" stroke-width="2"></rect>
                    <text x="300.5" y="81.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#f59e0b" text-anchor="middle"><tspan class="fr">2. Mobiliser</tspan><tspan class="en">2. Mobilize</tspan></text>
                    <text x="300.5" y="100.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Cellule de crise</tspan><tspan class="en">Crisis unit</tspan></text>
                    <line x1="387" y1="85" x2="411" y2="85" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#ar-crise)"></line>
                    <rect x="416" y="45" width="165" height="80" rx="10" fill="rgba(168,85,247,0.13)" stroke="#a855f7" stroke-width="2"></rect>
                    <text x="498.5" y="81.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#a855f7" text-anchor="middle"><tspan class="fr">3. Contenir</tspan><tspan class="en">3. Contain</tspan></text>
                    <text x="498.5" y="100.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Rollback ou contournement</tspan><tspan class="en">Rollback or workaround</tspan></text>
                    <line x1="498" y1="129" x2="498" y2="162" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#ar-crise)"></line>
                    <rect x="416" y="168" width="165" height="80" rx="10" fill="rgba(34,197,94,0.13)" stroke="#22c55e" stroke-width="2"></rect>
                    <text x="498.5" y="204.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#22c55e" text-anchor="middle"><tspan class="fr">4. Rétablir</tspan><tspan class="en">4. Restore</tspan></text>
                    <text x="498.5" y="223.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Service vérifié</tspan><tspan class="en">Service verified</tspan></text>
                    <line x1="412" y1="208" x2="388" y2="208" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#ar-crise)"></line>
                    <rect x="218" y="168" width="165" height="80" rx="10" fill="rgba(59,130,246,0.13)" stroke="#3b82f6" stroke-width="2"></rect>
                    <text x="300.5" y="204.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#3b82f6" text-anchor="middle"><tspan class="fr">5. Apprendre</tspan><tspan class="en">5. Learn</tspan></text>
                    <text x="300.5" y="223.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">REX sans coupable</tspan><tspan class="en">Blameless post-mortem</tspan></text>
                    <rect x="20" y="168" width="165" height="80" rx="10" fill="rgba(14,165,233,0.13)" stroke="#0ea5e9" stroke-width="2"></rect>
                    <text x="102.5" y="204.5" font-family="Poppins, sans-serif" font-size="13" font-weight="700" fill="#0ea5e9" text-anchor="middle"><tspan class="fr">En continu</tspan><tspan class="en">Throughout</tspan></text>
                    <text x="102.5" y="223.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Communication datée</tspan><tspan class="en">Time-stamped updates</tspan></text>
                    <text x="300" y="283" font-family="Poppins, sans-serif" font-size="12" font-weight="700" fill="#ef4444" text-anchor="middle"><tspan class="fr">Critères de retour arrière décidés AVANT la mise en production</tspan><tspan class="en">Rollback criteria agreed BEFORE going live</tspan></text>
                </svg>
                <div class="schema-caption"><span class="fr">Schéma : Déroulé d'une crise — du signal d'alerte au retour d'expérience</span><span class="en">Diagram: Crisis flow — from the first alert to the post-mortem</span></div>
            </div>

            <div class="chapter">
                <h5><span class="fr">Chapitre 3 : Tenir en situation de crise</span><span class="en">Chapter 3: Holding up in a crisis</span></h5>
                <p><span class="fr">En crise, les rôles sont répartis : <strong>un pilote</strong>, des experts qui diagnostiquent, <strong>un porte-parole</strong> et une personne qui tient la main courante. Le calme du pilote conditionne celui de l'équipe.</span><span class="en">In a crisis, roles are split: <strong>one incident lead</strong>, experts who diagnose, <strong>one spokesperson</strong> and someone keeping the log. The lead's composure sets the team's.</span></p>
                <ul>
                    <li><span class="fr"><strong>Relayer</strong> les équipes au-delà de quelques heures.</span><span class="en"><strong>Rotate</strong> teams beyond a few hours.</span></li>
                    <li><span class="fr"><strong>Clore</strong> avec des actions datées et un responsable pour chacune.</span><span class="en"><strong>Close out</strong> with dated actions, each with an owner.</span></li>
                </ul>
            </div>
`,
'ia': `
            <h4><span class="fr">Cours Détaillé : IA &amp; AIOps</span><span class="en">Detailed Course: AI &amp; AIOps</span></h4>

            <div class="schema-box">
                <svg viewBox="0 0 600 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Architecture d'un système RAG" data-fr-aria-label="Architecture d'un système RAG" data-en-aria-label="RAG system architecture">
                    <defs><marker id="ar-rag" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#0ea5e9"></path></marker></defs>
                    <text x="300" y="22" font-family="Poppins, sans-serif" font-size="13" font-weight="700" fill="#a855f7" text-anchor="middle"><tspan class="fr">1. PRÉPARATION (EN AMONT)</tspan><tspan class="en">1. PREPARATION (UPFRONT)</tspan></text>
                    <rect x="20" y="38" width="165" height="75" rx="10" fill="rgba(168,85,247,0.13)" stroke="#a855f7" stroke-width="2"></rect>
                    <text x="102.5" y="72" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#a855f7" text-anchor="middle">Documents</text>
                    <text x="102.5" y="91" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Wiki, procédures</tspan><tspan class="en">Wiki, procedures</tspan></text>
                    <line x1="189" y1="75" x2="213" y2="75" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#ar-rag)"></line>
                    <rect x="218" y="38" width="165" height="75" rx="10" fill="rgba(168,85,247,0.13)" stroke="#a855f7" stroke-width="2"></rect>
                    <text x="300.5" y="72" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#a855f7" text-anchor="middle"><tspan class="fr">Découpage</tspan><tspan class="en">Chunking</tspan></text>
                    <text x="300.5" y="91" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle">+ embeddings</text>
                    <line x1="387" y1="75" x2="411" y2="75" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#ar-rag)"></line>
                    <rect x="416" y="38" width="165" height="75" rx="10" fill="rgba(168,85,247,0.13)" stroke="#a855f7" stroke-width="2"></rect>
                    <text x="498.5" y="72" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#a855f7" text-anchor="middle"><tspan class="fr">Base vectorielle</tspan><tspan class="en">Vector database</tspan></text>
                    <text x="498.5" y="91" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Droits d'accès inclus</tspan><tspan class="en">Access rights included</tspan></text>
                    <text x="150" y="155" font-family="Poppins, sans-serif" font-size="13" font-weight="700" fill="#0ea5e9" text-anchor="middle"><tspan class="fr">2. À CHAQUE QUESTION</tspan><tspan class="en">2. FOR EVERY QUESTION</tspan></text>
                    <rect x="20" y="175" width="165" height="75" rx="10" fill="rgba(14,165,233,0.13)" stroke="#0ea5e9" stroke-width="2"></rect>
                    <text x="102.5" y="209" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#0ea5e9" text-anchor="middle">Question</text>
                    <text x="102.5" y="228" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Utilisateur</tspan><tspan class="en">User</tspan></text>
                    <line x1="189" y1="212" x2="213" y2="212" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#ar-rag)"></line>
                    <rect x="218" y="175" width="165" height="75" rx="10" fill="rgba(59,130,246,0.13)" stroke="#3b82f6" stroke-width="2"></rect>
                    <text x="300.5" y="209" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#3b82f6" text-anchor="middle"><tspan class="fr">Recherche</tspan><tspan class="en">Retrieval</tspan></text>
                    <text x="300.5" y="228" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Passages pertinents</tspan><tspan class="en">Relevant passages</tspan></text>
                    <line x1="387" y1="212" x2="411" y2="212" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#ar-rag)"></line>
                    <rect x="416" y="175" width="165" height="75" rx="10" fill="rgba(34,197,94,0.13)" stroke="#22c55e" stroke-width="2"></rect>
                    <text x="498.5" y="209" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#22c55e" text-anchor="middle">LLM</text>
                    <text x="498.5" y="228" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Question + extraits</tspan><tspan class="en">Question + passages</tspan></text>
                    <line x1="470" y1="117" x2="330" y2="170" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#ar-rag)"></line>
                    <line x1="498" y1="254" x2="498" y2="272" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#ar-rag)"></line>
                    <rect x="150" y="275" width="430" height="40" rx="10" fill="rgba(34,197,94,0.13)" stroke="#22c55e" stroke-width="2"></rect>
                    <text x="365" y="300" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#22c55e" text-anchor="middle"><tspan class="fr">Réponse avec citation des sources</tspan><tspan class="en">Answer citing its sources</tspan></text>
                </svg>
                <div class="schema-caption"><span class="fr">Schéma : Chaîne RAG — indexation en amont, puis réponse sourcée</span><span class="en">Diagram: RAG pipeline — upfront indexing, then a sourced answer</span></div>
            </div>

            <div class="chapter">
                <h5><span class="fr">Chapitre 1 : Des LLM au RAG</span><span class="en">Chapter 1: From LLMs to RAG</span></h5>
                <p><span class="fr">Un <strong>LLM</strong> ne consulte pas vos données par défaut. Le <strong>RAG</strong> lui fournit au moment de la question les passages utiles, ce qui permet de citer les sources et de mettre à jour la connaissance sans réentraîner le modèle.</span><span class="en">An <strong>LLM</strong> does not look up your data by default. <strong>RAG</strong> supplies the relevant passages at question time, which makes it possible to cite sources and update knowledge without retraining the model.</span></p>
                <ul>
                    <li><span class="fr"><strong>Droits d'accès :</strong> la recherche ne doit remonter que ce que l'utilisateur peut lire.</span><span class="en"><strong>Access rights:</strong> retrieval must only return what the user is allowed to read.</span></li>
                    <li><span class="fr"><strong>Évaluer :</strong> un jeu de questions de référence, rejoué à chaque changement.</span><span class="en"><strong>Evaluate:</strong> a reference question set, replayed after every change.</span></li>
                </ul>
            </div>

            <div class="chapter">
                <h5><span class="fr">Chapitre 2 : Conduire un projet IA</span><span class="en">Chapter 2: Running an AI project</span></h5>
                <p><span class="fr">Partir d'un <strong>cas d'usage</strong> mesurable, pas de la technologie. Un pilote limité compare le gain obtenu au coût, au risque et à l'effort d'adoption avant toute généralisation.</span><span class="en">Start from a measurable <strong>use case</strong>, not from the technology. A limited pilot weighs the gain against cost, risk and adoption effort before any rollout.</span></p>
                <ul>
                    <li><span class="fr"><strong>Données :</strong> qualité, classification et confidentialité.</span><span class="en"><strong>Data:</strong> quality, classification and confidentiality.</span></li>
                    <li><span class="fr"><strong>Coûts :</strong> suivre la consommation de tokens (FinOps).</span><span class="en"><strong>Costs:</strong> track token consumption (FinOps).</span></li>
                    <li><span class="fr"><strong>Adoption :</strong> former, et dire clairement ce que l'outil ne sait pas faire.</span><span class="en"><strong>Adoption:</strong> train people, and be clear about what the tool cannot do.</span></li>
                </ul>
            </div>

            <div class="schema-box">
                <svg viewBox="0 0 600 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pyramide des risques de l'AI Act" data-fr-aria-label="Pyramide des risques de l'AI Act" data-en-aria-label="AI Act risk pyramid">
                    <defs><marker id="ar-aiact" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#0ea5e9"></path></marker></defs>
                    <text x="300" y="22" font-family="Poppins, sans-serif" font-size="14" font-weight="700" fill="#0ea5e9" text-anchor="middle"><tspan class="fr">AI ACT : QUATRE NIVEAUX DE RISQUE</tspan><tspan class="en">AI ACT: FOUR RISK LEVELS</tspan></text>
                    <rect x="170" y="40" width="260" height="62" rx="10" fill="rgba(239,68,68,0.13)" stroke="#ef4444" stroke-width="2"></rect>
                    <text x="300" y="67.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#ef4444" text-anchor="middle"><tspan class="fr">Inacceptable : interdit</tspan><tspan class="en">Unacceptable: banned</tspan></text>
                    <text x="300" y="86.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Depuis février 2025</tspan><tspan class="en">Since February 2025</tspan></text>
                    <rect x="125" y="110" width="350" height="62" rx="10" fill="rgba(245,158,11,0.13)" stroke="#f59e0b" stroke-width="2"></rect>
                    <text x="300" y="137.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#f59e0b" text-anchor="middle"><tspan class="fr">Haut risque</tspan><tspan class="en">High risk</tspan></text>
                    <text x="300" y="156.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Annexe III : déc. 2027 • Annexe I : août 2028</tspan><tspan class="en">Annex III: Dec 2027 • Annex I: Aug 2028</tspan></text>
                    <rect x="75" y="180" width="450" height="62" rx="10" fill="rgba(59,130,246,0.13)" stroke="#3b82f6" stroke-width="2"></rect>
                    <text x="300" y="207.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#3b82f6" text-anchor="middle"><tspan class="fr">Obligations de transparence</tspan><tspan class="en">Transparency obligations</tspan></text>
                    <text x="300" y="226.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Chatbots, deepfakes : depuis août 2026</tspan><tspan class="en">Chatbots, deepfakes: since August 2026</tspan></text>
                    <rect x="25" y="250" width="550" height="62" rx="10" fill="rgba(34,197,94,0.13)" stroke="#22c55e" stroke-width="2"></rect>
                    <text x="300" y="277.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#22c55e" text-anchor="middle"><tspan class="fr">Risque minimal</tspan><tspan class="en">Minimal risk</tspan></text>
                    <text x="300" y="296.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Filtres anti-spam, jeux vidéo…</tspan><tspan class="en">Spam filters, video games…</tspan></text>
                </svg>
                <div class="schema-caption"><span class="fr">Schéma : AI Act — niveaux de risque et dates d'application (après l'omnibus numérique de 2026)</span><span class="en">Diagram: AI Act — risk levels and application dates (after the 2026 Digital Omnibus)</span></div>
            </div>

            <div class="chapter">
                <h5><span class="fr">Chapitre 3 : AIOps et cadre réglementaire</span><span class="en">Chapter 3: AIOps and regulatory framework</span></h5>
                <p><span class="fr">L'<strong>AIOps</strong> complète la supervision et les pratiques ITIL ; il ne remplace ni une CMDB fiable ni des runbooks éprouvés. Côté droit, l'<strong>AI Act</strong> répartit les obligations entre fournisseurs et déployeurs.</span><span class="en"><strong>AIOps</strong> complements monitoring and ITIL practices; it replaces neither a reliable CMDB nor proven runbooks. Legally, the <strong>AI Act</strong> splits obligations between providers and deployers.</span></p>
                <ul>
                    <li><span class="fr"><strong>Pratiques interdites :</strong> jusqu'à 35 M€ ou 7 % du chiffre d'affaires mondial.</span><span class="en"><strong>Banned practices:</strong> fines of up to €35M or 7% of worldwide turnover.</span></li>
                    <li><span class="fr"><strong>Calendrier :</strong> vérifier les textes à jour, il a été modifié en 2026.</span><span class="en"><strong>Timeline:</strong> check the current texts, as it was amended in 2026.</span></li>
                </ul>
            </div>
`,
'conformite': `
            <h4><span class="fr">Cours Détaillé : Cybersécurité &amp; Conformité</span><span class="en">Detailed Course: Cybersecurity &amp; Compliance</span></h4>

            <div class="schema-box">
                <svg viewBox="0 0 600 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Délais de notification des incidents NIS2, DORA et RGPD" data-fr-aria-label="Délais de notification des incidents NIS2, DORA et RGPD" data-en-aria-label="NIS2, DORA and GDPR incident reporting deadlines">
                    <defs><marker id="ar-notif" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#0ea5e9"></path></marker></defs>
                    <text x="300" y="22" font-family="Poppins, sans-serif" font-size="14" font-weight="700" fill="#0ea5e9" text-anchor="middle"><tspan class="fr">NOTIFIER UN INCIDENT</tspan><tspan class="en">REPORTING AN INCIDENT</tspan></text>
                    <text x="20" y="82" font-family="Poppins, sans-serif" font-size="14" font-weight="800" fill="#a855f7" text-anchor="start">NIS2</text>
                    <rect x="85" y="48" width="155" height="62" rx="10" fill="rgba(168,85,247,0.13)" stroke="#a855f7" stroke-width="2"></rect>
                    <text x="162.5" y="75.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#a855f7" text-anchor="middle">24 h</text>
                    <text x="162.5" y="94.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Alerte précoce</tspan><tspan class="en">Early warning</tspan></text>
                    <line x1="243" y1="79" x2="258" y2="79" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#ar-notif)"></line>
                    <rect x="263" y="48" width="155" height="62" rx="10" fill="rgba(168,85,247,0.13)" stroke="#a855f7" stroke-width="2"></rect>
                    <text x="340.5" y="75.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#a855f7" text-anchor="middle">72 h</text>
                    <text x="340.5" y="94.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle">Notification</text>
                    <line x1="421" y1="79" x2="436" y2="79" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#ar-notif)"></line>
                    <rect x="441" y="48" width="145" height="62" rx="10" fill="rgba(168,85,247,0.13)" stroke="#a855f7" stroke-width="2"></rect>
                    <text x="513.5" y="75.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#a855f7" text-anchor="middle"><tspan class="fr">1 mois</tspan><tspan class="en">1 month</tspan></text>
                    <text x="513.5" y="94.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Rapport final</tspan><tspan class="en">Final report</tspan></text>
                    <text x="20" y="162" font-family="Poppins, sans-serif" font-size="14" font-weight="800" fill="#3b82f6" text-anchor="start">DORA</text>
                    <rect x="85" y="128" width="155" height="62" rx="10" fill="rgba(59,130,246,0.13)" stroke="#3b82f6" stroke-width="2"></rect>
                    <text x="162.5" y="155.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#3b82f6" text-anchor="middle">4 h</text>
                    <text x="162.5" y="174.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Après classement majeur</tspan><tspan class="en">After major classification</tspan></text>
                    <line x1="243" y1="159" x2="258" y2="159" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#ar-notif)"></line>
                    <rect x="263" y="128" width="155" height="62" rx="10" fill="rgba(59,130,246,0.13)" stroke="#3b82f6" stroke-width="2"></rect>
                    <text x="340.5" y="155.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#3b82f6" text-anchor="middle">72 h</text>
                    <text x="340.5" y="174.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Rapport intermédiaire</tspan><tspan class="en">Intermediate report</tspan></text>
                    <line x1="421" y1="159" x2="436" y2="159" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#ar-notif)"></line>
                    <rect x="441" y="128" width="145" height="62" rx="10" fill="rgba(59,130,246,0.13)" stroke="#3b82f6" stroke-width="2"></rect>
                    <text x="513.5" y="155.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#3b82f6" text-anchor="middle"><tspan class="fr">1 mois</tspan><tspan class="en">1 month</tspan></text>
                    <text x="513.5" y="174.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Rapport final</tspan><tspan class="en">Final report</tspan></text>
                    <text x="20" y="242" font-family="Poppins, sans-serif" font-size="14" font-weight="800" fill="#22c55e" text-anchor="start"><tspan class="fr">RGPD</tspan><tspan class="en">GDPR</tspan></text>
                    <rect x="85" y="208" width="501" height="62" rx="10" fill="rgba(34,197,94,0.13)" stroke="#22c55e" stroke-width="2"></rect>
                    <text x="335.5" y="235.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#22c55e" text-anchor="middle">72 h</text>
                    <text x="335.5" y="254.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Violation de données : notification à la CNIL</tspan><tspan class="en">Personal data breach: notify the authority (CNIL)</tspan></text>
                    <text x="300" y="300" font-family="Poppins, sans-serif" font-size="11.5" font-weight="700" fill="#ef4444" text-anchor="middle"><tspan class="fr">DORA : la première notification part au plus tard 24 h après la détection</tspan><tspan class="en">DORA: the first notification is due no later than 24 h after detection</tspan></text>
                </svg>
                <div class="schema-caption"><span class="fr">Schéma : Délais de notification à connaître — NIS2, DORA et RGPD</span><span class="en">Diagram: Reporting deadlines to know — NIS2, DORA and GDPR</span></div>
            </div>

            <div class="chapter">
                <h5><span class="fr">Chapitre 1 : NIS2 et DORA</span><span class="en">Chapter 1: NIS2 and DORA</span></h5>
                <p><span class="fr"><strong>NIS2</strong> est une directive : chaque État la transpose. <strong>DORA</strong> est un règlement, directement applicable au secteur financier, qui prime sur NIS2 pour les sujets qu'il couvre.</span><span class="en"><strong>NIS2</strong> is a directive: each Member State transposes it. <strong>DORA</strong> is a regulation, directly applicable to the financial sector, and takes precedence over NIS2 on the matters it covers.</span></p>
                <ul>
                    <li><span class="fr"><strong>Responsabilité de la direction :</strong> elle approuve et supervise les mesures de sécurité.</span><span class="en"><strong>Management accountability:</strong> leadership approves and oversees the security measures.</span></li>
                    <li><span class="fr"><strong>Sanctions NIS2 :</strong> des plafonds d'au moins 10 M€ ou 2 % du chiffre d'affaires mondial (entités essentielles), 7 M€ ou 1,4 % (entités importantes).</span><span class="en"><strong>NIS2 fines:</strong> maximum fines of at least €10M or 2% of worldwide turnover (essential entities), €7M or 1.4% (important entities).</span></li>
                    <li><span class="fr"><strong>Chaîne d'approvisionnement :</strong> la sécurité des fournisseurs en fait partie.</span><span class="en"><strong>Supply chain:</strong> supplier security is part of the scope.</span></li>
                </ul>
            </div>

            <div class="chapter">
                <h5><span class="fr">Chapitre 2 : ISO 27001 et analyse de risques</span><span class="en">Chapter 2: ISO 27001 and risk analysis</span></h5>
                <p><span class="fr">L'<strong>ISO 27001</strong> certifie un système de management de la sécurité, pas un produit. <strong>EBIOS RM</strong> aide à identifier les scénarios de risque et à justifier les mesures retenues.</span><span class="en"><strong>ISO 27001</strong> certifies a security management system, not a product. <strong>EBIOS RM</strong> helps identify risk scenarios and justify the chosen controls.</span></p>
                <ul>
                    <li><span class="fr"><strong>Déclaration d'applicabilité :</strong> justifie les mesures retenues ou écartées.</span><span class="en"><strong>Statement of Applicability:</strong> justifies the controls included or excluded.</span></li>
                    <li><span class="fr"><strong>Amélioration continue :</strong> audits internes, revue de direction, cycle PDCA.</span><span class="en"><strong>Continual improvement:</strong> internal audits, management review, PDCA cycle.</span></li>
                </ul>
            </div>

            <div class="schema-box">
                <svg viewBox="0 0 600 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Les cinq ateliers EBIOS Risk Manager" data-fr-aria-label="Les cinq ateliers EBIOS Risk Manager" data-en-aria-label="The five EBIOS Risk Manager workshops">
                    <defs><marker id="ar-ebios" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#0ea5e9"></path></marker></defs>
                    <text x="300" y="22" font-family="Poppins, sans-serif" font-size="14" font-weight="700" fill="#0ea5e9" text-anchor="middle">EBIOS RISK MANAGER</text>
                    <rect x="20" y="45" width="175" height="80" rx="10" fill="rgba(59,130,246,0.13)" stroke="#3b82f6" stroke-width="2"></rect>
                    <text x="107.5" y="81.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#3b82f6" text-anchor="middle"><tspan class="fr">1. Cadrage</tspan><tspan class="en">1. Scoping</tspan></text>
                    <text x="107.5" y="100.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Socle de sécurité</tspan><tspan class="en">Security baseline</tspan></text>
                    <line x1="199" y1="85" x2="209" y2="85" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#ar-ebios)"></line>
                    <rect x="213" y="45" width="175" height="80" rx="10" fill="rgba(59,130,246,0.13)" stroke="#3b82f6" stroke-width="2"></rect>
                    <text x="300.5" y="81.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#3b82f6" text-anchor="middle"><tspan class="fr">2. Sources</tspan><tspan class="en">2. Risk origins</tspan></text>
                    <text x="300.5" y="100.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Qui, et dans quel but</tspan><tspan class="en">Who, and to what end</tspan></text>
                    <line x1="392" y1="85" x2="402" y2="85" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#ar-ebios)"></line>
                    <rect x="406" y="45" width="175" height="80" rx="10" fill="rgba(168,85,247,0.13)" stroke="#a855f7" stroke-width="2"></rect>
                    <text x="493.5" y="81.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#a855f7" text-anchor="middle"><tspan class="fr">3. Stratégique</tspan><tspan class="en">3. Strategic</tspan></text>
                    <text x="493.5" y="100.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Écosystème, tiers</tspan><tspan class="en">Ecosystem, third parties</tspan></text>
                    <line x1="493" y1="129" x2="493" y2="162" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#ar-ebios)"></line>
                    <rect x="406" y="168" width="175" height="80" rx="10" fill="rgba(168,85,247,0.13)" stroke="#a855f7" stroke-width="2"></rect>
                    <text x="493.5" y="204.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#a855f7" text-anchor="middle"><tspan class="fr">4. Opérationnel</tspan><tspan class="en">4. Operational</tspan></text>
                    <text x="493.5" y="223.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Modes d'attaque</tspan><tspan class="en">Attack paths</tspan></text>
                    <line x1="402" y1="208" x2="392" y2="208" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#ar-ebios)"></line>
                    <rect x="213" y="168" width="175" height="80" rx="10" fill="rgba(34,197,94,0.13)" stroke="#22c55e" stroke-width="2"></rect>
                    <text x="300.5" y="204.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#22c55e" text-anchor="middle"><tspan class="fr">5. Traitement</tspan><tspan class="en">5. Treatment</tspan></text>
                    <text x="300.5" y="223.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Plan et risque résiduel</tspan><tspan class="en">Plan and residual risk</tspan></text>
                    <path d="M 209 208 L 107 208 L 107 132" fill="none" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="6 4" marker-end="url(#ar-ebios)"></path>
                    <text x="107" y="233" font-family="Poppins, sans-serif" font-size="12" font-weight="700" fill="#f59e0b" text-anchor="middle"><tspan class="fr">Réévaluer</tspan><tspan class="en">Reassess</tspan></text>
                    <text x="300" y="290" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Cycle stratégique : ateliers 1 à 5 • Cycle opérationnel : ateliers 4 et 5 plus souvent</tspan><tspan class="en">Strategic cycle: workshops 1 to 5 • Operational cycle: workshops 4 and 5 more often</tspan></text>
                </svg>
                <div class="schema-caption"><span class="fr">Schéma : Les 5 ateliers EBIOS RM, une démarche itérative</span><span class="en">Diagram: The 5 EBIOS RM workshops, an iterative approach</span></div>
            </div>

            <div class="chapter">
                <h5><span class="fr">Chapitre 3 : Intégrer la conformité au projet</span><span class="en">Chapter 3: Building compliance into the project</span></h5>
                <p><span class="fr">La sécurité et la protection des données sont des <strong>exigences du cahier des charges</strong>, avec un jalon de validation avant la mise en production.</span><span class="en">Security and data protection are <strong>requirements in the specifications</strong>, with a sign-off milestone before go-live.</span></p>
                <ul>
                    <li><span class="fr"><strong>Cadrage :</strong> classifier les données, consulter RSSI et DPO.</span><span class="en"><strong>Scoping:</strong> classify data, consult the CISO and DPO.</span></li>
                    <li><span class="fr"><strong>Achats :</strong> clauses d'audit, de notification et de réversibilité.</span><span class="en"><strong>Procurement:</strong> audit, notification and exit clauses.</span></li>
                    <li><span class="fr"><strong>Recette :</strong> tests de sécurité et restauration vérifiée.</span><span class="en"><strong>Acceptance:</strong> security testing and a verified restore.</span></li>
                </ul>
            </div>
`,
'workplace': `
            <h4><span class="fr">Cours Détaillé : Poste de Travail &amp; M365</span><span class="en">Detailed Course: Workplace &amp; M365</span></h4>

            <div class="schema-box">
                <svg viewBox="0 0 600 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Parcours d'un poste avec Autopilot et Intune" data-fr-aria-label="Parcours d'un poste avec Autopilot et Intune" data-en-aria-label="Device journey with Autopilot and Intune">
                    <defs><marker id="ar-enrol" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#0ea5e9"></path></marker></defs>
                    <text x="300" y="22" font-family="Poppins, sans-serif" font-size="14" font-weight="700" fill="#0ea5e9" text-anchor="middle"><tspan class="fr">PARCOURS D'UN POSTE NEUF</tspan><tspan class="en">JOURNEY OF A NEW DEVICE</tspan></text>
                    <rect x="20" y="45" width="165" height="80" rx="10" fill="rgba(59,130,246,0.13)" stroke="#3b82f6" stroke-width="2"></rect>
                    <text x="102.5" y="81.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#3b82f6" text-anchor="middle"><tspan class="fr">1. Commande</tspan><tspan class="en">1. Order</tspan></text>
                    <text x="102.5" y="100.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Appareil inscrit</tspan><tspan class="en">Device registered</tspan></text>
                    <line x1="189" y1="85" x2="213" y2="85" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#ar-enrol)"></line>
                    <rect x="218" y="45" width="165" height="80" rx="10" fill="rgba(168,85,247,0.13)" stroke="#a855f7" stroke-width="2"></rect>
                    <text x="300.5" y="81.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#a855f7" text-anchor="middle"><tspan class="fr">2. Livraison</tspan><tspan class="en">2. Delivery</tspan></text>
                    <text x="300.5" y="100.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Directement à l'agent</tspan><tspan class="en">Straight to the employee</tspan></text>
                    <line x1="387" y1="85" x2="411" y2="85" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#ar-enrol)"></line>
                    <rect x="416" y="45" width="165" height="80" rx="10" fill="rgba(14,165,233,0.13)" stroke="#0ea5e9" stroke-width="2"></rect>
                    <text x="498.5" y="81.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#0ea5e9" text-anchor="middle"><tspan class="fr">3. Connexion</tspan><tspan class="en">3. Sign-in</tspan></text>
                    <text x="498.5" y="100.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Identité Entra ID</tspan><tspan class="en">Entra ID identity</tspan></text>
                    <rect x="20" y="150" width="165" height="80" rx="10" fill="rgba(245,158,11,0.13)" stroke="#f59e0b" stroke-width="2"></rect>
                    <text x="102.5" y="186.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#f59e0b" text-anchor="middle"><tspan class="fr">4. Enrôlement</tspan><tspan class="en">4. Enrollment</tspan></text>
                    <text x="102.5" y="205.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle">Intune (MDM)</text>
                    <rect x="218" y="150" width="165" height="80" rx="10" fill="rgba(245,158,11,0.13)" stroke="#f59e0b" stroke-width="2"></rect>
                    <text x="300.5" y="186.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#f59e0b" text-anchor="middle">5. Configuration</text>
                    <text x="300.5" y="205.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Politiques et applis</tspan><tspan class="en">Policies and apps</tspan></text>
                    <rect x="416" y="150" width="165" height="80" rx="10" fill="rgba(34,197,94,0.13)" stroke="#22c55e" stroke-width="2"></rect>
                    <text x="498.5" y="186.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#22c55e" text-anchor="middle"><tspan class="fr">6. Conforme</tspan><tspan class="en">6. Compliant</tspan></text>
                    <text x="498.5" y="205.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Accès aux données</tspan><tspan class="en">Access to data</tspan></text>
                    <text x="300" y="272" font-family="Poppins, sans-serif" font-size="12" font-weight="700" fill="#ef4444" text-anchor="middle"><tspan class="fr">Tester chaque profil sur un groupe pilote avant généralisation</tspan><tspan class="en">Test each profile on a pilot group before rollout</tspan></text>
                </svg>
                <div class="schema-caption"><span class="fr">Schéma : Du fournisseur à l'utilisateur sans image à préparer</span><span class="en">Diagram: From supplier to user with no image to prepare</span></div>
            </div>

            <div class="chapter">
                <h5><span class="fr">Chapitre 1 : Gérer le poste depuis le cloud</span><span class="en">Chapter 1: Managing devices from the cloud</span></h5>
                <p><span class="fr">La gestion moderne remplace l'image préparée à la main par des <strong>politiques</strong> appliquées en continu. Un appareil non conforme peut perdre l'accès aux données.</span><span class="en">Modern management replaces hand-built images with <strong>policies</strong> applied continuously. A non-compliant device can lose access to data.</span></p>
                <ul>
                    <li><span class="fr"><strong>Anneaux de déploiement :</strong> pilote, puis vagues de plus en plus larges.</span><span class="en"><strong>Deployment rings:</strong> a pilot, then progressively larger waves.</span></li>
                    <li><span class="fr"><strong>Windows 10 :</strong> le support standard a pris fin le 14 octobre 2025.</span><span class="en"><strong>Windows 10:</strong> standard support ended on 14 October 2025.</span></li>
                </ul>
            </div>

            <div class="chapter">
                <h5><span class="fr">Chapitre 2 : Identité et accès</span><span class="en">Chapter 2: Identity and access</span></h5>
                <p><span class="fr">L'identité est le nouveau périmètre. <strong>Entra ID</strong> combine authentification forte et <strong>accès conditionnel</strong> pour adapter le contrôle au risque.</span><span class="en">Identity is the new perimeter. <strong>Entra ID</strong> combines strong authentication and <strong>Conditional Access</strong> to match control to risk.</span></p>
                <ul>
                    <li><span class="fr"><strong>Privilèges :</strong> comptes d'administration séparés et temporaires.</span><span class="en"><strong>Privileges:</strong> separate, time-limited admin accounts.</span></li>
                    <li><span class="fr"><strong>Licences :</strong> vérifier le niveau requis avant de concevoir la cible.</span><span class="en"><strong>Licensing:</strong> check the required tier before designing the target.</span></li>
                </ul>
            </div>

            <div class="schema-box">
                <svg viewBox="0 0 600 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Logique de l'accès conditionnel" data-fr-aria-label="Logique de l'accès conditionnel" data-en-aria-label="Conditional Access logic">
                    <defs><marker id="ar-condi" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#0ea5e9"></path></marker></defs>
                    <text x="300" y="22" font-family="Poppins, sans-serif" font-size="14" font-weight="700" fill="#0ea5e9" text-anchor="middle"><tspan class="fr">SI … ALORS …</tspan><tspan class="en">IF … THEN …</tspan></text>
                    <rect x="20" y="45" width="165" height="210" rx="10" fill="rgba(59,130,246,0.13)" stroke="#3b82f6" stroke-width="2"></rect>
                    <text x="102.5" y="121" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#3b82f6" text-anchor="middle"><tspan class="fr">Signaux</tspan><tspan class="en">Signals</tspan></text>
                    <text x="102.5" y="140" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Utilisateur</tspan><tspan class="en">User</tspan></text>
                    <text x="102.5" y="157" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Appareil</tspan><tspan class="en">Device</tspan></text>
                    <text x="102.5" y="174" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle">Application</text>
                    <text x="102.5" y="191" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Lieu et risque</tspan><tspan class="en">Location and risk</tspan></text>
                    <line x1="189" y1="150" x2="213" y2="150" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#ar-condi)"></line>
                    <rect x="218" y="95" width="165" height="110" rx="10" fill="rgba(168,85,247,0.13)" stroke="#a855f7" stroke-width="2"></rect>
                    <text x="300.5" y="138" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#a855f7" text-anchor="middle"><tspan class="fr">Politique</tspan><tspan class="en">Policy</tspan></text>
                    <text x="300.5" y="157" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Évaluation à</tspan><tspan class="en">Evaluated at</tspan></text>
                    <text x="300.5" y="174" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">la connexion</tspan><tspan class="en">sign-in</tspan></text>
                    <line x1="387" y1="125" x2="411" y2="85" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#ar-condi)"></line>
                    <line x1="387" y1="150" x2="411" y2="150" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#ar-condi)"></line>
                    <line x1="387" y1="175" x2="411" y2="218" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#ar-condi)"></line>
                    <rect x="416" y="45" width="165" height="65" rx="10" fill="rgba(34,197,94,0.13)" stroke="#22c55e" stroke-width="2"></rect>
                    <text x="498.5" y="74" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#22c55e" text-anchor="middle"><tspan class="fr">Autoriser</tspan><tspan class="en">Allow</tspan></text>
                    <text x="498.5" y="93" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Accès accordé</tspan><tspan class="en">Access granted</tspan></text>
                    <rect x="416" y="118" width="165" height="65" rx="10" fill="rgba(245,158,11,0.13)" stroke="#f59e0b" stroke-width="2"></rect>
                    <text x="498.5" y="147" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#f59e0b" text-anchor="middle"><tspan class="fr">Exiger</tspan><tspan class="en">Require</tspan></text>
                    <text x="498.5" y="166" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">MFA, poste conforme</tspan><tspan class="en">MFA, compliant device</tspan></text>
                    <rect x="416" y="191" width="165" height="65" rx="10" fill="rgba(239,68,68,0.13)" stroke="#ef4444" stroke-width="2"></rect>
                    <text x="498.5" y="220" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#ef4444" text-anchor="middle"><tspan class="fr">Bloquer</tspan><tspan class="en">Block</tspan></text>
                    <text x="498.5" y="239" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Accès refusé</tspan><tspan class="en">Access denied</tspan></text>
                    <text x="300" y="283" font-family="Poppins, sans-serif" font-size="12" font-weight="700" fill="#ef4444" text-anchor="middle"><tspan class="fr">Mode « rapport seul » d'abord, et comptes d'urgence toujours disponibles</tspan><tspan class="en">Report-only mode first, and emergency accounts always available</tspan></text>
                </svg>
                <div class="schema-caption"><span class="fr">Schéma : Accès conditionnel — signaux, décision, contrôle</span><span class="en">Diagram: Conditional Access — signals, decision, enforcement</span></div>
            </div>

            <div class="chapter">
                <h5><span class="fr">Chapitre 3 : Réussir une migration</span><span class="en">Chapter 3: Running a successful migration</span></h5>
                <p><span class="fr">Une migration se joue sur la <strong>préparation</strong> et l'<strong>accompagnement</strong> autant que sur la technique : inventaire, pilote, vagues, support renforcé après chaque bascule.</span><span class="en">A migration succeeds through <strong>preparation</strong> and <strong>user support</strong> as much as technology: inventory, pilot, waves, reinforced support after each cutover.</span></p>
                <ul>
                    <li><span class="fr"><strong>Critères de passage :</strong> fixés avant chaque vague.</span><span class="en"><strong>Go criteria:</strong> set before each wave.</span></li>
                    <li><span class="fr"><strong>Communiquer :</strong> ce qui change, quand, et qui appeler.</span><span class="en"><strong>Communicate:</strong> what changes, when, and whom to call.</span></li>
                </ul>
            </div>
`,
'finops': `
            <h4><span class="fr">Cours Détaillé : FinOps &amp; Achats IT</span><span class="en">Detailed Course: FinOps &amp; IT Procurement</span></h4>

            <div class="schema-box">
                <svg viewBox="0 0 600 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cycle FinOps et responsabilités" data-fr-aria-label="Cycle FinOps et responsabilités" data-en-aria-label="FinOps cycle and responsibilities">
                    <defs><marker id="ar-finloop" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#0ea5e9"></path></marker></defs>
                    <text x="300" y="22" font-family="Poppins, sans-serif" font-size="14" font-weight="700" fill="#0ea5e9" text-anchor="middle"><tspan class="fr">LE CYCLE FINOPS EN CONTINU</tspan><tspan class="en">THE CONTINUOUS FINOPS CYCLE</tspan></text>
                    <rect x="20" y="45" width="165" height="80" rx="10" fill="rgba(59,130,246,0.13)" stroke="#3b82f6" stroke-width="2"></rect>
                    <text x="102.5" y="81.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#3b82f6" text-anchor="middle"><tspan class="fr">1. Informer</tspan><tspan class="en">1. Inform</tspan></text>
                    <text x="102.5" y="100.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Tags et répartition</tspan><tspan class="en">Tags and allocation</tspan></text>
                    <line x1="189" y1="85" x2="213" y2="85" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#ar-finloop)"></line>
                    <rect x="218" y="45" width="165" height="80" rx="10" fill="rgba(245,158,11,0.13)" stroke="#f59e0b" stroke-width="2"></rect>
                    <text x="300.5" y="81.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#f59e0b" text-anchor="middle"><tspan class="fr">2. Optimiser</tspan><tspan class="en">2. Optimize</tspan></text>
                    <text x="300.5" y="100.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Usage puis tarif</tspan><tspan class="en">Usage, then rate</tspan></text>
                    <line x1="387" y1="85" x2="411" y2="85" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#ar-finloop)"></line>
                    <rect x="416" y="45" width="165" height="80" rx="10" fill="rgba(34,197,94,0.13)" stroke="#22c55e" stroke-width="2"></rect>
                    <text x="498.5" y="81.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#22c55e" text-anchor="middle"><tspan class="fr">3. Opérer</tspan><tspan class="en">3. Operate</tspan></text>
                    <text x="498.5" y="100.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Suivi et règles</tspan><tspan class="en">Tracking and policies</tspan></text>
                    <rect x="20" y="150" width="165" height="80" rx="10" fill="rgba(168,85,247,0.13)" stroke="#a855f7" stroke-width="2"></rect>
                    <text x="102.5" y="186.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#a855f7" text-anchor="middle">Finance</text>
                    <text x="102.5" y="205.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Budget et prévision</tspan><tspan class="en">Budget and forecast</tspan></text>
                    <rect x="218" y="150" width="165" height="80" rx="10" fill="rgba(168,85,247,0.13)" stroke="#a855f7" stroke-width="2"></rect>
                    <text x="300.5" y="186.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#a855f7" text-anchor="middle"><tspan class="fr">Technique</tspan><tspan class="en">Engineering</tspan></text>
                    <text x="300.5" y="205.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle">Architecture, usage</text>
                    <rect x="416" y="150" width="165" height="80" rx="10" fill="rgba(168,85,247,0.13)" stroke="#a855f7" stroke-width="2"></rect>
                    <text x="498.5" y="186.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#a855f7" text-anchor="middle"><tspan class="fr">Métier</tspan><tspan class="en">Business</tspan></text>
                    <text x="498.5" y="205.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Valeur et priorités</tspan><tspan class="en">Value and priorities</tspan></text>
                    <text x="300" y="272" font-family="Poppins, sans-serif" font-size="12" font-weight="700" fill="#ef4444" text-anchor="middle"><tspan class="fr">Objectif : la valeur obtenue pour chaque euro, pas seulement la baisse des coûts</tspan><tspan class="en">Goal: value for every euro spent, not just lower costs</tspan></text>
                </svg>
                <div class="schema-caption"><span class="fr">Schéma : Le cycle FinOps, une responsabilité partagée</span><span class="en">Diagram: The FinOps cycle, a shared responsibility</span></div>
            </div>

            <div class="chapter">
                <h5><span class="fr">Chapitre 1 : Rendre les coûts visibles</span><span class="en">Chapter 1: Making costs visible</span></h5>
                <p><span class="fr">Sans <strong>affectation</strong> des coûts, personne n'agit. Des étiquettes (tags) par application, environnement et responsable permettent le <em>showback</em> puis le <em>chargeback</em>.</span><span class="en">Without cost <strong>allocation</strong>, nobody acts. Tags by application, environment and owner enable <em>showback</em> and then <em>chargeback</em>.</span></p>
                <ul>
                    <li><span class="fr"><strong>Unité de coût :</strong> par utilisateur ou par transaction, pour suivre la valeur.</span><span class="en"><strong>Unit cost:</strong> per user or per transaction, to track value.</span></li>
                    <li><span class="fr"><strong>Alertes :</strong> budgets et détection des dérives.</span><span class="en"><strong>Alerts:</strong> budgets and anomaly detection.</span></li>
                </ul>
            </div>

            <div class="chapter">
                <h5><span class="fr">Chapitre 2 : Acheter et contractualiser</span><span class="en">Chapter 2: Buying and contracting</span></h5>
                <p><span class="fr">Un achat réussi part d'un <strong>besoin écrit</strong> et de critères pondérés avant la réception des offres, avec les achats et le juridique.</span><span class="en">A successful purchase starts from a <strong>written need</strong> and criteria weighted before bids arrive, together with procurement and legal.</span></p>
                <ul>
                    <li><span class="fr"><strong>Comparer en TCO</strong> sur plusieurs années, pas au prix d'appel.</span><span class="en"><strong>Compare TCO</strong> over several years, not the introductory price.</span></li>
                    <li><span class="fr"><strong>Data Act européen :</strong> il facilite le changement de fournisseur cloud ; les frais de changement sont interdits à partir du 12 janvier 2027.</span><span class="en"><strong>EU Data Act:</strong> it makes switching cloud providers easier; switching charges are banned from 12 January 2027.</span></li>
                </ul>
            </div>

            <div class="schema-box">
                <svg viewBox="0 0 600 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Étapes d'un achat IT" data-fr-aria-label="Étapes d'un achat IT" data-en-aria-label="Stages of an IT purchase">
                    <defs><marker id="ar-tender" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#0ea5e9"></path></marker></defs>
                    <text x="300" y="22" font-family="Poppins, sans-serif" font-size="14" font-weight="700" fill="#0ea5e9" text-anchor="middle"><tspan class="fr">LE CYCLE D'UN ACHAT IT</tspan><tspan class="en">THE IT PURCHASING CYCLE</tspan></text>
                    <rect x="20" y="45" width="165" height="80" rx="10" fill="rgba(59,130,246,0.13)" stroke="#3b82f6" stroke-width="2"></rect>
                    <text x="102.5" y="81.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#3b82f6" text-anchor="middle"><tspan class="fr">1. Besoin</tspan><tspan class="en">1. Need</tspan></text>
                    <text x="102.5" y="100.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Cahier des charges</tspan><tspan class="en">Specifications</tspan></text>
                    <line x1="189" y1="85" x2="213" y2="85" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#ar-tender)"></line>
                    <rect x="218" y="45" width="165" height="80" rx="10" fill="rgba(59,130,246,0.13)" stroke="#3b82f6" stroke-width="2"></rect>
                    <text x="300.5" y="81.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#3b82f6" text-anchor="middle"><tspan class="fr">2. Consultation</tspan><tspan class="en">2. Request</tspan></text>
                    <text x="300.5" y="100.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">RFI, RFP ou RFQ</tspan><tspan class="en">RFI, RFP or RFQ</tspan></text>
                    <line x1="387" y1="85" x2="411" y2="85" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#ar-tender)"></line>
                    <rect x="416" y="45" width="165" height="80" rx="10" fill="rgba(168,85,247,0.13)" stroke="#a855f7" stroke-width="2"></rect>
                    <text x="498.5" y="81.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#a855f7" text-anchor="middle"><tspan class="fr">3. Évaluation</tspan><tspan class="en">3. Evaluation</tspan></text>
                    <text x="498.5" y="100.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Grille pondérée</tspan><tspan class="en">Weighted scoring</tspan></text>
                    <rect x="20" y="150" width="165" height="80" rx="10" fill="rgba(245,158,11,0.13)" stroke="#f59e0b" stroke-width="2"></rect>
                    <text x="102.5" y="186.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#f59e0b" text-anchor="middle"><tspan class="fr">4. Contrat</tspan><tspan class="en">4. Contract</tspan></text>
                    <text x="102.5" y="205.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">SLA et clauses</tspan><tspan class="en">SLAs and clauses</tspan></text>
                    <rect x="218" y="150" width="165" height="80" rx="10" fill="rgba(34,197,94,0.13)" stroke="#22c55e" stroke-width="2"></rect>
                    <text x="300.5" y="186.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#22c55e" text-anchor="middle"><tspan class="fr">5. Pilotage</tspan><tspan class="en">5. Management</tspan></text>
                    <text x="300.5" y="205.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Revues de service</tspan><tspan class="en">Service reviews</tspan></text>
                    <rect x="416" y="150" width="165" height="80" rx="10" fill="rgba(239,68,68,0.13)" stroke="#ef4444" stroke-width="2"></rect>
                    <text x="498.5" y="186.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#ef4444" text-anchor="middle"><tspan class="fr">6. Sortie</tspan><tspan class="en">6. Exit</tspan></text>
                    <text x="498.5" y="205.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Réversibilité</tspan><tspan class="en">Reversibility</tspan></text>
                    <text x="300" y="272" font-family="Poppins, sans-serif" font-size="12" font-weight="700" fill="#ef4444" text-anchor="middle"><tspan class="fr">La sortie se négocie à l'entrée</tspan><tspan class="en">Negotiate the exit before you sign</tspan></text>
                </svg>
                <div class="schema-caption"><span class="fr">Schéma : Du besoin à la réversibilité, le cycle d'un achat IT</span><span class="en">Diagram: From need to exit, the lifecycle of an IT purchase</span></div>
            </div>

            <div class="chapter">
                <h5><span class="fr">Chapitre 3 : Piloter le budget du projet</span><span class="en">Chapter 3: Steering the project budget</span></h5>
                <p><span class="fr">Suivre ensemble le <strong>budget</strong>, l'<strong>engagé</strong>, le <strong>réalisé</strong> et le <strong>reste à faire</strong> évite de découvrir un dépassement à la fin.</span><span class="en">Tracking <strong>budget</strong>, <strong>committed</strong>, <strong>actuals</strong> and <strong>estimate to complete</strong> together avoids discovering an overrun at the end.</span></p>
                <ul>
                    <li><span class="fr"><strong>Provision :</strong> une réserve pour les risques identifiés.</span><span class="en"><strong>Contingency:</strong> a reserve for identified risks.</span></li>
                    <li><span class="fr"><strong>Arbitrer tôt</strong> tout écart avec le sponsor.</span><span class="en"><strong>Settle any variance early</strong> with the sponsor.</span></li>
                </ul>
            </div>
`,
'sre': `
            <h4><span class="fr">Cours Détaillé : SRE &amp; Observabilité</span><span class="en">Detailed Course: SRE &amp; Observability</span></h4>

            <div class="schema-box">
                <svg viewBox="0 0 600 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Budget d'erreur selon le niveau de disponibilité" data-fr-aria-label="Budget d'erreur selon le niveau de disponibilité" data-en-aria-label="Error budget by availability level">
                    <defs><marker id="ar-budget" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#0ea5e9"></path></marker></defs>
                    <text x="300" y="22" font-family="Poppins, sans-serif" font-size="14" font-weight="700" fill="#0ea5e9" text-anchor="middle"><tspan class="fr">BUDGET D'ERREUR SUR 30 JOURS</tspan><tspan class="en">ERROR BUDGET OVER 30 DAYS</tspan></text>
                    <rect x="40" y="45" width="520" height="55" rx="10" fill="rgba(239,68,68,0.13)" stroke="#ef4444" stroke-width="2"></rect>
                    <text x="300" y="77.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#ef4444" text-anchor="middle"><tspan class="fr">99 % : environ 7 h 12</tspan><tspan class="en">99%: about 7 h 12</tspan></text>
                    <rect x="100" y="110" width="400" height="55" rx="10" fill="rgba(245,158,11,0.13)" stroke="#f59e0b" stroke-width="2"></rect>
                    <text x="300" y="142.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#f59e0b" text-anchor="middle"><tspan class="fr">99,9 % : environ 43 min</tspan><tspan class="en">99.9%: about 43 min</tspan></text>
                    <rect x="160" y="175" width="280" height="55" rx="10" fill="rgba(34,197,94,0.13)" stroke="#22c55e" stroke-width="2"></rect>
                    <text x="300" y="207.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#22c55e" text-anchor="middle"><tspan class="fr">99,99 % : environ 4 min</tspan><tspan class="en">99.99%: about 4 min</tspan></text>
                    <text x="300" y="265" font-family="Poppins, sans-serif" font-size="12" font-weight="700" fill="#ef4444" text-anchor="middle"><tspan class="fr">Chaque « 9 » ajouté divise le budget par dix et renchérit le service</tspan><tspan class="en">Each extra “9” divides the budget by ten and makes the service costlier</tspan></text>
                </svg>
                <div class="schema-caption"><span class="fr">Schéma : Indisponibilité tolérée sur 30 jours</span><span class="en">Diagram: Tolerated downtime over 30 days</span></div>
            </div>

            <div class="chapter">
                <h5><span class="fr">Chapitre 1 : Définir la fiabilité attendue</span><span class="en">Chapter 1: Defining the expected reliability</span></h5>
                <p><span class="fr">La <strong>SRE</strong> applique les méthodes de l'ingénierie logicielle à l'exploitation. Elle part d'un constat : viser 100 % coûte très cher et n'est pas réaliste.</span><span class="en"><strong>SRE</strong> applies software engineering methods to operations. It starts from a fact: aiming for 100% is very costly and unrealistic.</span></p>
                <ul>
                    <li><span class="fr"><strong>Choisir peu d'indicateurs,</strong> proches de ce que vit l'utilisateur.</span><span class="en"><strong>Choose few indicators,</strong> close to what users experience.</span></li>
                    <li><span class="fr"><strong>Décider à l'avance</strong> ce qui se passe quand le budget est épuisé.</span><span class="en"><strong>Decide in advance</strong> what happens when the budget is spent.</span></li>
                </ul>
            </div>

            <div class="chapter">
                <h5><span class="fr">Chapitre 2 : Observer et alerter</span><span class="en">Chapter 2: Observing and alerting</span></h5>
                <p><span class="fr">Une alerte doit signaler un <strong>impact</strong> ou sa proximité, et indiquer quoi faire. Les autres signaux vont dans les tableaux de bord.</span><span class="en">An alert should flag an <strong>impact</strong> or its imminence, and say what to do. Other signals belong on dashboards.</span></p>
                <ul>
                    <li><span class="fr"><strong>Runbook</strong> lié à chaque alerte.</span><span class="en"><strong>A runbook</strong> linked to every alert.</span></li>
                    <li><span class="fr"><strong>Revue régulière</strong> pour supprimer le bruit.</span><span class="en"><strong>Regular review</strong> to remove noise.</span></li>
                </ul>
            </div>

            <div class="schema-box">
                <svg viewBox="0 0 600 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="De la collecte à l'action" data-fr-aria-label="De la collecte à l'action" data-en-aria-label="From collection to action">
                    <defs><marker id="ar-obs" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#0ea5e9"></path></marker></defs>
                    <text x="300" y="22" font-family="Poppins, sans-serif" font-size="14" font-weight="700" fill="#0ea5e9" text-anchor="middle"><tspan class="fr">LA BOUCLE D'OBSERVABILITÉ</tspan><tspan class="en">THE OBSERVABILITY LOOP</tspan></text>
                    <rect x="20" y="45" width="165" height="80" rx="10" fill="rgba(59,130,246,0.13)" stroke="#3b82f6" stroke-width="2"></rect>
                    <text x="102.5" y="81.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#3b82f6" text-anchor="middle"><tspan class="fr">Métriques</tspan><tspan class="en">Metrics</tspan></text>
                    <text x="102.5" y="100.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Tendances</tspan><tspan class="en">Trends</tspan></text>
                    <line x1="189" y1="85" x2="213" y2="85" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#ar-obs)"></line>
                    <rect x="218" y="45" width="165" height="80" rx="10" fill="rgba(168,85,247,0.13)" stroke="#a855f7" stroke-width="2"></rect>
                    <text x="300.5" y="81.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#a855f7" text-anchor="middle"><tspan class="fr">Journaux</tspan><tspan class="en">Logs</tspan></text>
                    <text x="300.5" y="100.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Détails</tspan><tspan class="en">Details</tspan></text>
                    <line x1="387" y1="85" x2="411" y2="85" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#ar-obs)"></line>
                    <rect x="416" y="45" width="165" height="80" rx="10" fill="rgba(14,165,233,0.13)" stroke="#0ea5e9" stroke-width="2"></rect>
                    <text x="498.5" y="81.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#0ea5e9" text-anchor="middle">Traces</text>
                    <text x="498.5" y="100.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Parcours</tspan><tspan class="en">Request paths</tspan></text>
                    <rect x="20" y="150" width="165" height="80" rx="10" fill="rgba(245,158,11,0.13)" stroke="#f59e0b" stroke-width="2"></rect>
                    <text x="102.5" y="186.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#f59e0b" text-anchor="middle"><tspan class="fr">Alerte sur SLO</tspan><tspan class="en">SLO alert</tspan></text>
                    <text x="102.5" y="205.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Impact utilisateur</tspan><tspan class="en">User impact</tspan></text>
                    <rect x="218" y="150" width="165" height="80" rx="10" fill="rgba(239,68,68,0.13)" stroke="#ef4444" stroke-width="2"></rect>
                    <text x="300.5" y="186.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#ef4444" text-anchor="middle"><tspan class="fr">Diagnostic</tspan><tspan class="en">Diagnosis</tspan></text>
                    <text x="300.5" y="205.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Cause probable</tspan><tspan class="en">Likely cause</tspan></text>
                    <rect x="416" y="150" width="165" height="80" rx="10" fill="rgba(34,197,94,0.13)" stroke="#22c55e" stroke-width="2"></rect>
                    <text x="498.5" y="186.5" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#22c55e" text-anchor="middle"><tspan class="fr">Amélioration</tspan><tspan class="en">Improvement</tspan></text>
                    <text x="498.5" y="205.5" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="currentColor" text-anchor="middle">Post-mortem</text>
                    <text x="300" y="272" font-family="Poppins, sans-serif" font-size="12" font-weight="700" fill="#ef4444" text-anchor="middle"><tspan class="fr">Une bonne alerte appelle une action ; sinon c'est du bruit</tspan><tspan class="en">A good alert calls for action; otherwise it is noise</tspan></text>
                </svg>
                <div class="schema-caption"><span class="fr">Schéma : De la télémétrie à l'amélioration continue</span><span class="en">Diagram: From telemetry to continual improvement</span></div>
            </div>

            <div class="chapter">
                <h5><span class="fr">Chapitre 3 : Articuler SRE et ITIL</span><span class="en">Chapter 3: Combining SRE and ITIL</span></h5>
                <p><span class="fr">Les deux se complètent : <strong>ITIL</strong> structure les pratiques de service (incidents, problèmes, changements), la <strong>SRE</strong> les outille par la mesure et l'automatisation.</span><span class="en">They complement each other: <strong>ITIL</strong> structures service practices (incidents, problems, changes), and <strong>SRE</strong> equips them with measurement and automation.</span></p>
                <ul>
                    <li><span class="fr"><strong>Changements :</strong> petits, fréquents et réversibles.</span><span class="en"><strong>Changes:</strong> small, frequent and reversible.</span></li>
                    <li><span class="fr"><strong>DORA (métriques) :</strong> fréquence, délai, taux d'échec, rétablissement.</span><span class="en"><strong>DORA (metrics):</strong> frequency, lead time, failure rate, recovery.</span></li>
                </ul>
            </div>
`,
'scrum': `
            <h4><span class="fr">Cours Détaillé : Agile Scrum</span><span class="en">Detailed Course: Agile Scrum</span></h4>

            <div class="schema-box">
                <svg viewBox="0 -18 600 442" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Schéma du cycle itératif Agile Scrum" data-fr-aria-label="Schéma du cycle itératif Agile Scrum" data-en-aria-label="Diagram of the Agile Scrum iterative cycle">
                    <defs>
                        <marker id="arrow-scrum" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0ea5e9"></path>
                        </marker>
                        <marker id="arrow-retro" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#a855f7"></path>
                        </marker>
                    </defs>
                    <!-- Ligne 1 : Backlog -> Sprint Planning -> Sprint -->
                    <rect x="16" y="45" width="160" height="145" rx="12" fill="rgba(14,165,233,0.12)" stroke="#0ea5e9" stroke-width="2"></rect>
                    <text x="96" y="74" font-family="Poppins, sans-serif" font-size="14" font-weight="700" fill="#0ea5e9" text-anchor="middle">Product Backlog</text>
                    <rect x="34" y="90" width="124" height="18" rx="4" fill="#0ea5e9" opacity="0.85"></rect>
                    <rect x="34" y="115" width="124" height="18" rx="4" fill="#0ea5e9" opacity="0.6"></rect>
                    <rect x="34" y="140" width="124" height="18" rx="4" fill="#0ea5e9" opacity="0.35"></rect>
                    <text x="96" y="178" font-family="Inter, sans-serif" font-size="12" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Priorisé par le PO</tspan><tspan class="en">Ordered by the PO</tspan></text>

                    <line x1="180" y1="118" x2="214" y2="118" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#arrow-scrum)"></line>

                    <rect x="220" y="55" width="165" height="125" rx="12" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="2"></rect>
                    <text x="302" y="84" font-family="Poppins, sans-serif" font-size="14" font-weight="700" fill="#3b82f6" text-anchor="middle">Sprint Planning</text>
                    <line x1="238" y1="98" x2="366" y2="98" stroke="#3b82f6" stroke-opacity="0.35"></line>
                    <text x="302" y="124" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="currentColor" text-anchor="middle">Sprint Backlog</text>
                    <text x="302" y="150" font-family="Inter, sans-serif" font-size="12" fill="currentColor" text-anchor="middle"><tspan class="fr">Sprint Goal fixé</tspan><tspan class="en">Sprint Goal set</tspan></text>

                    <line x1="389" y1="118" x2="423" y2="118" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#arrow-scrum)"></line>

                    <circle cx="505" cy="122" r="74" fill="rgba(14,165,233,0.08)" stroke="#0ea5e9" stroke-width="3" stroke-dasharray="8 4"></circle>
                    <text x="505" y="116" font-family="Poppins, sans-serif" font-size="17" font-weight="800" fill="#0ea5e9" text-anchor="middle">SPRINT</text>
                    <text x="505" y="138" font-family="Inter, sans-serif" font-size="12.5" font-weight="600" fill="currentColor" text-anchor="middle"><tspan class="fr">1 à 4 semaines</tspan><tspan class="en">1 to 4 weeks</tspan></text>

                    <path d="M 480 48 C 480 24, 530 24, 530 48" fill="none" stroke="#f59e0b" stroke-width="2.5" marker-end="url(#arrow-scrum)"></path>
                    <rect x="432" y="-12" width="146" height="26" rx="13" fill="rgba(245,158,11,0.18)" stroke="#f59e0b" stroke-width="1.5"></rect>
                    <text x="505" y="5" font-family="Poppins, sans-serif" font-size="12" font-weight="700" fill="#f59e0b" text-anchor="middle">Daily Scrum (15m)</text>

                    <path d="M 505 198 L 505 232" fill="none" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#arrow-scrum)"></path>

                    <!-- Ligne 2 : Retrospective <- Incrément & Review -->
                    <rect x="330" y="238" width="254" height="82" rx="12" fill="rgba(34,197,94,0.15)" stroke="#22c55e" stroke-width="2"></rect>
                    <text x="457" y="270" font-family="Poppins, sans-serif" font-size="15" font-weight="700" fill="#22c55e" text-anchor="middle"><tspan class="fr">Incrément Validé (DoD)</tspan><tspan class="en">Done Increment (DoD)</tspan></text>
                    <text x="457" y="295" font-family="Inter, sans-serif" font-size="12.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Sprint Review (Démo parties prenantes)</tspan><tspan class="en">Sprint Review (Stakeholder demo)</tspan></text>

                    <line x1="326" y1="279" x2="288" y2="279" stroke="#a855f7" stroke-width="2.5" marker-end="url(#arrow-retro)"></line>

                    <rect x="36" y="238" width="246" height="82" rx="12" fill="rgba(168,85,247,0.14)" stroke="#a855f7" stroke-width="2"></rect>
                    <text x="159" y="270" font-family="Poppins, sans-serif" font-size="15" font-weight="700" fill="#a855f7" text-anchor="middle">Sprint Retrospective</text>
                    <text x="159" y="295" font-family="Inter, sans-serif" font-size="12.5" font-weight="500" fill="currentColor" text-anchor="middle"><tspan class="fr">Inspection &amp; Adaptation continue</tspan><tspan class="en">Continuous Inspect &amp; Adapt</tspan></text>

                    <path d="M 159 322 Q 159 385 302 385 Q 302 250 302 186" fill="none" stroke="#a855f7" stroke-width="2.2" stroke-dasharray="6 4" marker-end="url(#arrow-retro)"></path>
                    <text x="230" y="403" font-family="Inter, sans-serif" font-size="11.5" font-weight="600" fill="#a855f7" text-anchor="middle"><tspan class="fr">Amélioration Sprint suivant</tspan><tspan class="en">Next Sprint improvement</tspan></text>
                </svg>
                <div class="schema-caption"><span class="fr">Schéma : Boucle empirique Agile Scrum — des besoins priorisés jusqu'à l'incrément validé</span><span class="en">Diagram: Agile Scrum empirical loop — from prioritized needs to the validated Increment</span></div>
            </div>
            
            <div class="chapter">
                <h5><span class="fr">Chapitre 1 : Philosophie, Piliers et Valeurs</span><span class="en">Chapter 1: Philosophy, Pillars and Values</span></h5>
                <p><span class="fr">Scrum n'est pas une méthode mais un "framework" léger. Il repose sur l'<strong>empirisme</strong> (la connaissance vient de l'expérience et des décisions basées sur des faits observés) et sur le Lean thinking (réduire le gaspillage).</span><span class="en">Scrum is not a method but a lightweight "framework". It is founded on <strong>empiricism</strong> (knowledge comes from experience and from decisions based on observed facts) and on Lean thinking (reducing waste).</span></p>
                <p><span class="fr"><strong>Les 3 piliers empiriques :</strong></span><span class="en"><strong>The 3 empirical pillars:</strong></span></p>
                <ul>
                    <li><span class="fr"><strong>Transparence :</strong> Le travail émergent et le processus doivent être visibles (ex: Backlog accessible à tous).</span><span class="en"><strong>Transparency:</strong> Emergent work and the process must be visible (e.g. a Backlog accessible to everyone).</span></li>
                    <li><span class="fr"><strong>Inspection :</strong> Les utilisateurs Scrum doivent fréquemment inspecter les artefacts pour détecter les variances indésirables.</span><span class="en"><strong>Inspection:</strong> Scrum users must frequently inspect the artifacts to detect undesirable variances.</span></li>
                    <li><span class="fr"><strong>Adaptation :</strong> Si un aspect dévie, le processus ou les éléments produits doivent être ajustés au plus vite.</span><span class="en"><strong>Adaptation:</strong> If any aspect deviates, the process or the material being produced must be adjusted as soon as possible.</span></li>
                </ul>
                <p><span class="fr"><strong>Les 5 valeurs Scrum :</strong> Pour que Scrum fonctionne, l'équipe doit incarner l'Engagement, le Focus, l'Ouverture, le Respect et le Courage.</span><span class="en"><strong>The 5 Scrum values:</strong> For Scrum to work, the team must embody Commitment, Focus, Openness, Respect and Courage.</span></p>
            </div>
            
            <div class="chapter">
                <h5><span class="fr">Chapitre 2 : Les Rôles (Accountabilities)</span><span class="en">Chapter 2: The Roles (Accountabilities)</span></h5>
                <p><span class="fr">L'équipe Scrum (généralement 10 personnes ou moins) ne possède pas de hiérarchie interne. Elle inclut :</span><span class="en">The Scrum Team (typically 10 or fewer people) has no internal hierarchy. It includes:</span></p>
                <ul>
                    <li><span class="fr"><strong>Le Product Owner (PO) :</strong> Unique responsable de maximiser la valeur du produit. Il gère le Product Backlog, définit les priorités et s'assure que l'équipe comprend les items. Il est la voix du client.</span><span class="en"><strong>The Product Owner (PO):</strong> Solely accountable for maximizing the value of the product. Manages the Product Backlog, sets priorities and ensures the team understands the items. The voice of the customer.</span></li>
                    <li><span class="fr"><strong>Le Scrum Master (SM) :</strong> Garant de la compréhension de Scrum. C'est un véritable "leader-serviteur" qui aide l'équipe à s'améliorer et élimine les obstacles (impediments) externes.</span><span class="en"><strong>The Scrum Master (SM):</strong> Accountable for Scrum being understood. A true "servant-leader" who helps the team improve and removes external impediments.</span></li>
                    <li><span class="fr"><strong>Les Développeurs :</strong> Professionnels qui réalisent le travail pour créer un incrément utilisable à chaque Sprint. Ils sont pluridisciplinaires et s'auto-organisent pour accomplir le Sprint Goal.</span><span class="en"><strong>The Developers:</strong> Professionals who do the work to create a usable Increment every Sprint. They are cross-functional and self-managing to achieve the Sprint Goal.</span></li>
                </ul>
            </div>

            <div class="chapter">
                <h5><span class="fr">Chapitre 3 : Les Événements et Artefacts</span><span class="en">Chapter 3: Events and Artifacts</span></h5>
                <p><span class="fr"><strong>Les 3 Artefacts et leurs engagements :</strong></span><span class="en"><strong>The 3 Artifacts and their commitments:</strong></span></p>
                <ul>
                    <li><span class="fr"><strong>Product Backlog :</strong> Engagé par le <em>Product Goal</em> (objectif à long terme).</span><span class="en"><strong>Product Backlog:</strong> Commitment: the <em>Product Goal</em> (long-term objective).</span></li>
                    <li><span class="fr"><strong>Sprint Backlog :</strong> Engagé par le <em>Sprint Goal</em> (pourquoi le sprint est précieux).</span><span class="en"><strong>Sprint Backlog:</strong> Commitment: the <em>Sprint Goal</em> (why the Sprint is valuable).</span></li>
                    <li><span class="fr"><strong>Incrément :</strong> Engagé par la <em>Definition of Done (DoD)</em> (critères qualité requis pour que l'incrément soit utilisable).</span><span class="en"><strong>Increment:</strong> Commitment: the <em>Definition of Done (DoD)</em> (quality criteria required for the Increment to be usable).</span></li>
                </ul>
                <p><span class="fr"><strong>Les Cérémonies au sein du Sprint :</strong> Le Sprint Planning (Que faire et Comment?), le Daily Scrum (Inspection quotidienne de 15 min), la Sprint Review (Démonstration aux parties prenantes) et la Sprint Retrospective (Amélioration des processus de l'équipe).</span><span class="en"><strong>The events within the Sprint:</strong> Sprint Planning (What to do and How?), the Daily Scrum (15-min daily inspection), the Sprint Review (demonstration to stakeholders) and the Sprint Retrospective (improving the team's processes).</span></p>
            </div>
`,
'lean-safe': `
            <h4><span class="fr">Cours Détaillé : Kanban, SAFe &amp; eXtreme Programming</span><span class="en">Detailed Course: Kanban, SAFe &amp; eXtreme Programming</span></h4>

            <div class="schema-box">
                <svg viewBox="0 0 600 470" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Schéma du flux tiré Kanban (WIP Limit) et de la synchronisation SAFe" data-fr-aria-label="Schéma du flux tiré Kanban (WIP Limit) et de la synchronisation SAFe" data-en-aria-label="Diagram of Kanban pull flow (WIP Limit) and SAFe synchronization">
                    <defs>
                        <marker id="arrow-lean" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0ea5e9"></path>
                        </marker>
                    </defs>
                    <rect x="16" y="12" width="568" height="222" rx="14" fill="rgba(14,165,233,0.06)" stroke="#0ea5e9" stroke-width="2"></rect>
                    <text x="300" y="38" font-family="Poppins, sans-serif" font-size="14.5" font-weight="800" fill="#0ea5e9" text-anchor="middle"><tspan class="fr">1. FLUX TIRÉ KANBAN &amp; LIMITES WIP</tspan><tspan class="en">1. KANBAN PULL FLOW &amp; WIP LIMITS</tspan></text>

                    <rect x="34" y="52" width="154" height="108" rx="10" fill="rgba(148,163,184,0.14)" stroke="#94a3b8" stroke-width="1.5"></rect>
                    <text x="111" y="74" font-family="Poppins, sans-serif" font-size="13" font-weight="700" fill="currentColor" text-anchor="middle">Backlog</text>
                    <rect x="48" y="84" width="126" height="18" rx="4" fill="#0ea5e9" opacity="0.75"></rect>
                    <rect x="48" y="108" width="126" height="18" rx="4" fill="#0ea5e9" opacity="0.55"></rect>
                    <rect x="48" y="132" width="126" height="18" rx="4" fill="#0ea5e9" opacity="0.35"></rect>

                    <line x1="192" y1="106" x2="216" y2="106" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#arrow-lean)"></line>

                    <rect x="220" y="52" width="166" height="108" rx="10" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="2"></rect>
                    <text x="303" y="74" font-family="Poppins, sans-serif" font-size="13" font-weight="700" fill="#f59e0b" text-anchor="middle"><tspan class="fr">En Cours (WIP ≤ 3)</tspan><tspan class="en">Doing (WIP ≤ 3)</tspan></text>
                    <rect x="234" y="86" width="138" height="26" rx="5" fill="#f59e0b" opacity="0.85"></rect>
                    <rect x="234" y="118" width="138" height="26" rx="5" fill="#f59e0b" opacity="0.65"></rect>

                    <line x1="390" y1="106" x2="414" y2="106" stroke="#22c55e" stroke-width="2.5" marker-end="url(#arrow-lean)"></line>

                    <rect x="418" y="52" width="148" height="108" rx="10" fill="rgba(34,197,94,0.14)" stroke="#22c55e" stroke-width="1.5"></rect>
                    <text x="492" y="74" font-family="Poppins, sans-serif" font-size="13" font-weight="700" fill="#22c55e" text-anchor="middle"><tspan class="fr">Terminé</tspan><tspan class="en">Done</tspan></text>
                    <rect x="432" y="86" width="120" height="24" rx="5" fill="#22c55e" opacity="0.85"></rect>
                    <rect x="432" y="116" width="120" height="24" rx="5" fill="#22c55e" opacity="0.65"></rect>

                    <rect x="34" y="170" width="532" height="50" rx="10" fill="var(--card-bg)" stroke="#0ea5e9" stroke-width="1.5"></rect>
                    <text x="300" y="191" font-family="Poppins, sans-serif" font-size="13" font-weight="700" fill="#0ea5e9" text-anchor="middle"><tspan class="fr">Loi de Little : Cycle Time = WIP / Débit</tspan><tspan class="en">Little's Law: Cycle Time = WIP / Throughput</tspan></text>
                    <text x="300" y="210" font-family="Inter, sans-serif" font-size="12" fill="currentColor" text-anchor="middle"><tspan class="fr">Limiter le travail en cours (WIP) accélère la livraison et expose les goulots</tspan><tspan class="en">Limiting work in progress (WIP) speeds delivery and exposes bottlenecks</tspan></text>

                    <rect x="16" y="248" width="568" height="210" rx="14" fill="rgba(59,130,246,0.06)" stroke="#3b82f6" stroke-width="2"></rect>
                    <text x="300" y="274" font-family="Poppins, sans-serif" font-size="14.5" font-weight="800" fill="#3b82f6" text-anchor="middle"><tspan class="fr">2. AGILITÉ À L'ÉCHELLE (SAFe — ART)</tspan><tspan class="en">2. SCALED AGILE (SAFe — ART)</tspan></text>

                    <rect x="34" y="286" width="532" height="38" rx="8" fill="rgba(168,85,247,0.16)" stroke="#a855f7" stroke-width="1.5"></rect>
                    <text x="300" y="310" font-family="Poppins, sans-serif" font-size="13" font-weight="700" fill="#a855f7" text-anchor="middle"><tspan class="fr">PI Planning (Synchronisation collective 8 à 12 semaines)</tspan><tspan class="en">PI Planning (8 to 12-week collective alignment)</tspan></text>

                    <rect x="34" y="334" width="168" height="54" rx="8" fill="rgba(14,165,233,0.15)" stroke="#0ea5e9" stroke-width="1.5"></rect>
                    <text x="118" y="357" font-family="Poppins, sans-serif" font-size="13" font-weight="700" fill="currentColor" text-anchor="middle"><tspan class="fr">Équipe Infra</tspan><tspan class="en">Infra Team</tspan></text>
                    <text x="118" y="376" font-family="Inter, sans-serif" font-size="11.5" fill="#64748b" text-anchor="middle"><tspan class="fr">Cloud &amp; Réseau</tspan><tspan class="en">Cloud &amp; Network</tspan></text>

                    <rect x="216" y="334" width="168" height="54" rx="8" fill="rgba(14,165,233,0.15)" stroke="#0ea5e9" stroke-width="1.5"></rect>
                    <text x="300" y="357" font-family="Poppins, sans-serif" font-size="13" font-weight="700" fill="currentColor" text-anchor="middle"><tspan class="fr">Équipe Cyber</tspan><tspan class="en">Cyber Team</tspan></text>
                    <text x="300" y="376" font-family="Inter, sans-serif" font-size="11.5" fill="#64748b" text-anchor="middle">IAM &amp; SecOps</text>

                    <rect x="398" y="334" width="168" height="54" rx="8" fill="rgba(14,165,233,0.15)" stroke="#0ea5e9" stroke-width="1.5"></rect>
                    <text x="482" y="357" font-family="Poppins, sans-serif" font-size="13" font-weight="700" fill="currentColor" text-anchor="middle"><tspan class="fr">Équipe Apps</tspan><tspan class="en">Apps Team</tspan></text>
                    <text x="482" y="376" font-family="Inter, sans-serif" font-size="11.5" fill="#64748b" text-anchor="middle"><tspan class="fr">Métiers &amp; Data</tspan><tspan class="en">Business &amp; Data</tspan></text>

                    <rect x="34" y="398" width="532" height="48" rx="8" fill="rgba(34,197,94,0.16)" stroke="#22c55e" stroke-width="1.5"></rect>
                    <text x="300" y="419" font-family="Poppins, sans-serif" font-size="13" font-weight="700" fill="#22c55e" text-anchor="middle">System Demo &amp; Inspect &amp; Adapt (I&amp;A)</text>
                    <text x="300" y="437" font-family="Inter, sans-serif" font-size="11.5" fill="currentColor" text-anchor="middle"><tspan class="fr">Intégration continue multi-équipes pilotée par le RTE</tspan><tspan class="en">Multi-team continuous integration led by the RTE</tspan></text>
                </svg>
                <div class="schema-caption"><span class="fr">Schéma : Flux tiré Kanban (limitation du WIP) et synchronisation multi-équipes via l'Agile Release Train SAFe</span><span class="en">Diagram: Kanban pull flow (WIP limits) and multi-team synchronization through the SAFe Agile Release Train</span></div>
            </div>

            <div class="chapter">
                <h5><span class="fr">Chapitre 1 : Kanban &amp; Lean IT — Maîtriser le Flux Continu</span><span class="en">Chapter 1: Kanban &amp; Lean IT — Mastering Continuous Flow</span></h5>
                <p><span class="fr">Contrairement à Scrum qui découpe le temps en Sprints fixes, <strong>Kanban</strong> régule un flux continu de demandes. Il est particulièrement adapté au RUN, au support N3 et au traitement des demandes de changements (RFC).</span><span class="en">Unlike Scrum, which slices time into fixed Sprints, <strong>Kanban</strong> regulates a continuous flow of demand. It is particularly suited to RUN operations, L3 support and the handling of Requests for Change (RFCs).</span></p>
                <ul>
                    <li><span class="fr"><strong>Limitation explicite du WIP (Work In Progress) :</strong> Plafonner le nombre de tâches simultanées évite le multitâche coûteux et révèle immédiatement les goulots d'étranglement.</span><span class="en"><strong>Explicit WIP (Work In Progress) limits:</strong> Capping the number of simultaneous tasks avoids costly multitasking and immediately reveals bottlenecks.</span></li>
                    <li><span class="fr"><strong>Loi de Little :</strong> Le temps de cycle moyen est directement proportionnel au stock d'en-cours (<em>Cycle Time = WIP / Throughput</em>).</span><span class="en"><strong>Little's Law:</strong> Average cycle time is directly proportional to the amount of work in progress (<em>Cycle Time = WIP / Throughput</em>).</span></li>
                </ul>
            </div>

            <div class="chapter">
                <h5><span class="fr">Chapitre 2 : SAFe (Scaled Agile Framework)</span><span class="en">Chapter 2: SAFe (Scaled Agile Framework)</span></h5>
                <p><span class="fr">Lorsque plusieurs équipes techniques (Réseau, Sécurité, Cloud, Applicatifs) travaillent sur un même programme, <strong>SAFe</strong> synchronise leur cadence autour d'un <strong>Agile Release Train (ART)</strong> de 50 à 125 personnes animé par le <em>Release Train Engineer (RTE)</em>.</span><span class="en">When several technical teams (Network, Security, Cloud, Applications) work on the same program, <strong>SAFe</strong> synchronizes their cadence around an <strong>Agile Release Train (ART)</strong> of 50 to 125 people facilitated by the <em>Release Train Engineer (RTE)</em>.</span></p>
                <p><span class="fr">Tous les 8 à 12 semaines, le <strong>PI Planning</strong> réunit l'ensemble des acteurs pour aligner les objectifs du Program Increment et cartographier les dépendances critiques sur le <em>Program Board</em>.</span><span class="en">Every 8 to 12 weeks, <strong>PI Planning</strong> brings everyone together to align the Program Increment objectives and map critical dependencies on the <em>Program Board</em>.</span></p>
            </div>

            <div class="chapter">
                <h5><span class="fr">Chapitre 3 : eXtreme Programming (XP) &amp; Qualité Technique</span><span class="en">Chapter 3: eXtreme Programming (XP) &amp; Technical Quality</span></h5>
                <p><span class="fr">XP apporte les pratiques d'ingénierie indispensables pour maintenir la vélocité sans accumuler de dette technique : <strong>TDD</strong> (écrire le test avant le code), <strong>Pair Programming</strong>, <strong>Intégration Continue (CI)</strong> et simplicité de conception (<strong>YAGNI</strong>). En infrastructure, ces pratiques s'appliquent directement aux scripts PowerShell, Terraform et Ansible.</span><span class="en">XP brings the engineering practices needed to sustain velocity without piling up technical debt: <strong>TDD</strong> (write the test before the code), <strong>Pair Programming</strong>, <strong>Continuous Integration (CI)</strong> and simple design (<strong>YAGNI</strong>). In infrastructure, these practices apply directly to PowerShell, Terraform and Ansible scripts.</span></p>
            </div>
`,
'vmodel': `
            <h4><span class="fr">Cours Détaillé : Le Cycle en V</span><span class="en">Detailed Course: The V-Model</span></h4>

            <div class="schema-box">
                <svg viewBox="0 0 600 325" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Schéma du Cycle en V et correspondance des tests" data-fr-aria-label="Schéma du Cycle en V et correspondance des tests" data-en-aria-label="Diagram of the V-Model and test mapping">
                    <defs>
                        <marker id="arrow-v" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0ea5e9"></path>
                        </marker>
                    </defs>
                    <text x="125" y="24" font-family="Poppins, sans-serif" font-size="13.5" font-weight="800" fill="#0ea5e9" text-anchor="middle"><tspan class="fr">CONCEPTION (DESCENDANTE)</tspan><tspan class="en">DESIGN (DESCENDING)</tspan></text>
                    <text x="475" y="24" font-family="Poppins, sans-serif" font-size="13.5" font-weight="800" fill="#22c55e" text-anchor="middle"><tspan class="fr">VALIDATION (ASCENDANTE)</tspan><tspan class="en">VALIDATION (ASCENDING)</tspan></text>

                    <rect x="14" y="42" width="196" height="44" rx="8" fill="rgba(14,165,233,0.14)" stroke="#0ea5e9" stroke-width="2"></rect>
                    <text x="112" y="69" font-family="Poppins, sans-serif" font-size="12.5" font-weight="700" fill="currentColor" text-anchor="middle"><tspan class="fr">1. Expression des Besoins</tspan><tspan class="en">1. Requirements</tspan></text>

                    <line x1="214" y1="64" x2="386" y2="64" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#arrow-v)"></line>
                    <text x="300" y="56" font-family="Inter, sans-serif" font-size="11.5" font-weight="600" fill="#64748b" text-anchor="middle"><tspan class="fr">Valide le besoin</tspan><tspan class="en">Validates need</tspan></text>

                    <rect x="390" y="42" width="196" height="44" rx="8" fill="rgba(34,197,94,0.14)" stroke="#22c55e" stroke-width="2"></rect>
                    <text x="488" y="69" font-family="Poppins, sans-serif" font-size="12.5" font-weight="700" fill="currentColor" text-anchor="middle"><tspan class="fr">Recette Utilisateur (UAT)</tspan><tspan class="en">User Acceptance (UAT)</tspan></text>

                    <rect x="44" y="102" width="196" height="44" rx="8" fill="rgba(14,165,233,0.14)" stroke="#0ea5e9" stroke-width="2"></rect>
                    <text x="142" y="129" font-family="Poppins, sans-serif" font-size="12.5" font-weight="700" fill="currentColor" text-anchor="middle"><tspan class="fr">2. Spécifications Fonct.</tspan><tspan class="en">2. Functional Specs</tspan></text>

                    <line x1="244" y1="124" x2="356" y2="124" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#arrow-v)"></line>
                    <text x="300" y="116" font-family="Inter, sans-serif" font-size="11.5" font-weight="600" fill="#64748b" text-anchor="middle"><tspan class="fr">Vérifie</tspan><tspan class="en">Verifies</tspan></text>

                    <rect x="360" y="102" width="196" height="44" rx="8" fill="rgba(34,197,94,0.14)" stroke="#22c55e" stroke-width="2"></rect>
                    <text x="458" y="129" font-family="Poppins, sans-serif" font-size="12.5" font-weight="700" fill="currentColor" text-anchor="middle"><tspan class="fr">Tests Validation (VABF)</tspan><tspan class="en">Validation Tests</tspan></text>

                    <rect x="74" y="162" width="196" height="44" rx="8" fill="rgba(14,165,233,0.14)" stroke="#0ea5e9" stroke-width="2"></rect>
                    <text x="172" y="189" font-family="Poppins, sans-serif" font-size="12.5" font-weight="700" fill="currentColor" text-anchor="middle"><tspan class="fr">3. Conception Archi.</tspan><tspan class="en">3. Architecture</tspan></text>

                    <line x1="274" y1="184" x2="326" y2="184" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#arrow-v)"></line>

                    <rect x="330" y="162" width="196" height="44" rx="8" fill="rgba(34,197,94,0.14)" stroke="#22c55e" stroke-width="2"></rect>
                    <text x="428" y="189" font-family="Poppins, sans-serif" font-size="12.5" font-weight="700" fill="currentColor" text-anchor="middle"><tspan class="fr">Tests d'Intégration</tspan><tspan class="en">Integration Tests</tspan></text>

                    <rect x="104" y="222" width="182" height="42" rx="8" fill="rgba(14,165,233,0.14)" stroke="#0ea5e9" stroke-width="2"></rect>
                    <text x="195" y="248" font-family="Poppins, sans-serif" font-size="12.5" font-weight="700" fill="currentColor" text-anchor="middle"><tspan class="fr">4. Conception Détaillée</tspan><tspan class="en">4. Detailed Design</tspan></text>

                    <rect x="314" y="222" width="182" height="42" rx="8" fill="rgba(34,197,94,0.14)" stroke="#22c55e" stroke-width="2"></rect>
                    <text x="405" y="248" font-family="Poppins, sans-serif" font-size="12.5" font-weight="700" fill="currentColor" text-anchor="middle"><tspan class="fr">Tests Unitaires</tspan><tspan class="en">Unit Tests</tspan></text>

                    <rect x="195" y="278" width="210" height="36" rx="18" fill="#0ea5e9"></rect>
                    <text x="300" y="301" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#ffffff" text-anchor="middle"><tspan class="fr">5. Réalisation / Build</tspan><tspan class="en">5. Coding / Build</tspan></text>
                </svg>
                <div class="schema-caption"><span class="fr">Schéma : Symétrie du Cycle en V — chaque niveau de conception prépare sa phase de test dédiée</span><span class="en">Diagram: V-Model symmetry — each design level prepares its own dedicated test phase</span></div>
            </div>
            
            <div class="chapter">
                <h5><span class="fr">Chapitre 1 : Origines et Fondements</span><span class="en">Chapter 1: Origins and Foundations</span></h5>
                <p><span class="fr">Le Cycle en V (V-Model) est né dans les années 80 en réponse aux lacunes du modèle en Cascade (Waterfall). Le problème de la Cascade était que les tests n'étaient préparés et exécutés qu'à la toute fin, provoquant des retards massifs en cas de bug de conception.</span><span class="en">The V-Model emerged in the 1980s in response to the shortcomings of the Waterfall model. The problem with Waterfall was that tests were only prepared and run at the very end, causing massive delays when a design flaw surfaced.</span></p>
                <p><span class="fr">Le principe fondamental du Cycle en V est la <strong>symétrie de validation</strong> : pour chaque étape de conception (branche descendante gauche), il existe une étape de validation correspondante (branche ascendante droite). Les scénarios de tests sont écrits <em>pendant</em> la phase de conception associée.</span><span class="en">The fundamental principle of the V-Model is <strong>validation symmetry</strong>: for every design step (left, descending side), there is a corresponding validation step (right, ascending side). Test scenarios are written <em>during</em> the associated design phase.</span></p>
            </div>
            
            <div class="chapter">
                <h5><span class="fr">Chapitre 2 : La Branche Descendante (Le "Build")</span><span class="en">Chapter 2: The Descending Side (The "Build")</span></h5>
                <p><span class="fr">Le projet se décompose du besoin le plus abstrait vers le code le plus concret :</span><span class="en">The project breaks down from the most abstract need to the most concrete code:</span></p>
                <ul>
                    <li><span class="fr"><strong>Expression des besoins :</strong> Dialogue avec le métier. Traduit ce que l'utilisateur veut accomplir (Cahier des charges).</span><span class="en"><strong>Requirements gathering:</strong> Dialogue with the business. Captures what the user wants to accomplish (requirements document).</span></li>
                    <li><span class="fr"><strong>Spécifications fonctionnelles :</strong> Traduit le besoin en fonctionnalités système (Comment le logiciel répond au besoin).</span><span class="en"><strong>Functional specifications:</strong> Translates the need into system features (how the software meets the need).</span></li>
                    <li><span class="fr"><strong>Conception Architecturale :</strong> Définition des grands modules matériels/logiciels et de leurs interfaces.</span><span class="en"><strong>Architectural Design:</strong> Definition of the major hardware/software modules and their interfaces.</span></li>
                    <li><span class="fr"><strong>Conception Détaillée :</strong> Explication du fonctionnement interne de chaque sous-module ou algorithme. C'est l'étape juste avant de coder.</span><span class="en"><strong>Detailed Design:</strong> Description of the inner workings of each sub-module or algorithm. This is the step just before coding.</span></li>
                </ul>
            </div>

            <div class="chapter">
                <h5><span class="fr">Chapitre 3 : La Branche Ascendante (Les Tests)</span><span class="en">Chapter 3: The Ascending Side (Testing)</span></h5>
                <p><span class="fr">Une fois le code (Implémentation) terminé au fond du "V", on remonte la pente pour vérifier chaque niveau :</span><span class="en">Once the code (Implementation) is finished at the bottom of the "V", you climb back up to verify each level:</span></p>
                <ul>
                    <li><span class="fr"><strong>Tests Unitaires :</strong> (Liés à la conception détaillée) Le développeur teste ses propres lignes de code isolément.</span><span class="en"><strong>Unit Tests:</strong> (Linked to detailed design) The developer tests their own lines of code in isolation.</span></li>
                    <li><span class="fr"><strong>Tests d'Intégration :</strong> (Liés à l'architecture) On connecte les modules entre eux pour voir si les interfaces (API, flux) fonctionnent.</span><span class="en"><strong>Integration Tests:</strong> (Linked to architecture) Modules are connected together to check that the interfaces (APIs, data flows) work.</span></li>
                    <li><span class="fr"><strong>Tests de Validation :</strong> (Liés aux spécifications) L'équipe QA vérifie que le logiciel fait bien ce qui était demandé techniquement.</span><span class="en"><strong>Validation Tests:</strong> (Linked to specifications) The QA team checks that the software does what was technically requested.</span></li>
                    <li><span class="fr"><strong>Recette (UAT) :</strong> (Liée à l'expression des besoins) Le client final manipule le produit pour confirmer qu'il répond à son problème initial.</span><span class="en"><strong>Acceptance (UAT):</strong> (Linked to requirements) The end customer uses the product to confirm it solves their original problem.</span></li>
                </ul>
            </div>
`,
'pmp': `
            <h4><span class="fr">Cours Détaillé : Méthodologie PMI (PMBOK)</span><span class="en">Detailed Course: PMI Methodology (PMBOK)</span></h4>

            <div class="schema-box">
                <svg viewBox="0 0 600 325" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Schéma du Triangle de Fer PMI et des 5 groupes de processus" data-fr-aria-label="Schéma du Triangle de Fer PMI et des 5 groupes de processus" data-en-aria-label="Diagram of the PMI Iron Triangle and the 5 Process Groups">
                    <defs>
                        <marker id="arrow-pmp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0ea5e9"></path>
                        </marker>
                    </defs>
                    <text x="300" y="22" font-family="Poppins, sans-serif" font-size="14" font-weight="800" fill="#0ea5e9" text-anchor="middle"><tspan class="fr">LES 5 GROUPES DE PROCESSUS PMBOK</tspan><tspan class="en">THE 5 PMBOK PROCESS GROUPS</tspan></text>
                    
                    <rect x="20" y="35" width="160" height="42" rx="8" fill="rgba(14,165,233,0.14)" stroke="#0ea5e9" stroke-width="2"></rect>
                    <text x="100" y="61" font-family="Poppins, sans-serif" font-size="13" font-weight="700" fill="currentColor" text-anchor="middle"><tspan class="fr">1. Démarrage</tspan><tspan class="en">1. Initiating</tspan></text>
                    <line x1="184" y1="56" x2="214" y2="56" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#arrow-pmp)"></line>

                    <rect x="220" y="35" width="160" height="42" rx="8" fill="rgba(14,165,233,0.14)" stroke="#0ea5e9" stroke-width="2"></rect>
                    <text x="300" y="61" font-family="Poppins, sans-serif" font-size="13" font-weight="700" fill="currentColor" text-anchor="middle"><tspan class="fr">2. Planification</tspan><tspan class="en">2. Planning</tspan></text>
                    <line x1="384" y1="56" x2="414" y2="56" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#arrow-pmp)"></line>

                    <rect x="420" y="35" width="160" height="42" rx="8" fill="rgba(14,165,233,0.14)" stroke="#0ea5e9" stroke-width="2"></rect>
                    <text x="500" y="61" font-family="Poppins, sans-serif" font-size="13" font-weight="700" fill="currentColor" text-anchor="middle"><tspan class="fr">3. Exécution</tspan><tspan class="en">3. Executing</tspan></text>

                    <rect x="105" y="90" width="180" height="42" rx="8" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="2"></rect>
                    <text x="195" y="116" font-family="Poppins, sans-serif" font-size="13" font-weight="700" fill="currentColor" text-anchor="middle"><tspan class="fr">4. Maîtrise &amp; Suivi</tspan><tspan class="en">4. Monitoring</tspan></text>
                    <line x1="289" y1="111" x2="324" y2="111" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#arrow-pmp)"></line>

                    <rect x="330" y="90" width="165" height="42" rx="8" fill="rgba(34,197,94,0.16)" stroke="#22c55e" stroke-width="2"></rect>
                    <text x="412" y="116" font-family="Poppins, sans-serif" font-size="13" font-weight="700" fill="currentColor" text-anchor="middle"><tspan class="fr">5. Clôture</tspan><tspan class="en">5. Closing</tspan></text>

                    <polygon points="300,174 185,305 415,305" fill="rgba(14,165,233,0.10)" stroke="#0ea5e9" stroke-width="3"></polygon>
                    <circle cx="300" cy="258" r="36" fill="#0ea5e9"></circle>
                    <text x="300" y="263" font-family="Poppins, sans-serif" font-size="13" font-weight="800" fill="#ffffff" text-anchor="middle"><tspan class="fr">QUALITÉ</tspan><tspan class="en">QUALITY</tspan></text>

                    <text x="300" y="164" font-family="Poppins, sans-serif" font-size="14" font-weight="800" fill="#0ea5e9" text-anchor="middle"><tspan class="fr">PÉRIMÈTRE (Scope)</tspan><tspan class="en">SCOPE</tspan></text>
                    <text x="108" y="308" font-family="Poppins, sans-serif" font-size="14" font-weight="800" fill="#f59e0b" text-anchor="middle"><tspan class="fr">COÛT (Budget)</tspan><tspan class="en">COST (Budget)</tspan></text>
                    <text x="492" y="308" font-family="Poppins, sans-serif" font-size="14" font-weight="800" fill="#22c55e" text-anchor="middle"><tspan class="fr">DÉLAI (Temps)</tspan><tspan class="en">TIME (Schedule)</tspan></text>
                </svg>
                <div class="schema-caption"><span class="fr">Schéma : Les 5 groupes de processus PMBOK et l'équilibre du Triangle de Fer (Triple Contrainte)</span><span class="en">Diagram: The 5 PMBOK Process Groups and the balance of the Iron Triangle (Triple Constraint)</span></div>
            </div>
            
            <div class="chapter">
                <h5><span class="fr">Chapitre 1 : Philosophie du PMI et Évolution</span><span class="en">Chapter 1: PMI Philosophy and Evolution</span></h5>
                <p><span class="fr">Le Project Management Institute (PMI) édite le PMBOK (Project Management Body of Knowledge), qui est un recueil de bonnes pratiques universelles. Le PMBOK n'est pas une méthode à suivre aveuglément : c'est une boîte à outils dans laquelle le Chef de Projet pioche ce dont il a besoin (concept de <em>Tailoring</em> ou adaptation).</span><span class="en">The Project Management Institute (PMI) publishes the PMBOK (Project Management Body of Knowledge), a collection of widely recognized good practices. The PMBOK is not a method to follow blindly: it is a toolbox from which the Project Manager picks what they need (the concept of <em>Tailoring</em>).</span></p>
                <p><span class="fr">À noter : Depuis la 7ème édition, le PMBOK est passé d'une approche strictement basée sur des processus vers une approche basée sur 12 principes directeurs et des domaines de performance (orientée livraison de valeur et intégration de l'Agilité).</span><span class="en">Note: Since the 7th edition, the PMBOK has moved from a strictly process-based approach to one based on 12 principles and performance domains (focused on value delivery and the integration of Agile).</span></p>
            </div>
            
            <div class="chapter">
                <h5><span class="fr">Chapitre 2 : La Matrice Processus / Connaissances (Approche v6)</span><span class="en">Chapter 2: The Process / Knowledge Area Matrix (v6 approach)</span></h5>
                <p><span class="fr">Historiquement, le chef de projet (le PMP) navigue dans une matrice complexe comprenant <strong>49 processus</strong> répartis entre :</span><span class="en">Historically, the project manager (the PMP) navigates a complex matrix of <strong>49 processes</strong> spread across:</span></p>
                <ul>
                    <li><span class="fr"><strong>5 Groupes de Processus :</strong> Démarrage (Initiating), Planification (Planning), Exécution (Executing), Contrôle &amp; Maîtrise (Monitoring &amp; Controlling), Clôture (Closing).</span><span class="en"><strong>5 Process Groups:</strong> Initiating, Planning, Executing, Monitoring &amp; Controlling, Closing.</span></li>
                    <li><span class="fr"><strong>10 Domaines de Connaissances :</strong> Intégration, Périmètre (Scope), Échéancier (Schedule), Coûts, Qualité, Ressources, Communications, Risques, Approvisionnements (Procurement), Parties Prenantes (Stakeholders).</span><span class="en"><strong>10 Knowledge Areas:</strong> Integration, Scope, Schedule, Cost, Quality, Resources, Communications, Risk, Procurement, Stakeholders.</span></li>
                </ul>
                <p><span class="fr">Par exemple, le processus "Estimer les coûts" fait partie du groupe <em>Planification</em> et du domaine <em>Coûts</em>.</span><span class="en">For example, the "Estimate Costs" process belongs to the <em>Planning</em> group and the <em>Cost</em> area.</span></p>
            </div>

            <div class="chapter">
                <h5><span class="fr">Chapitre 3 : La Triple Contrainte (Le Triangle de Fer)</span><span class="en">Chapter 3: The Triple Constraint (The Iron Triangle)</span></h5>
                <p><span class="fr">C'est le concept central de la gestion de projet prédictive. Le succès d'un projet repose sur l'équilibre entre trois piliers :</span><span class="en">This is the central concept of predictive project management. A project's success rests on balancing three pillars:</span></p>
                <ul>
                    <li><span class="fr"><strong>Périmètre (Scope) :</strong> Ce qui doit être fait (et la Qualité associée).</span><span class="en"><strong>Scope:</strong> What needs to be done (and the associated Quality).</span></li>
                    <li><span class="fr"><strong>Coût :</strong> Le budget financier et les ressources allouées.</span><span class="en"><strong>Cost:</strong> The financial budget and allocated resources.</span></li>
                    <li><span class="fr"><strong>Délai :</strong> Le planning et les dates de livraison.</span><span class="en"><strong>Time:</strong> The schedule and delivery dates.</span></li>
                </ul>
                <p><span class="fr">Le rôle du Chef de Projet est de maintenir cet équilibre. <em>Exemple :</em> Si le client demande d'ajouter une fonctionnalité (hausse du périmètre), le chef de projet doit obligatoirement demander une hausse du budget ou un allongement du délai. On ne peut pas modifier un côté du triangle sans impacter les autres.</span><span class="en">The Project Manager's role is to maintain this balance. <em>Example:</em> If the customer asks to add a feature (scope increase), the project manager must ask for a bigger budget or a longer timeline. You cannot change one side of the triangle without affecting the others.</span></p>
            </div>

            <div class="chapter">
                <h5><span class="fr">Notions Transverses : Matrice RACI &amp; Maîtrise des Risques</span><span class="en">Cross-Cutting Concepts: RACI Matrix &amp; Risk Control</span></h5>
                <p><span class="fr">En complément des référentiels complets, deux repères transverses structurent au quotidien le pilotage d'infrastructures IT : la clarté des responsabilités (<strong>RACI</strong>) et l'anticipation des aléas (<strong>Probabilité × Impact</strong>).</span><span class="en">Alongside the full frameworks, two cross-cutting reference points shape day-to-day IT infrastructure project management: clear responsibilities (<strong>RACI</strong>) and anticipating risks (<strong>Probability × Impact</strong>).</span></p>
                <div class="schema-box">
                    <svg viewBox="0 0 600 470" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Schéma de synthèse de la matrice RACI et de la maîtrise des risques" data-fr-aria-label="Schéma de synthèse de la matrice RACI et de la maîtrise des risques" data-en-aria-label="Summary diagram of the RACI matrix and risk control">
                        <defs>
                            <marker id="arrow-raci" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                                <path d="M 0 1 L 10 5 L 0 9 z" fill="#0ea5e9"></path>
                            </marker>
                        </defs>
                        <rect x="16" y="12" width="568" height="216" rx="14" fill="rgba(14,165,233,0.06)" stroke="#0ea5e9" stroke-width="2"></rect>
                        <text x="300" y="38" font-family="Poppins, sans-serif" font-size="14.5" font-weight="800" fill="#0ea5e9" text-anchor="middle"><tspan class="fr">1. MATRICE RACI (GOUVERNANCE)</tspan><tspan class="en">1. RACI MATRIX (GOVERNANCE)</tspan></text>

                        <rect x="34" y="52" width="256" height="74" rx="10" fill="rgba(14,165,233,0.14)" stroke="#0ea5e9" stroke-width="1.5"></rect>
                        <text x="162" y="76" font-family="Poppins, sans-serif" font-size="14" font-weight="800" fill="#0ea5e9" text-anchor="middle">R — Responsible</text>
                        <text x="162" y="97" font-family="Inter, sans-serif" font-size="12.5" fill="currentColor" text-anchor="middle"><tspan class="fr">Exécute la tâche (1 ou plusieurs)</tspan><tspan class="en">Does the task (1 or more)</tspan></text>
                        <text x="162" y="115" font-family="Inter, sans-serif" font-size="11.5" fill="#64748b" text-anchor="middle"><tspan class="fr">Réalisation opérationnelle</tspan><tspan class="en">Hands-on delivery</tspan></text>

                        <rect x="310" y="52" width="256" height="74" rx="10" fill="rgba(239,68,68,0.14)" stroke="#ef4444" stroke-width="1.5"></rect>
                        <text x="438" y="76" font-family="Poppins, sans-serif" font-size="14" font-weight="800" fill="#ef4444" text-anchor="middle">A — Accountable</text>
                        <text x="438" y="97" font-family="Inter, sans-serif" font-size="12.5" fill="currentColor" text-anchor="middle"><tspan class="fr">Décide, valide &amp; rend compte</tspan><tspan class="en">Decides, approves &amp; answers</tspan></text>
                        <text x="438" y="115" font-family="Inter, sans-serif" font-size="11.5" fill="#ef4444" font-weight="700" text-anchor="middle"><tspan class="fr">Règle d'or : 1 seul A par activité</tspan><tspan class="en">Golden rule: only 1 A per activity</tspan></text>

                        <rect x="34" y="138" width="256" height="74" rx="10" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.5"></rect>
                        <text x="162" y="162" font-family="Poppins, sans-serif" font-size="14" font-weight="800" fill="#f59e0b" text-anchor="middle">C — Consulted</text>
                        <text x="162" y="183" font-family="Inter, sans-serif" font-size="12.5" fill="currentColor" text-anchor="middle"><tspan class="fr">Apporte son expertise avant action</tspan><tspan class="en">Gives expertise before action</tspan></text>
                        <text x="162" y="201" font-family="Inter, sans-serif" font-size="11.5" fill="#64748b" text-anchor="middle"><tspan class="fr">Échange bidirectionnel</tspan><tspan class="en">Two-way exchange</tspan></text>

                        <rect x="310" y="138" width="256" height="74" rx="10" fill="rgba(34,197,94,0.14)" stroke="#22c55e" stroke-width="1.5"></rect>
                        <text x="438" y="162" font-family="Poppins, sans-serif" font-size="14" font-weight="800" fill="#22c55e" text-anchor="middle">I — Informed</text>
                        <text x="438" y="183" font-family="Inter, sans-serif" font-size="12.5" fill="currentColor" text-anchor="middle"><tspan class="fr">Est tenu informé de l'avancement</tspan><tspan class="en">Is kept informed of progress</tspan></text>
                        <text x="438" y="201" font-family="Inter, sans-serif" font-size="11.5" fill="#64748b" text-anchor="middle"><tspan class="fr">Communication descendante</tspan><tspan class="en">One-way communication</tspan></text>

                        <rect x="16" y="242" width="568" height="216" rx="14" fill="rgba(245,158,11,0.06)" stroke="#f59e0b" stroke-width="2"></rect>
                        <text x="300" y="268" font-family="Poppins, sans-serif" font-size="14.5" font-weight="800" fill="#f59e0b" text-anchor="middle"><tspan class="fr">2. PILOTAGE DES RISQUES (CRITICITÉ = P × I)</tspan><tspan class="en">2. RISK MANAGEMENT (CRITICALITY = P × I)</tspan></text>

                        <rect x="34" y="282" width="532" height="46" rx="8" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.5"></rect>
                        <text x="300" y="302" font-family="Poppins, sans-serif" font-size="13" font-weight="700" fill="currentColor" text-anchor="middle"><tspan class="fr">1. Identifier &amp; Évaluer (Probabilité × Impact)</tspan><tspan class="en">1. Identify &amp; Assess (Probability × Impact)</tspan></text>
                        <text x="300" y="320" font-family="Inter, sans-serif" font-size="11.5" fill="#64748b" text-anchor="middle"><tspan class="fr">Registre des risques &amp; surveillance du chemin critique</tspan><tspan class="en">Risk register &amp; critical path monitoring</tspan></text>

                        <line x1="300" y1="330" x2="300" y2="344" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arrow-raci)"></line>

                        <rect x="34" y="348" width="532" height="46" rx="8" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="1.5"></rect>
                        <text x="300" y="368" font-family="Poppins, sans-serif" font-size="13" font-weight="700" fill="currentColor" text-anchor="middle"><tspan class="fr">2. Répondre (Éviter, Réduire, Transférer, Accepter)</tspan><tspan class="en">2. Respond (Avoid, Mitigate, Transfer, Accept)</tspan></text>
                        <text x="300" y="386" font-family="Inter, sans-serif" font-size="11.5" fill="#64748b" text-anchor="middle"><tspan class="fr">Plans de mitigation, Rollback &amp; réserves pour aléas</tspan><tspan class="en">Mitigation plans, Rollback &amp; contingency reserves</tspan></text>

                        <line x1="300" y1="396" x2="300" y2="410" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arrow-raci)"></line>

                        <rect x="34" y="414" width="532" height="32" rx="8" fill="rgba(34,197,94,0.16)" stroke="#22c55e" stroke-width="1.5"></rect>
                        <text x="300" y="435" font-family="Poppins, sans-serif" font-size="13" font-weight="700" fill="#22c55e" text-anchor="middle"><tspan class="fr">3. Surveiller &amp; Réévaluer à chaque jalon COPIL</tspan><tspan class="en">3. Monitor &amp; Reassess at each SteerCo milestone</tspan></text>
                    </svg>
                    <div class="schema-caption"><span class="fr">Schéma : Règles clés de gouvernance RACI et boucle de maîtrise des risques projet</span><span class="en">Diagram: Key RACI governance rules and the project risk control loop</span></div>
                </div>
            </div>
`,
'change-evm': `
            <h4><span class="fr">Cours Détaillé : Valeur Acquise (EVM) &amp; Conduite du Changement</span><span class="en">Detailed Course: Earned Value (EVM) &amp; Change Management</span></h4>

            <div class="schema-box">
                <svg viewBox="0 0 600 470" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Schéma des indicateurs EVM (SPI/CPI) et des 5 étapes ADKAR" data-fr-aria-label="Schéma des indicateurs EVM (SPI/CPI) et des 5 étapes ADKAR" data-en-aria-label="Diagram of EVM indicators (SPI/CPI) and the 5 ADKAR steps">
                    <rect x="16" y="12" width="568" height="222" rx="14" fill="rgba(14,165,233,0.06)" stroke="#0ea5e9" stroke-width="2"></rect>
                    <text x="300" y="38" font-family="Poppins, sans-serif" font-size="14.5" font-weight="800" fill="#0ea5e9" text-anchor="middle"><tspan class="fr">1. VALEUR ACQUISE (EVM — EARNED VALUE MANAGEMENT)</tspan><tspan class="en">1. EARNED VALUE (EVM — EARNED VALUE MANAGEMENT)</tspan></text>

                    <rect x="34" y="50" width="166" height="58" rx="8" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.5"></rect>
                    <text x="117" y="75" font-family="Poppins, sans-serif" font-size="15" font-weight="800" fill="#3b82f6" text-anchor="middle">PV</text>
                    <text x="117" y="96" font-family="Inter, sans-serif" font-size="12" fill="currentColor" text-anchor="middle"><tspan class="fr">Valeur Planifiée</tspan><tspan class="en">Planned Value</tspan></text>

                    <rect x="217" y="50" width="166" height="58" rx="8" fill="rgba(34,197,94,0.16)" stroke="#22c55e" stroke-width="1.5"></rect>
                    <text x="300" y="75" font-family="Poppins, sans-serif" font-size="15" font-weight="800" fill="#22c55e" text-anchor="middle">EV</text>
                    <text x="300" y="96" font-family="Inter, sans-serif" font-size="12" fill="currentColor" text-anchor="middle"><tspan class="fr">Valeur Acquise (Réalisé)</tspan><tspan class="en">Earned Value (Done)</tspan></text>

                    <rect x="400" y="50" width="166" height="58" rx="8" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="1.5"></rect>
                    <text x="483" y="75" font-family="Poppins, sans-serif" font-size="15" font-weight="800" fill="#f59e0b" text-anchor="middle">AC</text>
                    <text x="483" y="96" font-family="Inter, sans-serif" font-size="12" fill="currentColor" text-anchor="middle"><tspan class="fr">Coût Réel Engagé</tspan><tspan class="en">Actual Cost Incurred</tspan></text>

                    <rect x="34" y="120" width="532" height="50" rx="8" fill="var(--card-bg)" stroke="#0ea5e9" stroke-width="1.5"></rect>
                    <text x="300" y="141" font-family="Poppins, sans-serif" font-size="13" font-weight="700" fill="currentColor" text-anchor="middle"><tspan class="fr">SPI = EV / PV (Délais)   •   CPI = EV / AC (Coûts)</tspan><tspan class="en">SPI = EV / PV (Schedule) • CPI = EV / AC (Cost)</tspan></text>
                    <text x="300" y="160" font-family="Inter, sans-serif" font-size="12" fill="#ef4444" font-weight="600" text-anchor="middle"><tspan class="fr">Si indice &lt; 1 : alerte retard planning ou dépassement budgétaire</tspan><tspan class="en">Index &lt; 1: warning of schedule delay or budget overrun</tspan></text>

                    <rect x="34" y="180" width="532" height="40" rx="8" fill="rgba(34,197,94,0.12)" stroke="#22c55e" stroke-width="1.5"></rect>
                    <text x="300" y="205" font-family="Poppins, sans-serif" font-size="13" font-weight="700" fill="#22c55e" text-anchor="middle"><tspan class="fr">EAC = BAC / CPI (Projection du Coût Final à l'Achèvement)</tspan><tspan class="en">EAC = BAC / CPI (Forecast Estimate at Completion)</tspan></text>

                    <rect x="16" y="248" width="568" height="210" rx="14" fill="rgba(168,85,247,0.06)" stroke="#a855f7" stroke-width="2"></rect>
                    <text x="300" y="274" font-family="Poppins, sans-serif" font-size="14.5" font-weight="800" fill="#a855f7" text-anchor="middle"><tspan class="fr">2. CONDUITE DU CHANGEMENT (MODÈLE ADKAR)</tspan><tspan class="en">2. CHANGE MANAGEMENT (ADKAR MODEL)</tspan></text>

                    <rect x="38" y="396" width="92" height="46" rx="8" fill="#0ea5e9" opacity="0.45"></rect>
                    <text x="84" y="425" font-family="Poppins, sans-serif" font-size="15" font-weight="800" fill="currentColor" text-anchor="middle">A</text>
                    <text x="84" y="388" font-family="Inter, sans-serif" font-size="12" font-weight="600" fill="currentColor" text-anchor="middle">Awareness</text>

                    <rect x="146" y="370" width="92" height="72" rx="8" fill="#0ea5e9" opacity="0.65"></rect>
                    <text x="192" y="412" font-family="Poppins, sans-serif" font-size="15" font-weight="800" fill="currentColor" text-anchor="middle">D</text>
                    <text x="192" y="362" font-family="Inter, sans-serif" font-size="12" font-weight="600" fill="currentColor" text-anchor="middle">Desire</text>

                    <rect x="254" y="344" width="92" height="98" rx="8" fill="#3b82f6" opacity="0.8"></rect>
                    <text x="300" y="399" font-family="Poppins, sans-serif" font-size="15" font-weight="800" fill="#ffffff" text-anchor="middle">K</text>
                    <text x="300" y="336" font-family="Inter, sans-serif" font-size="12" font-weight="600" fill="currentColor" text-anchor="middle">Knowledge</text>

                    <rect x="362" y="318" width="92" height="124" rx="8" fill="#a855f7" opacity="0.88"></rect>
                    <text x="408" y="386" font-family="Poppins, sans-serif" font-size="15" font-weight="800" fill="#ffffff" text-anchor="middle">A</text>
                    <text x="408" y="310" font-family="Inter, sans-serif" font-size="12" font-weight="600" fill="currentColor" text-anchor="middle">Ability</text>

                    <rect x="470" y="292" width="92" height="150" rx="8" fill="#22c55e"></rect>
                    <text x="516" y="373" font-family="Poppins, sans-serif" font-size="16" font-weight="800" fill="#ffffff" text-anchor="middle">R</text>
                    <text x="516" y="284" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#22c55e" text-anchor="middle">Reinforce</text>
                </svg>
                <div class="schema-caption"><span class="fr">Schéma : Pilotage objectif par la Valeur Acquise (EVM) et adoption progressive des utilisateurs (ADKAR)</span><span class="en">Diagram: Objective control with Earned Value (EVM) and gradual user adoption (ADKAR)</span></div>
            </div>

            <div class="chapter">
                <h5><span class="fr">Chapitre 1 : Earned Value Management (EVM)</span><span class="en">Chapter 1: Earned Value Management (EVM)</span></h5>
                <p><span class="fr">Comparer uniquement les dépenses réelles au budget initial est trompeur si le projet est en retard. L'<strong>EVM</strong> croise la valeur planifiée (<strong>PV</strong>), la valeur réellement produite (<strong>EV</strong>) et le coût réel engagé (<strong>AC</strong>).</span><span class="en">Comparing only actual spend with the initial budget is misleading if the project is behind schedule. <strong>EVM</strong> combines Planned Value (<strong>PV</strong>), the value actually produced (<strong>EV</strong>) and the Actual Cost incurred (<strong>AC</strong>).</span></p>
                <ul>
                    <li><span class="fr"><strong>SPI (Schedule Performance Index) = EV / PV :</strong> Mesure l'efficacité calendaire.</span><span class="en"><strong>SPI (Schedule Performance Index) = EV / PV:</strong> Measures schedule efficiency.</span></li>
                    <li><span class="fr"><strong>CPI (Cost Performance Index) = EV / AC :</strong> Mesure la rentabilité budgétaire.</span><span class="en"><strong>CPI (Cost Performance Index) = EV / AC:</strong> Measures cost efficiency.</span></li>
                </ul>
            </div>

            <div class="chapter">
                <h5><span class="fr">Chapitre 2 : Conduite du Changement (Modèle ADKAR)</span><span class="en">Chapter 2: Change Management (ADKAR Model)</span></h5>
                <p><span class="fr">Une bascule technique réussie à 100% échoue si les utilisateurs contournent l'outil. Le modèle <strong>ADKAR</strong> (Prosci) séquentialise l'accompagnement humain : expliquer le pourquoi (<em>Awareness</em>), susciter l'adhésion (<em>Desire</em>), former (<em>Knowledge</em>), accompagner la pratique (<em>Ability</em>) et pérenniser via un réseau d'ambassadeurs et un support <em>Hypercare</em> (<em>Reinforcement</em>).</span><span class="en">A 100% successful technical cutover still fails if users work around the tool. The <strong>ADKAR</strong> model (Prosci) sequences the people side of change: explain why (<em>Awareness</em>), build buy-in (<em>Desire</em>), train (<em>Knowledge</em>), support practice (<em>Ability</em>) and sustain it through a champion network and <em>Hypercare</em> support (<em>Reinforcement</em>).</span></p>
            </div>
`,
'waterfall': `
            <h4><span class="fr">Cours Détaillé : Waterfall (Cascade)</span><span class="en">Detailed Course: Waterfall</span></h4>

            <div class="schema-box">
                <svg viewBox="0 0 600 355" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Schéma séquentiel de la méthode Waterfall en Cascade" data-fr-aria-label="Schéma séquentiel de la méthode Waterfall en Cascade" data-en-aria-label="Sequential diagram of the Waterfall method">
                    <defs>
                        <marker id="arrow-wf" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0ea5e9"></path>
                        </marker>
                    </defs>
                    <rect x="20" y="16" width="220" height="40" rx="8" fill="rgba(14,165,233,0.16)" stroke="#0ea5e9" stroke-width="2"></rect>
                    <text x="130" y="41" font-family="Poppins, sans-serif" font-size="13" font-weight="700" fill="currentColor" text-anchor="middle"><tspan class="fr">1. Exigences (Requirements)</tspan><tspan class="en">1. Requirements</tspan></text>
                    <path d="M 244 36 L 274 36 L 274 64" fill="none" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#arrow-wf)"></path>

                    <rect x="95" y="68" width="220" height="40" rx="8" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="2"></rect>
                    <text x="205" y="93" font-family="Poppins, sans-serif" font-size="13" font-weight="700" fill="currentColor" text-anchor="middle"><tspan class="fr">2. Conception (Design)</tspan><tspan class="en">2. Design</tspan></text>
                    <path d="M 319 88 L 349 88 L 349 116" fill="none" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#arrow-wf)"></path>

                    <rect x="170" y="120" width="220" height="40" rx="8" fill="rgba(168,85,247,0.16)" stroke="#a855f7" stroke-width="2"></rect>
                    <text x="280" y="145" font-family="Poppins, sans-serif" font-size="13" font-weight="700" fill="currentColor" text-anchor="middle"><tspan class="fr">3. Réalisation (Build)</tspan><tspan class="en">3. Build</tspan></text>
                    <path d="M 394 140 L 424 140 L 424 168" fill="none" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#arrow-wf)"></path>

                    <rect x="245" y="172" width="220" height="40" rx="8" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="2"></rect>
                    <text x="355" y="197" font-family="Poppins, sans-serif" font-size="13" font-weight="700" fill="currentColor" text-anchor="middle"><tspan class="fr">4. Vérification (Tests)</tspan><tspan class="en">4. Verification (Tests)</tspan></text>
                    <path d="M 469 192 L 499 192 L 499 220" fill="none" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#arrow-wf)"></path>

                    <rect x="330" y="224" width="250" height="40" rx="8" fill="rgba(34,197,94,0.18)" stroke="#22c55e" stroke-width="2"></rect>
                    <text x="455" y="249" font-family="Poppins, sans-serif" font-size="13" font-weight="700" fill="currentColor" text-anchor="middle"><tspan class="fr">5. Déploiement &amp; Maintenance</tspan><tspan class="en">5. Deployment &amp; Maintenance</tspan></text>

                    <rect x="20" y="278" width="560" height="64" rx="10" fill="rgba(239,68,68,0.10)" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="5 3"></rect>
                    <text x="300" y="302" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="#ef4444" text-anchor="middle"><tspan class="fr">⚠️ Vigilance : Risque d'Effet Tunnel</tspan><tspan class="en">⚠️ Watch out: Tunnel Effect risk</tspan></text>
                    <text x="300" y="324" font-family="Inter, sans-serif" font-size="12" fill="currentColor" text-anchor="middle"><tspan class="fr">Jalon de validation (Sign-off) requis à chaque marche • Visibilité client tardive</tspan><tspan class="en">Sign-off required at each step • Late customer visibility</tspan></text>
                </svg>
                <div class="schema-caption"><span class="fr">Schéma : Enchaînement séquentiel en Cascade (Waterfall) avec jalons de validation</span><span class="en">Diagram: Sequential Waterfall flow with approval milestones</span></div>
            </div>
            
            <div class="chapter">
                <h5><span class="fr">Chapitre 1 : Les Origines de la Cascade</span><span class="en">Chapter 1: The Origins of Waterfall</span></h5>
                <p><span class="fr">La méthode Waterfall est issue des industries de l'ingénierie lourde et de la construction (où il est impossible de couler les fondations si les plans du toit ne sont pas validés). Elle a été formellement décrite pour le développement logiciel par Winston W. Royce en 1970 (qui, ironiquement, notait déjà que l'utiliser de manière strictement linéaire était risqué !).</span><span class="en">The Waterfall method comes from heavy engineering and construction (where you cannot pour the foundations until the roof plans are approved). It was formally described for software development by Winston W. Royce in 1970 (who, ironically, already noted that using it in a strictly linear way was risky!).</span></p>
                <p><span class="fr">Le principe est simple : <strong>L'avancement coule vers le bas</strong> (comme une cascade), d'une phase à l'autre. Une phase ne commence que lorsque la précédente est formellement signée (Sign-off).</span><span class="en">The principle is simple: <strong>Progress flows downward</strong> (like a waterfall), from one phase to the next. A phase only begins once the previous one has been formally signed off.</span></p>
            </div>
            
            <div class="chapter">
                <h5><span class="fr">Chapitre 2 : Les Phases Séquentielles</span><span class="en">Chapter 2: The Sequential Phases</span></h5>
                <p><span class="fr">Le projet se découpe en phases massives qui concentrent tout le travail du projet à un instant T :</span><span class="en">The project is split into massive phases, each concentrating all of the project's work at a given point in time:</span></p>
                <ul>
                    <li><span class="fr"><strong>Exigences (Requirements) :</strong> Documentation massive (Cahier des charges) pour capturer 100% du besoin client.</span><span class="en"><strong>Requirements:</strong> Extensive documentation (requirements specification) to capture 100% of the customer's need.</span></li>
                    <li><span class="fr"><strong>Conception (Design) :</strong> Choix des architectures techniques, bases de données, modèles de données.</span><span class="en"><strong>Design:</strong> Choice of technical architectures, databases, data models.</span></li>
                    <li><span class="fr"><strong>Réalisation (Implementation) :</strong> Les développeurs codent l'intégralité du logiciel sans le montrer au client.</span><span class="en"><strong>Implementation:</strong> Developers code the entire software without showing it to the customer.</span></li>
                    <li><span class="fr"><strong>Tests (Verification) :</strong> C'est la phase d'intégration du "Big Bang". On assemble tout et on teste. C'est ici que les problèmes majeurs d'architecture sont souvent découverts.</span><span class="en"><strong>Verification (Testing):</strong> This is the "Big Bang" integration phase. Everything is assembled and tested. Major architecture problems are often discovered here.</span></li>
                    <li><span class="fr"><strong>Déploiement / Maintenance :</strong> Mise en production et corrections de bugs.</span><span class="en"><strong>Deployment / Maintenance:</strong> Go-live and bug fixes.</span></li>
                </ul>
            </div>

            <div class="chapter">
                <h5><span class="fr">Chapitre 3 : Avantages et Risque d'Effet Tunnel</span><span class="en">Chapter 3: Benefits and the Tunnel Effect Risk</span></h5>
                <p><span class="fr"><strong>Avantages :</strong> Méthode rassurante pour le management, car le budget, les jalons (milestones) et la documentation finale sont clairs et fixés dès le départ. Très utile si le besoin est parfaitement connu, figé, et le risque de changement nul (ex: logiciel embarqué d'un satellite).</span><span class="en"><strong>Benefits:</strong> A reassuring method for management, since the budget, milestones and final documentation are clear and fixed from the outset. Very useful if the need is perfectly known and frozen, with zero risk of change (e.g. embedded software on a satellite).</span></p>
                <p><span class="fr"><strong>L'Effet Tunnel :</strong> C'est son pire défaut. Le client exprime son besoin au mois 1, et ne voit le logiciel fonctionner qu'au mois 10. Si le besoin était mal compris, ou si le marché a changé, le logiciel livré sera obsolète ou inutile, et la procédure de changement (Change Request) coûtera très cher.</span><span class="en"><strong>The Tunnel Effect:</strong> Its worst flaw. The customer states their need in month 1 and only sees the software working in month 10. If the need was misunderstood, or the market has changed, the delivered software will be obsolete or useless, and the change procedure (Change Request) will be very expensive.</span></p>
            </div>
`,
'hybrid-pert': `
            <h4><span class="fr">Cours Détaillé : Approche Hybride &amp; Chemin Critique (PERT/CPM)</span><span class="en">Detailed Course: Hybrid Approach &amp; Critical Path (PERT/CPM)</span></h4>

            <div class="schema-box">
                <svg viewBox="0 0 600 295" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Schéma du modèle hybride Water-Scrum-Fall et du réseau PERT/CPM" data-fr-aria-label="Schéma du modèle hybride Water-Scrum-Fall et du réseau PERT/CPM" data-en-aria-label="Diagram of the Water-Scrum-Fall hybrid model and the PERT/CPM network">
                    <defs>
                        <marker id="arrow-hyb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0ea5e9"></path>
                        </marker>
                        <marker id="arrow-crit" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#ef4444"></path>
                        </marker>
                    </defs>
                    <text x="300" y="22" font-family="Poppins, sans-serif" font-size="14" font-weight="800" fill="#0ea5e9" text-anchor="middle"><tspan class="fr">PILOTAGE HYBRIDE (WATER - SCRUM - FALL)</tspan><tspan class="en">HYBRID MANAGEMENT (WATER - SCRUM - FALL)</tspan></text>

                    <rect x="16" y="36" width="166" height="74" rx="10" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="2"></rect>
                    <text x="99" y="63" font-family="Poppins, sans-serif" font-size="13" font-weight="700" fill="#3b82f6" text-anchor="middle"><tspan class="fr">1. Cadrage (Water)</tspan><tspan class="en">1. Framing (Water)</tspan></text>
                    <text x="99" y="85" font-family="Inter, sans-serif" font-size="11.5" fill="currentColor" text-anchor="middle"><tspan class="fr">Business Case, COPIL</tspan><tspan class="en">Business Case, SteerCo</tspan></text>

                    <line x1="185" y1="73" x2="206" y2="73" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#arrow-hyb)"></line>

                    <rect x="210" y="36" width="180" height="74" rx="10" fill="rgba(14,165,233,0.16)" stroke="#0ea5e9" stroke-width="2.5"></rect>
                    <text x="300" y="63" font-family="Poppins, sans-serif" font-size="13" font-weight="700" fill="#0ea5e9" text-anchor="middle"><tspan class="fr">2. Vagues (Agile)</tspan><tspan class="en">2. Waves (Agile)</tspan></text>
                    <text x="300" y="85" font-family="Inter, sans-serif" font-size="11.5" fill="currentColor" text-anchor="middle"><tspan class="fr">Pilote → Ambassadeurs</tspan><tspan class="en">Pilot → Champions</tspan></text>

                    <line x1="393" y1="73" x2="414" y2="73" stroke="#22c55e" stroke-width="2.5" marker-end="url(#arrow-hyb)"></line>

                    <rect x="418" y="36" width="166" height="74" rx="10" fill="rgba(34,197,94,0.16)" stroke="#22c55e" stroke-width="2"></rect>
                    <text x="501" y="63" font-family="Poppins, sans-serif" font-size="13" font-weight="700" fill="#22c55e" text-anchor="middle"><tspan class="fr">3. Bascule (Fall)</tspan><tspan class="en">3. Cutover (Fall)</tspan></text>
                    <text x="501" y="85" font-family="Inter, sans-serif" font-size="11.5" fill="currentColor" text-anchor="middle"><tspan class="fr">VSR, DEX &amp; MCO</tspan><tspan class="en">Acceptance &amp; Run</tspan></text>

                    <rect x="16" y="128" width="568" height="154" rx="12" fill="rgba(239,68,68,0.05)" stroke="#94a3b8" stroke-width="1.5"></rect>
                    <text x="300" y="152" font-family="Poppins, sans-serif" font-size="13.5" font-weight="800" fill="#ef4444" text-anchor="middle"><tspan class="fr">RÉSEAU PERT &amp; CHEMIN CRITIQUE (MARGE TOTALE = 0)</tspan><tspan class="en">PERT NETWORK &amp; CRITICAL PATH (TOTAL FLOAT = 0)</tspan></text>

                    <circle cx="64" cy="212" r="24" fill="#0f172a" stroke="#0ea5e9" stroke-width="2"></circle>
                    <text x="64" y="217" font-family="Poppins, sans-serif" font-size="12" font-weight="700" fill="#ffffff" text-anchor="middle"><tspan class="fr">Début</tspan><tspan class="en">Start</tspan></text>

                    <line x1="90" y1="204" x2="196" y2="182" stroke="#ef4444" stroke-width="3" marker-end="url(#arrow-crit)"></line>
                    <text x="142" y="180" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#ef4444" text-anchor="middle"><tspan class="fr">Tâche A (5j)</tspan><tspan class="en">Task A (5d)</tspan></text>

                    <circle cx="224" cy="180" r="24" fill="#ef4444"></circle>
                    <text x="224" y="185" font-family="Poppins, sans-serif" font-size="12" font-weight="700" fill="#ffffff" text-anchor="middle">CPM</text>

                    <line x1="250" y1="180" x2="356" y2="180" stroke="#ef4444" stroke-width="3" marker-end="url(#arrow-crit)"></line>
                    <text x="303" y="170" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#ef4444" text-anchor="middle"><tspan class="fr">Tâche B (8j)</tspan><tspan class="en">Task B (8d)</tspan></text>

                    <circle cx="384" cy="180" r="24" fill="#ef4444"></circle>
                    <text x="384" y="185" font-family="Poppins, sans-serif" font-size="12" font-weight="700" fill="#ffffff" text-anchor="middle">CPM</text>

                    <line x1="410" y1="184" x2="508" y2="206" stroke="#ef4444" stroke-width="3" marker-end="url(#arrow-crit)"></line>

                    <line x1="90" y1="220" x2="274" y2="246" stroke="#94a3b8" stroke-width="2.2" stroke-dasharray="5 3" marker-end="url(#arrow-hyb)"></line>
                    <circle cx="303" cy="246" r="20" fill="var(--badge-bg)" stroke="#94a3b8" stroke-width="1.5"></circle>
                    <text x="303" y="251" font-family="Inter, sans-serif" font-size="11.5" font-weight="700" fill="currentColor" text-anchor="middle">+4<tspan class="fr">j</tspan><tspan class="en">d</tspan></text>
                    <line x1="325" y1="244" x2="508" y2="218" stroke="#94a3b8" stroke-width="2.2" stroke-dasharray="5 3" marker-end="url(#arrow-hyb)"></line>

                    <circle cx="536" cy="212" r="24" fill="#22c55e"></circle>
                    <text x="536" y="217" font-family="Poppins, sans-serif" font-size="12" font-weight="700" fill="#ffffff" text-anchor="middle"><tspan class="fr">Fin</tspan><tspan class="en">End</tspan></text>
                </svg>
                <div class="schema-caption"><span class="fr">Schéma : Gouvernance hybride Water-Scrum-Fall et identification du chemin critique PERT/CPM</span><span class="en">Diagram: Water-Scrum-Fall hybrid governance and PERT/CPM critical path identification</span></div>
            </div>

            <div class="chapter">
                <h5><span class="fr">Chapitre 1 : L'Approche Hybride en Entreprise</span><span class="en">Chapter 1: The Hybrid Approach in the Enterprise</span></h5>
                <p><span class="fr">Dans les grands groupes, la direction financière et les comités de pilotage exigent une visibilité budgétaire annuelle et des jalons contractuels fermes (approche prédictive), tandis que les déploiements utilisateurs gagnent à être livrés par vagues itératives (approche agile).</span><span class="en">In large corporations, finance and steering committees demand annual budget visibility and firm contractual milestones (predictive approach), while user rollouts benefit from being delivered in iterative waves (agile approach).</span></p>
                <p><span class="fr">Le modèle <strong>Water-Scrum-Fall</strong> combine le meilleur des deux mondes : cadrage budgétaire rigoureux, réalisation par lots pilotes avec retours terrain, puis bascule encadrée vers l'exploitation (MCO).</span><span class="en">The <strong>Water-Scrum-Fall</strong> model combines the best of both worlds: rigorous budget framing, delivery in pilot batches with field feedback, then a controlled cutover to operations.</span></p>
            </div>

            <div class="chapter">
                <h5><span class="fr">Chapitre 2 : PERT &amp; Chemin Critique (CPM)</span><span class="en">Chapter 2: PERT &amp; Critical Path (CPM)</span></h5>
                <p><span class="fr">Le réseau <strong>PERT</strong> modélise les dépendances logiques entre tâches (Fin-Début, Début-Début, Fin-Fin). Le <strong>Chemin Critique (CPM)</strong> est la chaîne de tâches la plus longue déterminant la durée minimale du projet : sa marge totale est nulle.</span><span class="en">The <strong>PERT</strong> network models the logical dependencies between tasks (Finish-to-Start, Start-to-Start, Finish-to-Finish). The <strong>Critical Path (CPM)</strong> is the longest chain of tasks, which determines the minimum project duration: its total float is zero.</span></p>
                <ul>
                    <li><span class="fr"><strong>Fast-tracking :</strong> Exécuter en parallèle deux phases initialement séquentielles (augmente le risque de reprise).</span><span class="en"><strong>Fast-tracking:</strong> Running two originally sequential phases in parallel (increases the risk of rework).</span></li>
                    <li><span class="fr"><strong>Crashing :</strong> Allouer des ressources supplémentaires ciblées sur le chemin critique pour raccourcir sa durée.</span><span class="en"><strong>Crashing:</strong> Allocating extra resources targeted at the critical path to shorten its duration.</span></li>
                </ul>
            </div>
`,
'itil': `
            <h4><span class="fr">Cours Détaillé : ITIL 4</span><span class="en">Detailed Course: ITIL 4</span></h4>

            <div class="schema-box">
                <svg viewBox="0 0 600 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Schéma du Système de Valeur des Services ITIL 4 (SVS)" data-fr-aria-label="Schéma du Système de Valeur des Services ITIL 4 (SVS)" data-en-aria-label="Diagram of the ITIL 4 Service Value System (SVS)">
                    <defs>
                        <marker id="arrow-itil" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0ea5e9"></path>
                        </marker>
                    </defs>
                    <rect x="130" y="14" width="340" height="46" rx="12" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="2"></rect>
                    <text x="300" y="42" font-family="Poppins, sans-serif" font-size="14" font-weight="700" fill="#f59e0b" text-anchor="middle"><tspan class="fr">Opportunité &amp; Demande Métier</tspan><tspan class="en">Opportunity &amp; Business Demand</tspan></text>

                    <line x1="300" y1="62" x2="300" y2="86" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#arrow-itil)"></line>

                    <rect x="20" y="92" width="560" height="236" rx="16" fill="rgba(14,165,233,0.06)" stroke="#0ea5e9" stroke-width="2.5"></rect>
                    <text x="300" y="118" font-family="Poppins, sans-serif" font-size="14" font-weight="800" fill="#0ea5e9" text-anchor="middle"><tspan class="fr">SYSTÈME DE VALEUR DES SERVICES (ITIL 4 SVS)</tspan><tspan class="en">SERVICE VALUE SYSTEM (ITIL 4 SVS)</tspan></text>

                    <rect x="40" y="130" width="520" height="32" rx="8" fill="rgba(14,165,233,0.15)"></rect>
                    <text x="300" y="151" font-family="Poppins, sans-serif" font-size="13" font-weight="700" fill="currentColor" text-anchor="middle"><tspan class="fr">7 Principes Directeurs &amp; Gouvernance</tspan><tspan class="en">7 Guiding Principles &amp; Governance</tspan></text>

                    <rect x="40" y="172" width="520" height="94" rx="10" fill="var(--card-bg)" stroke="#3b82f6" stroke-width="2"></rect>
                    <text x="300" y="193" font-family="Poppins, sans-serif" font-size="12.5" font-weight="800" fill="#3b82f6" text-anchor="middle"><tspan class="fr">SERVICE VALUE CHAIN (Chaîne de Valeur)</tspan><tspan class="en">SERVICE VALUE CHAIN</tspan></text>
                    
                    <rect x="56" y="203" width="154" height="24" rx="6" fill="rgba(59,130,246,0.15)"></rect>
                    <text x="133" y="219" font-family="Inter, sans-serif" font-size="12" font-weight="600" fill="currentColor" text-anchor="middle"><tspan class="fr">Planifier</tspan><tspan class="en">Plan</tspan></text>
                    <rect x="223" y="203" width="154" height="24" rx="6" fill="rgba(59,130,246,0.15)"></rect>
                    <text x="300" y="219" font-family="Inter, sans-serif" font-size="12" font-weight="600" fill="currentColor" text-anchor="middle"><tspan class="fr">Engager</tspan><tspan class="en">Engage</tspan></text>
                    <rect x="390" y="203" width="154" height="24" rx="6" fill="rgba(59,130,246,0.15)"></rect>
                    <text x="467" y="219" font-family="Inter, sans-serif" font-size="12" font-weight="600" fill="currentColor" text-anchor="middle">Design &amp; Transition</text>

                    <rect x="56" y="233" width="154" height="24" rx="6" fill="rgba(59,130,246,0.15)"></rect>
                    <text x="133" y="249" font-family="Inter, sans-serif" font-size="12" font-weight="600" fill="currentColor" text-anchor="middle"><tspan class="fr">Obtenir / Build</tspan><tspan class="en">Obtain / Build</tspan></text>
                    <rect x="223" y="233" width="154" height="24" rx="6" fill="rgba(59,130,246,0.15)"></rect>
                    <text x="300" y="249" font-family="Inter, sans-serif" font-size="12" font-weight="600" fill="currentColor" text-anchor="middle"><tspan class="fr">Livrer &amp; Support</tspan><tspan class="en">Deliver &amp; Support</tspan></text>
                    <rect x="390" y="233" width="154" height="24" rx="6" fill="rgba(59,130,246,0.15)"></rect>
                    <text x="467" y="249" font-family="Inter, sans-serif" font-size="12" font-weight="600" fill="currentColor" text-anchor="middle"><tspan class="fr">Améliorer</tspan><tspan class="en">Improve</tspan></text>

                    <rect x="40" y="276" width="520" height="40" rx="8" fill="rgba(14,165,233,0.15)"></rect>
                    <text x="300" y="301" font-family="Poppins, sans-serif" font-size="12.5" font-weight="700" fill="currentColor" text-anchor="middle"><tspan class="fr">34 Pratiques de Gestion &amp; Amélioration Continue (4 Dimensions)</tspan><tspan class="en">34 Management Practices &amp; Continual Improvement (4 Dimensions)</tspan></text>

                    <line x1="300" y1="330" x2="300" y2="354" stroke="#22c55e" stroke-width="2.5" marker-end="url(#arrow-itil)"></line>

                    <rect x="130" y="360" width="340" height="46" rx="12" fill="rgba(34,197,94,0.18)" stroke="#22c55e" stroke-width="2.5"></rect>
                    <text x="300" y="388" font-family="Poppins, sans-serif" font-size="15" font-weight="800" fill="#22c55e" text-anchor="middle"><tspan class="fr">VALEUR CO-CRÉÉE</tspan><tspan class="en">CO-CREATED VALUE</tspan></text>
                </svg>
                <div class="schema-caption"><span class="fr">Schéma : Le Système de Valeur des Services (SVS) et la Chaîne de Valeur ITIL 4</span><span class="en">Diagram: The ITIL 4 Service Value System (SVS) and Service Value Chain</span></div>
            </div>
            
            <div class="chapter">
                <h5><span class="fr">Chapitre 1 : Philosophie ITIL 4 et Valeur</span><span class="en">Chapter 1: ITIL 4 Philosophy and Value</span></h5>
                <p><span class="fr">ITIL (Information Technology Infrastructure Library) 4 est une évolution massive par rapport à la version 3. Le passage s'est fait de "la livraison d'un service IT" vers la <strong>Co-création de valeur</strong>. Un service IT n'a de sens que s'il génère de la valeur pour le client, et cette valeur est définie par la perception du client, pas par les métriques techniques du fournisseur IT.</span><span class="en">ITIL (Information Technology Infrastructure Library) 4 is a major evolution from version 3. The focus shifted from "delivering an IT service" to <strong>value co-creation</strong>. An IT service only makes sense if it generates value for the customer, and that value is defined by the customer's perception, not by the IT provider's technical metrics.</span></p>
            </div>
            
            <div class="chapter">
                <h5><span class="fr">Chapitre 2 : Les 4 Dimensions de la gestion des services</span><span class="en">Chapter 2: The 4 Dimensions of Service Management</span></h5>
                <p><span class="fr">ITIL 4 insiste sur une approche holistique. Pour éviter de se concentrer uniquement sur les outils techniques, il faut équilibrer 4 dimensions :</span><span class="en">ITIL 4 stresses a holistic approach. To avoid focusing only on technical tools, 4 dimensions must be balanced:</span></p>
                <ul>
                    <li><span class="fr"><strong>Organisations et personnes :</strong> Culture, rôles, compétences (le facteur humain).</span><span class="en"><strong>Organizations and people:</strong> Culture, roles, skills (the human factor).</span></li>
                    <li><span class="fr"><strong>Informations et technologies :</strong> Les outils de gestion, les bases de données (ex: ServiceNow, Jira, EasyVista).</span><span class="en"><strong>Information and technology:</strong> Management tools, databases (e.g. ServiceNow, Jira, EasyVista).</span></li>
                    <li><span class="fr"><strong>Partenaires et fournisseurs :</strong> Les contrats, accords de niveau de service (SLA), outsourcing.</span><span class="en"><strong>Partners and suppliers:</strong> Contracts, service level agreements (SLAs), outsourcing.</span></li>
                    <li><span class="fr"><strong>Flux de valeur et processus :</strong> La façon dont le travail circule pour aboutir au résultat.</span><span class="en"><strong>Value streams and processes:</strong> The way work flows to produce the outcome.</span></li>
                </ul>
            </div>

            <div class="chapter">
                <h5><span class="fr">Chapitre 3 : La Service Value Chain &amp; Pratiques Opérationnelles</span><span class="en">Chapter 3: The Service Value Chain &amp; Operational Practices</span></h5>
                <p><span class="fr">Au cœur du SVS se trouve la Chaîne de Valeur (<em>Planifier, Améliorer, Engager, Concevoir &amp; Transitionner, Obtenir/Construire, Livrer &amp; Soutenir</em>), appuyée par 34 pratiques clés :</span><span class="en">At the heart of the SVS lies the Service Value Chain (<em>Plan, Improve, Engage, Design &amp; Transition, Obtain/Build, Deliver &amp; Support</em>), backed by 34 key practices:</span></p>
                <ul>
                    <li><span class="fr"><strong>Gestion des Incidents :</strong> Rétablir le service normal le plus rapidement possible (y compris via un contournement).</span><span class="en"><strong>Incident Management:</strong> Restore normal service as quickly as possible (including through a workaround).</span></li>
                    <li><span class="fr"><strong>Gestion des Problèmes :</strong> Rechercher la cause racine (RCA) des incidents récurrents et alimenter la base d'erreurs connues (KEDB).</span><span class="en"><strong>Problem Management:</strong> Find the root cause (RCA) of recurring incidents and feed the Known Error Database (KEDB).</span></li>
                    <li><span class="fr"><strong>Habilitation des Changements (Change Enablement) :</strong> Évaluer les risques et autoriser les changements (Standard pré-approuvé, Normal via CAB, Urgent via ECAB).</span><span class="en"><strong>Change Enablement:</strong> Assess risks and authorize changes (pre-approved Standard, Normal via CAB, Emergency via ECAB).</span></li>
                </ul>
            </div>
`,
'prince2': `
            <h4><span class="fr">Cours Détaillé : Méthodologie PRINCE2</span><span class="en">Detailed Course: PRINCE2 Methodology</span></h4>

            <div class="schema-box">
                <svg viewBox="0 0 600 355" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Schéma de la gouvernance et des séquences PRINCE2" data-fr-aria-label="Schéma de la gouvernance et des séquences PRINCE2" data-en-aria-label="Diagram of PRINCE2 governance and stages">
                    <defs>
                        <marker id="arrow-p2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0ea5e9"></path>
                        </marker>
                    </defs>
                    <rect x="30" y="14" width="540" height="68" rx="12" fill="rgba(14,165,233,0.14)" stroke="#0ea5e9" stroke-width="2.5"></rect>
                    <text x="300" y="38" font-family="Poppins, sans-serif" font-size="14" font-weight="800" fill="#0ea5e9" text-anchor="middle"><tspan class="fr">COMITÉ DE PILOTAGE (Project Board) — Diriger</tspan><tspan class="en">PROJECT BOARD — Directing</tspan></text>
                    <text x="300" y="62" font-family="Inter, sans-serif" font-size="12.5" font-weight="600" fill="currentColor" text-anchor="middle"><tspan class="fr">Exécutif (Business)  •  Utilisateur Principal  •  Fournisseur Principal</tspan><tspan class="en">Executive (Business) • Senior User • Senior Supplier</tspan></text>

                    <line x1="220" y1="82" x2="220" y2="124" stroke="#22c55e" stroke-width="2.2" marker-end="url(#arrow-p2)"></line>
                    <text x="122" y="108" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#22c55e" text-anchor="middle"><tspan class="fr">Délégation &amp; Tolérances</tspan><tspan class="en">Delegation &amp; Tolerances</tspan></text>

                    <line x1="380" y1="124" x2="380" y2="82" stroke="#ef4444" stroke-width="2.2" stroke-dasharray="4 3" marker-end="url(#arrow-p2)"></line>
                    <text x="480" y="108" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#ef4444" text-anchor="middle"><tspan class="fr">Rapport d'Exception</tspan><tspan class="en">Exception Report</tspan></text>

                    <rect x="60" y="128" width="480" height="44" rx="10" fill="rgba(59,130,246,0.15)" stroke="#3b82f6" stroke-width="2"></rect>
                    <text x="300" y="155" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700" fill="currentColor" text-anchor="middle"><tspan class="fr">CHEF DE PROJET — Contrôler les Séquences</tspan><tspan class="en">PROJECT MANAGER — Controlling Stages</tspan></text>

                    <line x1="300" y1="172" x2="300" y2="198" stroke="#0ea5e9" stroke-width="2.2" marker-end="url(#arrow-p2)"></line>

                    <rect x="30" y="204" width="250" height="62" rx="10" fill="var(--badge-bg)" stroke="#94a3b8" stroke-width="1.5"></rect>
                    <text x="155" y="229" font-family="Poppins, sans-serif" font-size="13" font-weight="700" fill="currentColor" text-anchor="middle"><tspan class="fr">1. Pré-projet</tspan><tspan class="en">1. Pre-project</tspan></text>
                    <text x="155" y="250" font-family="Inter, sans-serif" font-size="12" fill="#64748b" text-anchor="middle"><tspan class="fr">Élaborer le projet (Mandat)</tspan><tspan class="en">Starting Up (Mandate)</tspan></text>

                    <line x1="284" y1="235" x2="314" y2="235" stroke="#0ea5e9" stroke-width="2.2" marker-end="url(#arrow-p2)"></line>

                    <rect x="320" y="204" width="250" height="62" rx="10" fill="rgba(14,165,233,0.12)" stroke="#0ea5e9" stroke-width="2"></rect>
                    <text x="445" y="229" font-family="Poppins, sans-serif" font-size="13" font-weight="700" fill="#0ea5e9" text-anchor="middle"><tspan class="fr">2. Séquence d'Initialisation</tspan><tspan class="en">2. Initiation Stage</tspan></text>
                    <text x="445" y="250" font-family="Inter, sans-serif" font-size="12" fill="currentColor" text-anchor="middle"><tspan class="fr">PID &amp; Business Case détaillé</tspan><tspan class="en">PID &amp; detailed Business Case</tspan></text>

                    <rect x="30" y="280" width="250" height="62" rx="10" fill="rgba(14,165,233,0.12)" stroke="#0ea5e9" stroke-width="2"></rect>
                    <text x="155" y="305" font-family="Poppins, sans-serif" font-size="13" font-weight="700" fill="#0ea5e9" text-anchor="middle"><tspan class="fr">3. Séquences de Livraison</tspan><tspan class="en">3. Delivery Stages</tspan></text>
                    <text x="155" y="326" font-family="Inter, sans-serif" font-size="12" fill="currentColor" text-anchor="middle"><tspan class="fr">Produits &amp; Limites de séquence</tspan><tspan class="en">Products &amp; Stage Boundaries</tspan></text>

                    <line x1="284" y1="311" x2="314" y2="311" stroke="#22c55e" stroke-width="2.2" marker-end="url(#arrow-p2)"></line>

                    <rect x="320" y="280" width="250" height="62" rx="10" fill="rgba(34,197,94,0.16)" stroke="#22c55e" stroke-width="2"></rect>
                    <text x="445" y="305" font-family="Poppins, sans-serif" font-size="13" font-weight="700" fill="#22c55e" text-anchor="middle"><tspan class="fr">4. Clôture du Projet</tspan><tspan class="en">4. Project Closure</tspan></text>
                    <text x="445" y="326" font-family="Inter, sans-serif" font-size="12" fill="currentColor" text-anchor="middle"><tspan class="fr">Bilan, Transfert &amp; Bénéfices</tspan><tspan class="en">Review, Handover &amp; Benefits</tspan></text>
                </svg>
                <div class="schema-caption"><span class="fr">Schéma : Gouvernance PRINCE2 — Management par exception, tolérances et séquences de livraison</span><span class="en">Diagram: PRINCE2 governance — Manage by exception, tolerances and delivery stages</span></div>
            </div>
            
            <div class="chapter">
                <h5><span class="fr">Chapitre 1 : L'approche Produit et le Business Case</span><span class="en">Chapter 1: The Product-Based Approach and the Business Case</span></h5>
                <p><span class="fr">PRINCE2 (PRojects IN Controlled Environments) est la norme de fait du gouvernement britannique, largement utilisée en Europe. C'est une méthode de gouvernance très structurée.</span><span class="en">PRINCE2 (PRojects IN Controlled Environments) is the de facto standard of the UK government and is widely used in Europe. It is a highly structured governance method.</span></p>
                <p><span class="fr">Elle se distingue par sa focalisation sur le <strong>Produit</strong> (Qu'est-ce qu'on doit livrer concrètement, avec quels critères de qualité ?) et sur le <strong>Business Case</strong> (Cas d'Affaire). Dans PRINCE2, un projet n'a de sens que s'il est rentable ou justifié d'un point de vue business. Ce Business Case est réévalué à la fin de chaque séquence : s'il n'est plus valide, le comité de pilotage ferme le projet prématurément.</span><span class="en">It stands out for its focus on the <strong>Product</strong> (What exactly must we deliver, and to which quality criteria?) and on the <strong>Business Case</strong>. In PRINCE2, a project only makes sense if it is profitable or justified from a business standpoint. The Business Case is reassessed at the end of each stage: if it is no longer valid, the Project Board closes the project prematurely.</span></p>
            </div>
            
            <div class="chapter">
                <h5><span class="fr">Chapitre 2 : Le Management par Exception</span><span class="en">Chapter 2: Manage by Exception</span></h5>
                <p><span class="fr">C'est l'un des 7 principes fondamentaux de PRINCE2. Le projet est découpé en niveaux de management (Direction, Chef de Projet, Chef d'Équipe).</span><span class="en">This is one of the 7 fundamental principles of PRINCE2. The project is divided into management levels (Directing, Project Manager, Team Manager).</span></p>
                <p><span class="fr">Pour éviter la micro-gestion, le niveau supérieur accorde au niveau inférieur des <strong>Tolérances</strong> (en termes de temps, coût, qualité, périmètre, bénéfice, risque). Tant que le Chef de Projet navigue dans ces tolérances, il ne dérange pas la Direction. S'il prévoit de dépasser une tolérance (une "exception"), il doit immédiatement remonter un "Rapport d'Exception" au Comité de Pilotage pour qu'il prenne une décision.</span><span class="en">To avoid micromanagement, each level grants the level below <strong>Tolerances</strong> (on time, cost, quality, scope, benefits, risk). As long as the Project Manager stays within these tolerances, they do not disturb the Project Board. If they forecast that a tolerance will be exceeded (an "exception"), they must immediately escalate an "Exception Report" to the Project Board for a decision.</span></p>
            </div>

            <div class="chapter">
                <h5><span class="fr">Chapitre 3 : L'Environnement (Thèmes et Processus)</span><span class="en">Chapter 3: The Environment (Themes and Processes)</span></h5>
                <p><span class="fr">PRINCE2 s'articule autour de 7 Thèmes (qui répondent aux questions Pourquoi, Qui, Quoi, Comment, Et Si, Quel impact, Où en est-on) et 7 Processus qui tracent la vie du projet :</span><span class="en">PRINCE2 is built around 7 Themes (which answer the questions Why, Who, What, How, What if, What impact, Where are we now) and 7 Processes that map out the life of the project:</span></p>
                <ul>
                    <li><span class="fr">1. Élaborer le projet (S'assurer que l'idée de base a du sens).</span><span class="en">1. Starting Up a Project (Making sure the basic idea makes sense).</span></li>
                    <li><span class="fr">2. Diriger le projet (Rôle exclusif du Comité de Pilotage).</span><span class="en">2. Directing a Project (The exclusive role of the Project Board).</span></li>
                    <li><span class="fr">3. Initialiser le projet (Planification détaillée et rédaction du PID).</span><span class="en">3. Initiating a Project (Detailed planning and writing the PID).</span></li>
                    <li><span class="fr">4. Contrôler une séquence (Travail quotidien du chef de projet).</span><span class="en">4. Controlling a Stage (The project manager's day-to-day work).</span></li>
                    <li><span class="fr">5. Gérer la livraison des produits (Travail des équipes de réalisation).</span><span class="en">5. Managing Product Delivery (The work of the delivery teams).</span></li>
                    <li><span class="fr">6. Gérer une limite de séquence (Faire le bilan et demander l'autorisation de continuer).</span><span class="en">6. Managing a Stage Boundary (Reviewing and requesting authorization to continue).</span></li>
                    <li><span class="fr">7. Clore le projet (Démobilisation et évaluation finale).</span><span class="en">7. Closing a Project (Demobilization and final evaluation).</span></li>
                </ul>
            </div>
`,
'cloud-cyber': `
            <h4><span class="fr">Cours Détaillé : Cloud Hybride, DevOps &amp; Cybersécurité</span><span class="en">Detailed Course: Hybrid Cloud, DevOps &amp; Cybersecurity</span></h4>

            <div class="schema-box">
                <svg viewBox="0 0 600 450" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Schéma de l'architecture Cloud Hybride, DevSecOps et Résilience" data-fr-aria-label="Schéma de l'architecture Cloud Hybride, DevSecOps et Résilience" data-en-aria-label="Diagram of the Hybrid Cloud, DevSecOps and Resilience architecture">
                    <defs>
                        <marker id="arrow-cloud" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0ea5e9"></path>
                        </marker>
                    </defs>
                    <rect x="16" y="12" width="568" height="134" rx="14" fill="rgba(14,165,233,0.06)" stroke="#0ea5e9" stroke-width="2"></rect>
                    <text x="300" y="36" font-family="Poppins, sans-serif" font-size="14" font-weight="800" fill="#0ea5e9" text-anchor="middle"><tspan class="fr">1. DEVSECOPS, IaC &amp; OBSERVABILITÉ</tspan><tspan class="en">1. DEVSECOPS, IaC &amp; OBSERVABILITY</tspan></text>

                    <rect x="32" y="50" width="164" height="80" rx="8" fill="rgba(14,165,233,0.14)" stroke="#0ea5e9" stroke-width="1.5"></rect>
                    <text x="114" y="76" font-family="Poppins, sans-serif" font-size="13" font-weight="700" fill="currentColor" text-anchor="middle">IaC (Terraform)</text>
                    <text x="114" y="98" font-family="Inter, sans-serif" font-size="11.5" fill="#64748b" text-anchor="middle"><tspan class="fr">Zéro dérive config.</tspan><tspan class="en">Zero config drift</tspan></text>

                    <line x1="199" y1="90" x2="215" y2="90" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arrow-cloud)"></line>

                    <rect x="218" y="50" width="164" height="80" rx="8" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.5"></rect>
                    <text x="300" y="76" font-family="Poppins, sans-serif" font-size="13" font-weight="700" fill="currentColor" text-anchor="middle"><tspan class="fr">Pipeline CI/CD</tspan><tspan class="en">CI/CD Pipeline</tspan></text>
                    <text x="300" y="98" font-family="Inter, sans-serif" font-size="11.5" fill="#64748b" text-anchor="middle"><tspan class="fr">Tests &amp; Scans sécu</tspan><tspan class="en">Tests &amp; security scans</tspan></text>

                    <line x1="385" y1="90" x2="401" y2="90" stroke="#22c55e" stroke-width="2" marker-end="url(#arrow-cloud)"></line>

                    <rect x="404" y="50" width="164" height="80" rx="8" fill="rgba(34,197,94,0.15)" stroke="#22c55e" stroke-width="1.5"></rect>
                    <text x="486" y="76" font-family="Poppins, sans-serif" font-size="13" font-weight="700" fill="#22c55e" text-anchor="middle"><tspan class="fr">Métriques DORA</tspan><tspan class="en">DORA Metrics</tspan></text>
                    <text x="486" y="98" font-family="Inter, sans-serif" font-size="11.5" fill="currentColor" text-anchor="middle">Logs &amp; MTTR</text>

                    <rect x="16" y="160" width="568" height="134" rx="14" fill="rgba(245,158,11,0.06)" stroke="#f59e0b" stroke-width="2"></rect>
                    <text x="300" y="184" font-family="Poppins, sans-serif" font-size="14" font-weight="800" fill="#f59e0b" text-anchor="middle"><tspan class="fr">2. SÉCURITÉ ZERO TRUST &amp; GOUVERNANCE FINOPS</tspan><tspan class="en">2. ZERO TRUST SECURITY &amp; FINOPS GOVERNANCE</tspan></text>

                    <rect x="32" y="198" width="258" height="80" rx="8" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="1.5"></rect>
                    <text x="161" y="222" font-family="Poppins, sans-serif" font-size="13" font-weight="700" fill="#ef4444" text-anchor="middle"><tspan class="fr">Architecture Zero Trust</tspan><tspan class="en">Zero Trust Architecture</tspan></text>
                    <text x="161" y="243" font-family="Inter, sans-serif" font-size="12" fill="currentColor" text-anchor="middle"><tspan class="fr">Identité (MFA/SSO) + État Poste</tspan><tspan class="en">Identity (MFA/SSO) + Device State</tspan></text>
                    <text x="161" y="262" font-family="Inter, sans-serif" font-size="11.5" fill="#64748b" text-anchor="middle"><tspan class="fr">Moindre privilège &amp; Micro-seg.</tspan><tspan class="en">Least privilege &amp; Micro-seg.</tspan></text>

                    <rect x="310" y="198" width="258" height="80" rx="8" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.5"></rect>
                    <text x="439" y="222" font-family="Poppins, sans-serif" font-size="13" font-weight="700" fill="#f59e0b" text-anchor="middle"><tspan class="fr">Boucle FinOps Cloud</tspan><tspan class="en">Cloud FinOps Loop</tspan></text>
                    <text x="439" y="243" font-family="Inter, sans-serif" font-size="12" fill="currentColor" text-anchor="middle"><tspan class="fr">Informer → Optimiser → Opérer</tspan><tspan class="en">Inform → Optimize → Operate</tspan></text>
                    <text x="439" y="262" font-family="Inter, sans-serif" font-size="11.5" fill="#64748b" text-anchor="middle"><tspan class="fr">Tagging, Rightsizing &amp; Hybride</tspan><tspan class="en">Tagging, Rightsizing &amp; Hybrid</tspan></text>

                    <rect x="16" y="308" width="568" height="130" rx="14" fill="rgba(34,197,94,0.06)" stroke="#22c55e" stroke-width="2"></rect>
                    <text x="300" y="332" font-family="Poppins, sans-serif" font-size="14" font-weight="800" fill="#22c55e" text-anchor="middle"><tspan class="fr">3. RÉSILIENCE, SAUVEGARDE &amp; MCO</tspan><tspan class="en">3. RESILIENCE, BACKUP &amp; OPERATIONS</tspan></text>

                    <rect x="32" y="346" width="170" height="76" rx="8" fill="rgba(14,165,233,0.14)" stroke="#0ea5e9" stroke-width="1.5"></rect>
                    <text x="117" y="372" font-family="Poppins, sans-serif" font-size="13" font-weight="700" fill="#0ea5e9" text-anchor="middle">RPO vs RTO</text>
                    <text x="117" y="394" font-family="Inter, sans-serif" font-size="11.5" fill="currentColor" text-anchor="middle"><tspan class="fr">Perte vs Coupure max</tspan><tspan class="en">Max loss vs outage</tspan></text>

                    <rect x="215" y="346" width="170" height="76" rx="8" fill="rgba(168,85,247,0.14)" stroke="#a855f7" stroke-width="1.5"></rect>
                    <text x="300" y="372" font-family="Poppins, sans-serif" font-size="13" font-weight="700" fill="#a855f7" text-anchor="middle"><tspan class="fr">Règle 3-2-1-1-0</tspan><tspan class="en">3-2-1-1-0 Rule</tspan></text>
                    <text x="300" y="394" font-family="Inter, sans-serif" font-size="11.5" fill="currentColor" text-anchor="middle"><tspan class="fr">Hors site &amp; immuable</tspan><tspan class="en">Off-site &amp; immutable</tspan></text>

                    <rect x="398" y="346" width="170" height="76" rx="8" fill="rgba(34,197,94,0.16)" stroke="#22c55e" stroke-width="1.5"></rect>
                    <text x="483" y="372" font-family="Poppins, sans-serif" font-size="13" font-weight="700" fill="#22c55e" text-anchor="middle"><tspan class="fr">Tests PRA &amp; DEX</tspan><tspan class="en">DR Tests &amp; Drills</tspan></text>
                    <text x="483" y="394" font-family="Inter, sans-serif" font-size="11.5" fill="currentColor" text-anchor="middle"><tspan class="fr">Bascule &amp; Runbooks</tspan><tspan class="en">Failover &amp; Runbooks</tspan></text>
                </svg>
                <div class="schema-caption"><span class="fr">Schéma : Piliers modernes des infrastructures IT — DevSecOps, Zero Trust, FinOps et Résilience PRA/PCA</span><span class="en">Diagram: Modern pillars of IT infrastructure — DevSecOps, Zero Trust, FinOps and DRP/BCP Resilience</span></div>
            </div>

            <div class="chapter">
                <h5><span class="fr">Chapitre 1 : DevOps, CI/CD &amp; Infrastructure as Code</span><span class="en">Chapter 1: DevOps, CI/CD &amp; Infrastructure as Code</span></h5>
                <p><span class="fr">Le mouvement <strong>DevOps</strong> (culture <em>CALMS</em>) brise le cloisonnement entre études et production en automatisant le cycle de vie applicatif et infrastructure. Grâce à l'<strong>Infrastructure as Code (IaC)</strong> (Terraform, Ansible, Bicep), les serveurs, réseaux et politiques de sécurité sont versionnés et déployés de manière reproductible, éliminant les dérives manuelles.</span><span class="en">The <strong>DevOps</strong> movement (<em>CALMS</em> culture) breaks down the silo between development and operations by automating the application and infrastructure lifecycle. With <strong>Infrastructure as Code (IaC)</strong> (Terraform, Ansible, Bicep), servers, networks and security policies are versioned and deployed reproducibly, eliminating manual drift.</span></p>
            </div>

            <div class="chapter">
                <h5><span class="fr">Chapitre 2 : Cloud Hybride &amp; Gouvernance FinOps</span><span class="en">Chapter 2: Hybrid Cloud &amp; FinOps Governance</span></h5>
                <p><span class="fr">L'hybridation (DataCenter On-Premise interconnecté avec Azure/AWS/M365) nécessite une stratégie de migration adaptée (<strong>6R</strong> : <em>Rehost, Replatform, Refactor, Repurchase, Retire, Retain</em>) et un pilotage <strong>FinOps</strong> continu (<em>Informer, Optimiser, Opérer</em>) pour maîtriser les coûts opérationnels (OPEX).</span><span class="en">Hybridization (an On-Premise data center interconnected with Azure/AWS/M365) requires a suitable migration strategy (<strong>6R</strong>: <em>Rehost, Replatform, Refactor, Repurchase, Retire, Retain</em>) and continuous <strong>FinOps</strong> management (<em>Inform, Optimize, Operate</em>) to control operating costs (OPEX).</span></p>
            </div>

            <div class="chapter">
                <h5><span class="fr">Chapitre 3 : Architecture Zero Trust &amp; Résilience (PRA/PCA)</span><span class="en">Chapter 3: Zero Trust Architecture &amp; Resilience (DRP/BCP)</span></h5>
                <p><span class="fr">Le modèle <strong>Zero Trust</strong> impose une vérification explicite de chaque identité (MFA, SSO, Conditional Access) et de la conformité du terminal (Intune/MDM) selon le principe du moindre privilège.</span><span class="en">The <strong>Zero Trust</strong> model requires explicit verification of every identity (MFA, SSO, Conditional Access) and of device compliance (Intune/MDM), following the principle of least privilege.</span></p>
                <p><span class="fr">Côté exploitation (<strong>MCO/MCS</strong>), la résilience repose sur le calibrage du <strong>RPO</strong> et du <strong>RTO</strong>, l'application de la règle de sauvegarde <strong>3-2-1-1-0</strong> (incluant une copie immuable contre les ransomwares) et la réalisation régulière d'exercices de bascule PRA.</span><span class="en">On the operations side (<strong>operational and security maintenance</strong>), resilience relies on setting the right <strong>RPO</strong> and <strong>RTO</strong>, applying the <strong>3-2-1-1-0</strong> backup rule (including an immutable copy against ransomware) and running regular disaster recovery failover exercises.</span></p>
            </div>
`,
};
