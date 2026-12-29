// Cours détaillés (un par identifiant). Les passages bilingues utilisent <span class="fr">…</span><span class="en">…</span>.
window.COURSES = {
'posture': `
            <h4><span class="fr">Cours Détaillé : Posture du Chef de Projet</span><span class="en">Detailed Course: Project Manager Mindset</span></h4>

            <div class="chapter" data-card="0">
                <h5><span class="fr">1. Parties Prenantes</span><span class="en">1. Stakeholders</span></h5>
                <p><span class="fr">Une partie prenante est toute personne ou tout groupe qui influence le projet, ou qui en subit les effets. Les classer selon leur pouvoir et leur intérêt permet de doser l'effort de communication.</span><span class="en">A stakeholder is anyone who influences the project or is affected by it. Ranking them by power and interest helps decide how much communication effort each one needs.</span></p>
                <ul>
                    <li><span class="fr"><strong>Gérer de près :</strong> pouvoir et intérêt forts (sponsor, métier clé). COPIL et échanges fréquents.</span><span class="en"><strong>Manage closely:</strong> high power and high interest (sponsor, key business owners). SteerCo and frequent contact.</span></li>
                    <li><span class="fr"><strong>Satisfaire et informer :</strong> des points courts pour les décideurs peu impliqués ; des démos, FAQ et formations pour les utilisateurs très concernés.</span><span class="en"><strong>Keep satisfied and informed:</strong> short updates for decision makers who are less involved; demos, FAQs and training for highly concerned users.</span></li>
                    <li><span class="fr"><strong>Plan de communication :</strong> pour chaque public, le message, le canal, la fréquence et l'émetteur. La cartographie se fait au cadrage puis se revoit à chaque phase.</span><span class="en"><strong>Communication plan:</strong> message, channel, frequency and sender for each audience. Map at scoping, then review at each phase.</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> Sur un déploiement Windows Hello, le support n'a pas de pouvoir de décision mais recevra les appels : on l'associe au pilote avant les utilisateurs.</span><span class="en"><strong>In a project:</strong> In a Windows Hello rollout, the service desk has no decision power but will take the calls: involve it in the pilot before end users.</span></p>
            </div>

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

            <div class="chapter" data-card="1">
                <h5><span class="fr">2. COPIL &amp; Arbitrage</span><span class="en">2. SteerCo &amp; Trade-offs</span></h5>
                <p><span class="fr">La gouvernance distingue le COPROJ, qui pilote au quotidien, du COPIL, qui arbitre le périmètre, le budget et le calendrier. On ne porte au COPIL que ce que l'équipe projet ne peut pas trancher seule.</span><span class="en">Governance separates the project committee, which steers day to day, from the SteerCo, which rules on scope, budget and schedule. Only what the project team cannot settle on its own goes to the SteerCo.</span></p>
                <ul>
                    <li><span class="fr"><strong>Préparer la décision :</strong> le problème et son impact chiffré, 2 ou 3 options (coût, délai, risque), votre recommandation et la date butoir.</span><span class="en"><strong>Prepare the decision:</strong> the problem and its quantified impact, 2 or 3 options (cost, time, risk), your recommendation and the deadline.</span></li>
                    <li><span class="fr"><strong>Tracer :</strong> chaque décision est consignée avec sa date et son responsable.</span><span class="en"><strong>Record:</strong> every decision is logged with its date and owner.</span></li>
                    <li><span class="fr"><strong>Alerter tôt et savoir dire non :</strong> un risque signalé à temps laisse des options ; accepter un ajout, c'est nommer ce qu'il décale.</span><span class="en"><strong>Escalate early and say no:</strong> a risk raised in time leaves options; accepting an addition means naming what it pushes back.</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> « La recette prend deux semaines de retard. Option A : décaler la bascule. Option B : réduire le périmètre du premier lot. Je recommande B, à décider avant vendredi. »</span><span class="en"><strong>In a project:</strong> “Acceptance testing is two weeks late. Option A: postpone go-live. Option B: reduce the scope of the first wave. I recommend B, to be decided before Friday.”</span></p>
            </div>

            <div class="chapter" data-card="2">
                <h5><span class="fr">3. Leadership au Service de l'Équipe</span><span class="en">3. Servant Leadership</span></h5>
                <p><span class="fr">En organisation matricielle, le chef de projet n'est souvent pas le manager des contributeurs. Il obtient leur engagement par le sens donné au travail, l'aide apportée et la qualité de ses retours.</span><span class="en">In a matrix organisation, the project manager is often not the contributors' line manager. Commitment comes from giving the work meaning, helping people and giving good feedback.</span></p>
                <ul>
                    <li><span class="fr"><strong>Donner du sens et protéger :</strong> relier chaque lot à un bénéfice métier, lever les obstacles, limiter les interruptions.</span><span class="en"><strong>Give meaning and protect:</strong> link each work package to a business benefit, remove obstacles, limit interruptions.</span></li>
                    <li><span class="fr"><strong>Feedback SBI :</strong> décrire la Situation, le Comportement observé et son Impact, sans juger la personne.</span><span class="en"><strong>SBI feedback:</strong> describe the Situation, the observed Behaviour and its Impact, without judging the person.</span></li>
                    <li><span class="fr"><strong>Reconnaître :</strong> créditer publiquement les contributions, y compris auprès du manager hiérarchique.</span><span class="en"><strong>Recognise:</strong> credit contributions publicly, including to the line manager.</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> « Lors de la bascule de mardi (situation), tu as documenté chaque étape (comportement) : l'équipe de nuit a pu reprendre sans t'appeler (impact). »</span><span class="en"><strong>In a project:</strong> “During Tuesday's cutover (situation), you documented every step (behaviour): the night team took over without calling you (impact).”</span></p>
            </div>

            <div class="chapter" data-card="3">
                <h5><span class="fr">4. Gestion des Conflits</span><span class="en">4. Conflict Management</span></h5>
                <p><span class="fr">Un désaccord sur une solution est normal et souvent utile. Il devient un problème quand il vise les personnes ou bloque les décisions. Le mode de résolution se choisit selon l'enjeu et la relation à préserver.</span><span class="en">Disagreeing about a solution is normal and often useful. It becomes a problem when it targets people or blocks decisions. Choose how to resolve it according to the stakes and the relationship to preserve.</span></p>
                <ul>
                    <li><span class="fr"><strong>Collaborer :</strong> chercher ensemble une solution gagnant-gagnant, quand l'enjeu est fort et qu'on a du temps.</span><span class="en"><strong>Collaborate:</strong> look for a win-win together when the stakes are high and there is time.</span></li>
                    <li><span class="fr"><strong>Compromettre ou imposer :</strong> chacun cède une partie ; on impose seulement en cas d'urgence ou de risque pour la sécurité.</span><span class="en"><strong>Compromise or compete:</strong> each side gives something up; impose only in an emergency or when security is at risk.</span></li>
                    <li><span class="fr"><strong>Accommoder ou éviter :</strong> pour un enjeu mineur, ou pour laisser retomber la tension avant d'en reparler.</span><span class="en"><strong>Accommodate or avoid:</strong> for minor issues, or to let tension settle before coming back to it.</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> La sécurité exige le MFA partout, le métier craint pour ses postes partagés : on réunit les deux sur les cas d'usage réels et on cherche une authentification adaptée à ces postes.</span><span class="en"><strong>In a project:</strong> Security wants MFA everywhere, the business worries about shared workstations: bring both together on real use cases and find an authentication method suited to those machines.</span></p>
            </div>

            <div class="chapter" data-card="4">
                <h5><span class="fr">5. Gestion de Crise</span><span class="en">5. Crisis Management</span></h5>
                <p><span class="fr">En crise, la priorité est de rétablir le service. La recherche de la cause profonde vient ensuite. Les rôles sont répartis : un pilote, des experts, un porte-parole et une personne qui tient la main courante.</span><span class="en">In a crisis, restoring service comes first; root cause analysis comes afterwards. Roles are split: one incident lead, experts, one spokesperson and someone keeping the log.</span></p>
                <ul>
                    <li><span class="fr"><strong>Qualifier et décider :</strong> qui est touché, avec quel impact ; retour arrière selon des critères fixés avant la bascule.</span><span class="en"><strong>Assess and decide:</strong> who is affected and how; roll back according to criteria agreed before go-live.</span></li>
                    <li><span class="fr"><strong>Communiquer :</strong> des points réguliers, des faits établis et l'heure du prochain point.</span><span class="en"><strong>Communicate:</strong> regular updates, established facts and the time of the next update.</span></li>
                    <li><span class="fr"><strong>Tenir et apprendre :</strong> relayer les équipes au-delà de quelques heures, puis faire un retour d'expérience sans recherche de coupable, avec des actions datées.</span><span class="en"><strong>Last and learn:</strong> rotate teams beyond a few hours, then run a blameless review with dated actions.</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> La messagerie ne reçoit plus après la bascule : retour à l'ancien routage si le flux n'est pas rétabli à l'heure prévue, et un point toutes les 30 minutes.</span><span class="en"><strong>In a project:</strong> Mail stops arriving after the cutover: return to the old routing if flow is not restored by the agreed time, with an update every 30 minutes.</span></p>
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
`,
'ia': `
            <h4><span class="fr">Cours Détaillé : IA &amp; AIOps</span><span class="en">Detailed Course: AI &amp; AIOps</span></h4>

            <div class="chapter" data-card="0">
                <h5><span class="fr">1. IA Générative &amp; LLM</span><span class="en">1. Generative AI &amp; LLMs</span></h5>
                <p><span class="fr">Un grand modèle de langage (LLM) produit du texte en prédisant la suite la plus probable. Il est très à l'aise pour rédiger, résumer ou coder, mais il ne vérifie pas de lui-même ce qu'il affirme.</span><span class="en">A large language model (LLM) generates text by predicting the most likely continuation. It is very good at writing, summarising or coding, but it does not check its own claims.</span></p>
                <ul>
                    <li><span class="fr"><strong>Tokens et contexte :</strong> le texte est découpé en fragments qui déterminent le coût ; la fenêtre de contexte limite ce que le modèle lit en une fois.</span><span class="en"><strong>Tokens and context:</strong> text is split into fragments that drive cost; the context window limits what the model reads at once.</span></li>
                    <li><span class="fr"><strong>Hallucination :</strong> une réponse plausible mais fausse. On la réduit avec des sources fournies, une évaluation et une relecture humaine.</span><span class="en"><strong>Hallucination:</strong> a plausible but wrong answer. Reduce it with supplied sources, evaluation and human review.</span></li>
                    <li><span class="fr"><strong>Données :</strong> vérifier où partent les données saisies et si elles sont réutilisées avant d'ouvrir l'outil.</span><span class="en"><strong>Data:</strong> check where the data goes and whether it is reused before opening up the tool.</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> Un assistant rédige les comptes rendus de COPIL ; le chef de projet les relit avant envoi, car une décision mal retranscrite engage le projet.</span><span class="en"><strong>In a project:</strong> An assistant drafts SteerCo minutes; the project manager reviews them before sending, because a misreported decision commits the project.</span></p>
            </div>

            <div class="chapter" data-card="1">
                <h5><span class="fr">2. RAG : l'IA sur vos Documents</span><span class="en">2. RAG: AI on Your Documents</span></h5>
                <p><span class="fr">Le RAG (génération augmentée par recherche) donne au modèle, au moment de la question, les passages utiles de vos documents. La réponse peut citer ses sources et la connaissance se met à jour sans réentraîner le modèle.</span><span class="en">RAG (retrieval-augmented generation) gives the model the relevant passages from your documents at question time. The answer can cite sources and knowledge is updated without retraining the model.</span></p>
                <ul>
                    <li><span class="fr"><strong>Indexer puis retrouver :</strong> les documents sont découpés, transformés en vecteurs (embeddings), puis les passages proches de la question sont sélectionnés.</span><span class="en"><strong>Index then retrieve:</strong> documents are split, turned into vectors (embeddings), and the passages closest to the question are selected.</span></li>
                    <li><span class="fr"><strong>Droits d'accès :</strong> la recherche ne doit remonter que ce que l'utilisateur a le droit de lire.</span><span class="en"><strong>Access rights:</strong> retrieval must only return what the user is allowed to read.</span></li>
                    <li><span class="fr"><strong>Évaluer :</strong> un jeu de questions de référence, rejoué à chaque changement. Le fine-tuning ajuste le comportement, pas la base de connaissances.</span><span class="en"><strong>Evaluate:</strong> a set of reference questions replayed after each change. Fine-tuning adjusts behaviour, not the knowledge base.</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> Un assistant du support répond à partir des procédures internes et affiche le lien vers l'article utilisé.</span><span class="en"><strong>In a project:</strong> A service desk assistant answers from internal procedures and shows a link to the article it used.</span></p>
            </div>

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

            <div class="chapter" data-card="2">
                <h5><span class="fr">3. Agents IA</span><span class="en">3. AI Agents</span></h5>
                <p><span class="fr">Un agent IA ne se contente pas de répondre : il enchaîne des étapes et utilise des outils (API, scripts, connecteurs comme le protocole MCP) pour atteindre un objectif. Comme il agit, ses droits et ses limites deviennent un sujet de projet.</span><span class="en">An AI agent does more than answer: it chains steps and uses tools (APIs, scripts, connectors such as the MCP protocol) to reach a goal. Because it acts, its rights and limits become a project topic.</span></p>
                <ul>
                    <li><span class="fr"><strong>Moindre privilège :</strong> un compte dédié, avec seulement les droits nécessaires à sa mission.</span><span class="en"><strong>Least privilege:</strong> a dedicated account with only the rights its task needs.</span></li>
                    <li><span class="fr"><strong>Humain dans la boucle :</strong> les actions sensibles (suppression, envoi, changement en production) sont validées et journalisées.</span><span class="en"><strong>Human in the loop:</strong> sensitive actions (deletion, sending, production changes) are approved and logged.</span></li>
                    <li><span class="fr"><strong>Injection de prompt :</strong> un contenu piégé (courriel, page, ticket) peut détourner l'agent. Tout contenu lu reste une donnée, jamais un ordre.</span><span class="en"><strong>Prompt injection:</strong> booby-trapped content (email, page, ticket) can hijack the agent. Whatever it reads is data, never an order.</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> Un agent qualifie les tickets et propose une résolution ; la réinitialisation d'un compte reste validée par un technicien.</span><span class="en"><strong>In a project:</strong> An agent triages tickets and suggests a fix; resetting an account still requires a technician's approval.</span></p>
            </div>

            <div class="chapter" data-card="3">
                <h5><span class="fr">4. AIOps</span><span class="en">4. AIOps</span></h5>
                <p><span class="fr">L'AIOps applique l'analyse de données et l'apprentissage automatique aux métriques, journaux et traces pour détecter et traiter les incidents plus vite. Il complète la supervision et les pratiques ITIL.</span><span class="en">AIOps applies data analysis and machine learning to metrics, logs and traces to detect and handle incidents faster. It complements monitoring and ITIL practices.</span></p>
                <ul>
                    <li><span class="fr"><strong>Corréler et détecter :</strong> regrouper les alertes d'une même cause et repérer un écart avant la panne.</span><span class="en"><strong>Correlate and detect:</strong> group alerts sharing a cause and spot deviations before an outage.</span></li>
                    <li><span class="fr"><strong>Remédier :</strong> des runbooks automatisés, supervisés, avec un retour arrière possible.</span><span class="en"><strong>Remediate:</strong> automated, supervised runbooks with a way back.</span></li>
                    <li><span class="fr"><strong>Mesurer :</strong> bruit d'alertes, délai de détection (MTTD) et de rétablissement (MTTR). Sans CMDB fiable ni runbooks éprouvés, l'outil déçoit.</span><span class="en"><strong>Measure:</strong> alert noise, time to detect (MTTD) and to restore (MTTR). Without a reliable CMDB and proven runbooks, the tool disappoints.</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> Cinquante alertes après la panne d'un commutateur deviennent un seul incident rattaché à sa cause.</span><span class="en"><strong>In a project:</strong> Fifty alerts after a switch failure become a single incident linked to its cause.</span></p>
            </div>

            <div class="chapter" data-card="4">
                <h5><span class="fr">5. AI Act Européen</span><span class="en">5. EU AI Act</span></h5>
                <p><span class="fr">L'AI Act est le règlement européen sur l'intelligence artificielle. Il classe les usages selon le risque : plus il est élevé, plus les obligations sont lourdes, avec des rôles distincts pour le fournisseur et le déployeur.</span><span class="en">The AI Act is the European regulation on artificial intelligence. It ranks uses by risk: the higher the risk, the heavier the obligations, with distinct roles for providers and deployers.</span></p>
                <ul>
                    <li><span class="fr"><strong>Interdit ou haut risque :</strong> pratiques inacceptables interdites depuis février 2025 (jusqu'à 35 M€ ou 7 % du chiffre d'affaires mondial) ; haut risque de l'annexe III à partir du 2 décembre 2027, annexe I en août 2028.</span><span class="en"><strong>Banned or high risk:</strong> unacceptable practices banned since February 2025 (up to €35M or 7% of worldwide turnover); Annex III high risk from 2 December 2027, Annex I in August 2028.</span></li>
                    <li><span class="fr"><strong>Transparence :</strong> signaler qu'on parle à un chatbot et identifier les deepfakes (depuis août 2026).</span><span class="en"><strong>Transparency:</strong> tell people they are talking to a chatbot and label deepfakes (since August 2026).</span></li>
                    <li><span class="fr"><strong>Réflexe projet :</strong> inventorier les usages, les classer au cadrage et vérifier les textes à jour : le calendrier a été modifié en 2026.</span><span class="en"><strong>Project reflex:</strong> inventory uses, classify them at scoping and check the latest texts: the timeline changed in 2026.</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> Un tri automatique de CV relève du haut risque ; un filtre anti-spam, du risque minimal.</span><span class="en"><strong>In a project:</strong> Automated CV screening is high risk; a spam filter is minimal risk.</span></p>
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
`,
'conformite': `
            <h4><span class="fr">Cours Détaillé : Cybersécurité &amp; Conformité</span><span class="en">Detailed Course: Cybersecurity &amp; Compliance</span></h4>

            <div class="chapter" data-card="0">
                <h5><span class="fr">1. Directive NIS2</span><span class="en">1. NIS2 Directive</span></h5>
                <p><span class="fr">NIS2 est une directive européenne : chaque État la transpose. Elle impose des mesures de cybersécurité aux entités « essentielles » et « importantes » de 18 secteurs. En France, la loi a été promulguée le 23 décembre 2026 ; les décrets précisent l'application.</span><span class="en">NIS2 is an EU directive that each state transposes. It imposes cybersecurity measures on “essential” and “important” entities in 18 sectors. In France, the law was enacted on 23 December 2026; decrees set out how it applies.</span></p>
                <ul>
                    <li><span class="fr"><strong>Notifier :</strong> alerte précoce sous 24 h, notification sous 72 h, rapport final sous un mois après la notification.</span><span class="en"><strong>Report:</strong> early warning within 24h, notification within 72h, final report within one month of the notification.</span></li>
                    <li><span class="fr"><strong>Responsabilité :</strong> la direction approuve et supervise les mesures ; la sécurité des fournisseurs en fait partie.</span><span class="en"><strong>Accountability:</strong> management approves and oversees the measures; supplier security is part of them.</span></li>
                    <li><span class="fr"><strong>Sanctions :</strong> des plafonds d'au moins 10 M€ ou 2 % du chiffre d'affaires mondial (entités essentielles), 7 M€ ou 1,4 % (importantes).</span><span class="en"><strong>Penalties:</strong> maximums of at least €10M or 2% of worldwide turnover (essential entities), €7M or 1.4% (important ones).</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> Au cadrage d'un projet d'infrastructure, on vérifie si l'organisation est concernée et on ajoute les clauses de notification aux contrats des fournisseurs.</span><span class="en"><strong>In a project:</strong> When scoping an infrastructure project, check whether the organisation is in scope and add notification clauses to supplier contracts.</span></p>
            </div>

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

            <div class="chapter" data-card="1">
                <h5><span class="fr">2. Règlement DORA</span><span class="en">2. DORA Regulation</span></h5>
                <p><span class="fr">DORA est un règlement, directement applicable au secteur financier depuis le 17 janvier 2025. Il vise la résilience opérationnelle numérique et prime sur NIS2 pour les sujets qu'il couvre. Il ne faut pas le confondre avec les métriques DORA du DevOps.</span><span class="en">DORA is a regulation, directly applicable to the financial sector since 17 January 2025. It targets digital operational resilience and prevails over NIS2 on the matters it covers. Do not confuse it with the DevOps DORA metrics.</span></p>
                <ul>
                    <li><span class="fr"><strong>Gérer les risques et les incidents :</strong> gouvernance des risques TIC, classification et déclaration des incidents majeurs.</span><span class="en"><strong>Manage risks and incidents:</strong> ICT risk governance, classification and reporting of major incidents.</span></li>
                    <li><span class="fr"><strong>Tester :</strong> tests de résilience réguliers, et tests d'intrusion avancés (TLPT) pour les entités désignées.</span><span class="en"><strong>Test:</strong> regular resilience testing, plus threat-led penetration testing (TLPT) for designated entities.</span></li>
                    <li><span class="fr"><strong>Prestataires TIC :</strong> registre des contrats, clauses obligatoires, stratégie de sortie ; le partage d'informations sur les menaces est encouragé.</span><span class="en"><strong>ICT providers:</strong> register of contracts, mandatory clauses, exit strategy; sharing threat information is encouraged.</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> Une banque migre vers un service cloud : le projet prévoit l'inscription au registre, le droit d'audit et un plan de sortie testé.</span><span class="en"><strong>In a project:</strong> A bank moves to a cloud service: the project plans the register entry, audit rights and a tested exit plan.</span></p>
            </div>

            <div class="chapter" data-card="2">
                <h5><span class="fr">3. RGPD &amp; Projets IT</span><span class="en">3. GDPR in IT Projects</span></h5>
                <p><span class="fr">Le RGPD encadre tout traitement de données personnelles. Dans un projet IT, il se prépare au cadrage (protection dès la conception), pas au moment de la recette.</span><span class="en">The GDPR governs any processing of personal data. In an IT project it is prepared at scoping (privacy by design), not at acceptance testing.</span></p>
                <ul>
                    <li><span class="fr"><strong>Minimiser :</strong> une finalité claire, seulement les données nécessaires, une durée de conservation définie, et une inscription au registre des traitements.</span><span class="en"><strong>Minimise:</strong> a clear purpose, only the necessary data, a set retention period and an entry in the record of processing.</span></li>
                    <li><span class="fr"><strong>AIPD :</strong> une analyse d'impact est requise quand le traitement présente un risque élevé pour les personnes ; le DPO est consulté.</span><span class="en"><strong>DPIA:</strong> an impact assessment is required when processing poses a high risk to individuals; the DPO is consulted.</span></li>
                    <li><span class="fr"><strong>Violation :</strong> notification à la CNIL sous 72 h sauf risque improbable ; information des personnes si le risque est élevé.</span><span class="en"><strong>Breach:</strong> notify the CNIL within 72h unless risk is unlikely; inform individuals if the risk is high.</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> Pour une solution qui journalise l'activité des utilisateurs : quels champs, combien de temps, qui y accède, et quel contrat de sous-traitance avec l'éditeur ?</span><span class="en"><strong>In a project:</strong> For a tool that logs user activity: which fields, for how long, who has access, and what processor agreement with the vendor?</span></p>
            </div>

            <div class="chapter" data-card="3">
                <h5><span class="fr">4. ISO/IEC 27001</span><span class="en">4. ISO/IEC 27001</span></h5>
                <p><span class="fr">L'ISO/IEC 27001 certifie un système de management de la sécurité de l'information, pas un produit. L'organisation analyse ses risques, choisit ses mesures et s'améliore en continu.</span><span class="en">ISO/IEC 27001 certifies an information security management system, not a product. The organisation analyses its risks, selects controls and improves continuously.</span></p>
                <ul>
                    <li><span class="fr"><strong>93 mesures en annexe A (version 2022) :</strong> 37 organisationnelles, 8 liées aux personnes, 14 physiques et 34 technologiques.</span><span class="en"><strong>93 controls in Annex A (2022 version):</strong> 37 organisational, 8 people, 14 physical and 34 technological.</span></li>
                    <li><span class="fr"><strong>Déclaration d'applicabilité :</strong> elle justifie les mesures retenues ou écartées.</span><span class="en"><strong>Statement of Applicability:</strong> it justifies which controls are kept or excluded.</span></li>
                    <li><span class="fr"><strong>Amélioration continue :</strong> audits internes, revue de direction et cycle PDCA.</span><span class="en"><strong>Continual improvement:</strong> internal audits, management review and the PDCA cycle.</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> Un projet qui ajoute un serveur d'administration montre quelles mesures s'appliquent (accès privilégiés, journalisation, sauvegarde) et en garde la preuve.</span><span class="en"><strong>In a project:</strong> A project adding an admin server shows which controls apply (privileged access, logging, backup) and keeps the evidence.</span></p>
            </div>

            <div class="chapter" data-card="4">
                <h5><span class="fr">5. EBIOS Risk Manager</span><span class="en">5. EBIOS Risk Manager</span></h5>
                <p><span class="fr">EBIOS Risk Manager est la méthode d'analyse de risques de l'ANSSI. Elle part des enjeux métiers et construit des scénarios d'attaque, en cinq ateliers, jusqu'au plan de traitement.</span><span class="en">EBIOS Risk Manager is the risk analysis method of ANSSI, the French cybersecurity agency. It starts from business stakes and builds attack scenarios, in five workshops, up to the treatment plan.</span></p>
                <ul>
                    <li><span class="fr"><strong>Ateliers 1 et 2 :</strong> cadrage et socle de sécurité, puis sources de risque et leurs objectifs.</span><span class="en"><strong>Workshops 1 and 2:</strong> scope and security baseline, then risk sources and their objectives.</span></li>
                    <li><span class="fr"><strong>Ateliers 3 et 4 :</strong> scénarios stratégiques (écosystème, tiers), puis scénarios opérationnels (modes d'attaque).</span><span class="en"><strong>Workshops 3 and 4:</strong> strategic scenarios (ecosystem, third parties), then operational scenarios (attack methods).</span></li>
                    <li><span class="fr"><strong>Atelier 5 :</strong> traitement du risque, risques résiduels acceptés et réévaluation périodique.</span><span class="en"><strong>Workshop 5:</strong> risk treatment, accepted residual risks and periodic reassessment.</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> Scénario : un rançongiciel entre par le compte d'un prestataire. Mesures : MFA, accès temporaires, sauvegardes isolées et restauration testée.</span><span class="en"><strong>In a project:</strong> Scenario: ransomware gets in through a contractor account. Measures: MFA, temporary access, isolated backups and tested restores.</span></p>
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
`,
'workplace': `
            <h4><span class="fr">Cours Détaillé : Poste de Travail &amp; M365</span><span class="en">Detailed Course: Workplace &amp; M365</span></h4>

            <div class="chapter" data-card="0">
                <h5><span class="fr">1. Microsoft Intune</span><span class="en">1. Microsoft Intune</span></h5>
                <p><span class="fr">Intune est le service Microsoft qui administre postes et mobiles depuis le cloud. Il remplace l'image préparée à la main par des politiques appliquées en continu.</span><span class="en">Intune is Microsoft's cloud service for managing computers and mobile devices. It replaces hand-built images with continuously applied policies.</span></p>
                <ul>
                    <li><span class="fr"><strong>MDM ou MAM :</strong> le MDM enrôle, configure et peut effacer l'appareil ; le MAM protège seulement les données des applications pro (appareil personnel, BYOD).</span><span class="en"><strong>MDM or MAM:</strong> MDM enrols, configures and can wipe the device; MAM only protects work app data (personal devices, BYOD).</span></li>
                    <li><span class="fr"><strong>Conformité :</strong> chiffrement, version d'OS, code de verrouillage. Un appareil non conforme peut perdre l'accès aux données.</span><span class="en"><strong>Compliance:</strong> encryption, OS version, lock code. A non-compliant device can lose access to data.</span></li>
                    <li><span class="fr"><strong>Anneaux de déploiement :</strong> pilote, puis vagues de plus en plus larges pour les applications et les mises à jour.</span><span class="en"><strong>Deployment rings:</strong> pilot, then increasingly large waves for apps and updates.</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> Le support standard de Windows 10 a pris fin le 14 octobre 2025 : la politique de conformité aide à repérer les postes restant à migrer.</span><span class="en"><strong>In a project:</strong> Standard support for Windows 10 ended on 14 October 2025: the compliance policy helps spot the devices still to migrate.</span></p>
            </div>

            <div class="chapter" data-card="1">
                <h5><span class="fr">2. Windows Autopilot</span><span class="en">2. Windows Autopilot</span></h5>
                <p><span class="fr">Autopilot prépare un poste neuf sans reconstruire d'image : le matériel peut aller directement du fournisseur à l'utilisateur, qui le configure en se connectant.</span><span class="en">Autopilot sets up a new computer without building an image: hardware can go straight from the supplier to the user, who sets it up by signing in.</span></p>
                <ul>
                    <li><span class="fr"><strong>Inscrire :</strong> l'appareil est rattaché à l'organisation avant sa livraison, souvent par le fournisseur.</span><span class="en"><strong>Register:</strong> the device is tied to the organisation before delivery, often by the supplier.</span></li>
                    <li><span class="fr"><strong>Configurer :</strong> à la première connexion, Intune applique politiques et applications.</span><span class="en"><strong>Configure:</strong> at first sign-in, Intune applies policies and apps.</span></li>
                    <li><span class="fr"><strong>Réemployer :</strong> une réinitialisation prépare le poste pour un autre utilisateur.</span><span class="en"><strong>Reuse:</strong> a reset prepares the computer for another user.</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> Tester chaque profil (bureautique, développeur, nomade) sur un pilote, y compris depuis une connexion domestique.</span><span class="en"><strong>In a project:</strong> Test each profile (office, developer, mobile) on a pilot, including from a home connection.</span></p>
            </div>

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

            <div class="chapter" data-card="2">
                <h5><span class="fr">3. Windows Hello for Business</span><span class="en">3. Windows Hello for Business</span></h5>
                <p><span class="fr">Windows Hello for Business remplace le mot de passe par une clé liée à l'appareil, déverrouillée par un visage, une empreinte ou un code PIN.</span><span class="en">Windows Hello for Business replaces the password with a key tied to the device, unlocked by face, fingerprint or PIN.</span></p>
                <ul>
                    <li><span class="fr"><strong>Clé asymétrique :</strong> la clé privée reste protégée sur le poste (puce TPM) ; le serveur ne connaît que la clé publique.</span><span class="en"><strong>Asymmetric key:</strong> the private key stays protected on the device (TPM chip); the server only knows the public key.</span></li>
                    <li><span class="fr"><strong>Anti-hameçonnage :</strong> le PIN et la biométrie ne circulent pas sur le réseau : il n'y a aucun secret à saisir sur un faux site.</span><span class="en"><strong>Phishing-resistant:</strong> PIN and biometrics never travel over the network: there is no secret to type into a fake site.</span></li>
                    <li><span class="fr"><strong>Déployer :</strong> pilote puis vagues, avec un moyen de secours (clé FIDO2, passe d'accès temporaire) et un support préparé.</span><span class="en"><strong>Roll out:</strong> pilot then waves, with a fallback (FIDO2 key, Temporary Access Pass) and a prepared service desk.</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> Avant une vague : vérifier la présence du TPM, traiter à part les postes partagés et expliquer que le PIN ne vaut que sur cet appareil.</span><span class="en"><strong>In a project:</strong> Before a wave: check the TPM is present, handle shared workstations separately and explain that the PIN only works on that device.</span></p>
            </div>

            <div class="chapter" data-card="3">
                <h5><span class="fr">4. Accès Conditionnel</span><span class="en">4. Conditional Access</span></h5>
                <p><span class="fr">L'accès conditionnel de Microsoft Entra ID applique une règle « si ces conditions, alors ces contrôles » à chaque connexion. L'identité devient le périmètre de sécurité.</span><span class="en">Conditional Access in Microsoft Entra ID applies an “if these conditions, then these controls” rule at each sign-in. Identity becomes the security perimeter.</span></p>
                <ul>
                    <li><span class="fr"><strong>Signaux et décision :</strong> utilisateur, application, appareil, lieu et risque ; on autorise, on exige le MFA ou un appareil conforme, ou on bloque.</span><span class="en"><strong>Signals and decision:</strong> user, app, device, location and risk; allow, require MFA or a compliant device, or block.</span></li>
                    <li><span class="fr"><strong>Prudence :</strong> tester en mode « rapport seul » et garder des comptes d'urgence surveillés.</span><span class="en"><strong>Caution:</strong> test in report-only mode and keep monitored emergency accounts.</span></li>
                    <li><span class="fr"><strong>Privilèges et licences :</strong> comptes d'administration séparés et temporaires ; vérifier le niveau de licence avant de concevoir la cible.</span><span class="en"><strong>Privileges and licences:</strong> separate, temporary admin accounts; check the licence level before designing the target.</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> Messagerie depuis un appareil non géré : accès web avec MFA, sans téléchargement des pièces jointes.</span><span class="en"><strong>In a project:</strong> Email from an unmanaged device: web access with MFA, without downloading attachments.</span></p>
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

            <div class="chapter" data-card="4">
                <h5><span class="fr">5. Migration vers Exchange Online</span><span class="en">5. Migrating to Exchange Online</span></h5>
                <p><span class="fr">Migrer vers Exchange Online, c'est déplacer les boîtes aux lettres et les flux de messagerie vers Microsoft 365. La méthode dépend du volume, de la source et du besoin de coexistence.</span><span class="en">Migrating to Exchange Online means moving mailboxes and mail flow to Microsoft 365. The method depends on volume, source and the need for coexistence.</span></p>
                <ul>
                    <li><span class="fr"><strong>Cutover :</strong> tout en une fois, pour les petits périmètres (2 000 boîtes au maximum, bien moins en pratique).</span><span class="en"><strong>Cutover:</strong> everything at once, for small environments (2,000 mailboxes at most, far fewer in practice).</span></li>
                    <li><span class="fr"><strong>Hybride ou IMAP :</strong> l'hybride permet la coexistence et le déplacement par vagues ; l'IMAP sert pour une messagerie non Exchange et ne reprend que les courriels.</span><span class="en"><strong>Hybrid or IMAP:</strong> hybrid allows coexistence and moves in waves; IMAP suits non-Exchange mail and only transfers emails.</span></li>
                    <li><span class="fr"><strong>Préparer :</strong> annuaire, DNS, flux SMTP des applications et des copieurs (authentification à adapter), communication et critères de passage de chaque vague.</span><span class="en"><strong>Prepare:</strong> directory, DNS, SMTP flows from apps and copiers (authentication to adapt), communication and entry criteria for each wave.</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> Après chaque bascule, support renforcé, et un message simple : ce qui change, quand, et qui appeler.</span><span class="en"><strong>In a project:</strong> After each switch, reinforced support and a simple message: what changes, when, and who to call.</span></p>
            </div>
`,
'finops': `
            <h4><span class="fr">Cours Détaillé : FinOps &amp; Achats IT</span><span class="en">Detailed Course: FinOps &amp; IT Procurement</span></h4>

            <div class="chapter" data-card="0">
                <h5><span class="fr">1. CAPEX &amp; OPEX</span><span class="en">1. CAPEX &amp; OPEX</span></h5>
                <p><span class="fr">Le CAPEX est une dépense d'investissement, amortie sur plusieurs années ; l'OPEX est une charge de fonctionnement de l'exercice. La distinction pèse sur le budget et sur la façon de décider.</span><span class="en">CAPEX is investment spending, depreciated over several years; OPEX is an operating expense of the current year. The distinction affects the budget and how decisions are made.</span></p>
                <ul>
                    <li><span class="fr"><strong>CAPEX :</strong> serveurs ou équipements réseau achetés, amortis souvent sur 3 à 5 ans.</span><span class="en"><strong>CAPEX:</strong> purchased servers or network equipment, often depreciated over 3 to 5 years.</span></li>
                    <li><span class="fr"><strong>OPEX :</strong> abonnements et cloud à l'usage, variables d'un mois à l'autre et à suivre de près.</span><span class="en"><strong>OPEX:</strong> subscriptions and pay-as-you-go cloud, varying month to month and to be watched closely.</span></li>
                    <li><span class="fr"><strong>Valider :</strong> le traitement comptable se confirme avec la finance avant de construire le budget.</span><span class="en"><strong>Confirm:</strong> check the accounting treatment with finance before building the budget.</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> Remplacer des serveurs achetés par du cloud déplace la dépense du CAPEX vers l'OPEX : le budget annuel de fonctionnement doit suivre.</span><span class="en"><strong>In a project:</strong> Replacing purchased servers with cloud moves spending from CAPEX to OPEX: the yearly operating budget has to follow.</span></p>
            </div>

            <div class="chapter" data-card="1">
                <h5><span class="fr">2. Coût Total de Possession</span><span class="en">2. Total Cost of Ownership</span></h5>
                <p><span class="fr">Le coût total de possession (TCO) additionne tout ce que coûte une solution sur sa durée de vie. Le moins cher à l'achat n'est pas toujours le moins cher à l'usage.</span><span class="en">Total cost of ownership (TCO) adds up everything a solution costs over its life. The cheapest to buy is not always the cheapest to run.</span></p>
                <ul>
                    <li><span class="fr"><strong>Acquisition et exploitation :</strong> matériel, licences, intégration, puis support, maintenance, énergie et temps des équipes.</span><span class="en"><strong>Acquisition and operation:</strong> hardware, licences, integration, then support, maintenance, energy and staff time.</span></li>
                    <li><span class="fr"><strong>Transition :</strong> migration, formation et période de double fonctionnement (double run).</span><span class="en"><strong>Transition:</strong> migration, training and a parallel running period.</span></li>
                    <li><span class="fr"><strong>Sortie :</strong> réversibilité et décommissionnement, à chiffrer dès le départ.</span><span class="en"><strong>Exit:</strong> reversibility and decommissioning, costed from the start.</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> Comparer deux offres sur cinq ans avec les mêmes hypothèses de volume, et montrer ce qui change si le volume double.</span><span class="en"><strong>In a project:</strong> Compare two offers over five years with the same volume assumptions, and show what changes if volume doubles.</span></p>
            </div>

            <div class="chapter" data-card="2">
                <h5><span class="fr">3. Appels d'Offres</span><span class="en">3. Tendering</span></h5>
                <p><span class="fr">Une consultation structure l'achat à partir d'un besoin écrit. On choisit sa forme selon la maturité du besoin, avec les achats et le juridique.</span><span class="en">A tender structures a purchase from a written requirement. Its form depends on how mature the need is, and it is run with procurement and legal.</span></p>
                <ul>
                    <li><span class="fr"><strong>RFI :</strong> explorer le marché et les solutions possibles.</span><span class="en"><strong>RFI:</strong> explore the market and possible solutions.</span></li>
                    <li><span class="fr"><strong>RFP et RFQ :</strong> la RFP demande une solution à un besoin décrit ; la RFQ demande un prix sur un besoin figé.</span><span class="en"><strong>RFP and RFQ:</strong> an RFP asks for a solution to a described need; an RFQ asks for a price on a fixed need.</span></li>
                    <li><span class="fr"><strong>Noter équitablement :</strong> grille et pondération fixées avant la réception des offres.</span><span class="en"><strong>Score fairly:</strong> criteria and weighting set before offers are received.</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> Pour une solution de supervision : RFI auprès du marché, puis RFP à une liste courte avec une démonstration sur vos propres cas.</span><span class="en"><strong>In a project:</strong> For a monitoring tool: an RFI to the market, then an RFP to a shortlist with a demo on your own cases.</span></p>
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

            <div class="chapter" data-card="3">
                <h5><span class="fr">4. Contrats &amp; SLA</span><span class="en">4. Contracts &amp; SLAs</span></h5>
                <p><span class="fr">Un contrat fixe ce qui est attendu et ce qui se passe quand cela va mal. Le SLA en est la partie mesurable.</span><span class="en">A contract sets what is expected and what happens when things go wrong. The SLA is its measurable part.</span></p>
                <ul>
                    <li><span class="fr"><strong>Niveaux de service :</strong> des indicateurs, leur mode de mesure et des pénalités.</span><span class="en"><strong>Service levels:</strong> indicators, how they are measured and penalties.</span></li>
                    <li><span class="fr"><strong>Sécurité et données :</strong> notification d'incident, droit d'audit, localisation, propriété et restitution des données.</span><span class="en"><strong>Security and data:</strong> incident notification, audit rights, data location, ownership and return.</span></li>
                    <li><span class="fr"><strong>Réversibilité :</strong> délais, formats et assistance. Le Data Act européen facilite le changement de fournisseur cloud, sans frais de changement à partir du 12 janvier 2027.</span><span class="en"><strong>Reversibility:</strong> timelines, formats and assistance. The EU Data Act makes switching cloud providers easier, with no switching charges from 12 January 2027.</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> « Disponibilité de 99,9 % » ne veut rien dire sans préciser la période, le point de mesure et les maintenances exclues.</span><span class="en"><strong>In a project:</strong> “99.9% availability” means nothing without the period, the measurement point and the excluded maintenance.</span></p>
            </div>

            <div class="chapter" data-card="4">
                <h5><span class="fr">5. Optimiser la Facture Cloud</span><span class="en">5. Cutting the Cloud Bill</span></h5>
                <p><span class="fr">Une facture cloud se réduit d'abord en agissant sur l'usage, ensuite sur le tarif. Cela suppose de savoir qui consomme quoi.</span><span class="en">A cloud bill is reduced first by acting on usage, then on price. That requires knowing who consumes what.</span></p>
                <ul>
                    <li><span class="fr"><strong>Rendre visible :</strong> des étiquettes (tags) par application, environnement et responsable, puis showback ou chargeback, budgets et alertes de dérive.</span><span class="en"><strong>Make it visible:</strong> tags by application, environment and owner, then showback or chargeback, budgets and drift alerts.</span></li>
                    <li><span class="fr"><strong>Agir sur l'usage :</strong> supprimer les ressources orphelines, arrêter le hors production la nuit et le week-end, dimensionner selon l'usage réel.</span><span class="en"><strong>Act on usage:</strong> delete orphaned resources, stop non-production at night and weekends, size to actual use.</span></li>
                    <li><span class="fr"><strong>Puis sur le tarif :</strong> réservations ou engagements sur les charges stables, et suivi du budget, de l'engagé, du réalisé et du reste à faire.</span><span class="en"><strong>Then on price:</strong> reservations or commitments for stable loads, and tracking of budget, committed, spent and remaining cost.</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> Arrêter un environnement de recette en dehors de 12 heures par jour ouvré réduit ses heures de calcul d'environ 64 %.</span><span class="en"><strong>In a project:</strong> Running a test environment only 12 hours per working day cuts its compute hours by about 64%.</span></p>
            </div>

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
`,
'sre': `
            <h4><span class="fr">Cours Détaillé : SRE &amp; Observabilité</span><span class="en">Detailed Course: SRE &amp; Observability</span></h4>

            <div class="chapter" data-card="0">
                <h5><span class="fr">1. SLI, SLO &amp; SLA</span><span class="en">1. SLI, SLO &amp; SLA</span></h5>
                <p><span class="fr">La SRE applique les méthodes de l'ingénierie logicielle à l'exploitation. Elle définit la fiabilité attendue avec trois notions à ne pas confondre.</span><span class="en">SRE applies software engineering methods to operations. It defines expected reliability with three notions that should not be confused.</span></p>
                <ul>
                    <li><span class="fr"><strong>SLI :</strong> la mesure, par exemple le taux de requêtes réussies.</span><span class="en"><strong>SLI:</strong> the measurement, for example the share of successful requests.</span></li>
                    <li><span class="fr"><strong>SLO et SLA :</strong> le SLO est l'objectif interne ; le SLA l'engagement contractuel, avec des conséquences.</span><span class="en"><strong>SLO and SLA:</strong> the SLO is the internal target; the SLA is the contractual commitment, with consequences.</span></li>
                    <li><span class="fr"><strong>Choisir peu :</strong> peu d'indicateurs, proches de ce que vit l'utilisateur, et un SLO plus strict que le SLA pour garder une marge.</span><span class="en"><strong>Choose few:</strong> few indicators, close to the user experience, and an SLO stricter than the SLA to keep a margin.</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> Messagerie : SLI = part des messages remis en moins de 5 minutes ; SLO = 99,5 % sur 30 jours ; SLA signé = 99 %.</span><span class="en"><strong>In a project:</strong> Email: SLI = share of messages delivered within 5 minutes; SLO = 99.5% over 30 days; signed SLA = 99%.</span></p>
            </div>

            <div class="chapter" data-card="1">
                <h5><span class="fr">2. Budget d'Erreur</span><span class="en">2. Error Budget</span></h5>
                <p><span class="fr">Viser 100 % coûte très cher et n'est pas réaliste. Le budget d'erreur est la part d'échec tolérée : 100 % moins le SLO. Il arbitre entre livraison de changements et stabilité.</span><span class="en">Aiming for 100% is very expensive and unrealistic. The error budget is the tolerated share of failure: 100% minus the SLO. It arbitrates between shipping changes and stability.</span></p>
                <ul>
                    <li><span class="fr"><strong>Ordres de grandeur sur 30 jours :</strong> 99,9 % laisse environ 43 minutes ; 99,99 %, environ 4 minutes.</span><span class="en"><strong>Orders of magnitude over 30 days:</strong> 99.9% allows about 43 minutes; 99.99%, about 4 minutes.</span></li>
                    <li><span class="fr"><strong>Budget disponible ou épuisé :</strong> on livre ; sinon la priorité passe à la fiabilité.</span><span class="en"><strong>Budget left or spent:</strong> ship changes; otherwise reliability takes priority.</span></li>
                    <li><span class="fr"><strong>Décider à l'avance :</strong> la règle appliquée en cas d'épuisement est acceptée par le métier avant l'incident.</span><span class="en"><strong>Decide in advance:</strong> the rule applied when it runs out is agreed with the business before any incident.</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> Une bascule ratée consomme 30 des 43 minutes du mois : les changements risqués attendent la période suivante.</span><span class="en"><strong>In a project:</strong> A failed cutover uses 30 of the month's 43 minutes: risky changes wait for the next period.</span></p>
            </div>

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

            <div class="chapter" data-card="2">
                <h5><span class="fr">3. Les Trois Piliers</span><span class="en">3. The Three Pillars</span></h5>
                <p><span class="fr">La supervision signale un symptôme connu ; l'observabilité aide à comprendre l'imprévu à partir de trois types de données, collectés par exemple avec le standard OpenTelemetry.</span><span class="en">Monitoring flags a known symptom; observability helps understand the unexpected from three kinds of data, collected for instance with the OpenTelemetry standard.</span></p>
                <ul>
                    <li><span class="fr"><strong>Métriques :</strong> des chiffres dans le temps, pour voir les tendances et alerter.</span><span class="en"><strong>Metrics:</strong> numbers over time, to see trends and raise alerts.</span></li>
                    <li><span class="fr"><strong>Journaux et traces :</strong> les journaux détaillent des événements horodatés ; les traces suivent le parcours d'une requête entre services.</span><span class="en"><strong>Logs and traces:</strong> logs detail time-stamped events; traces follow a request across services.</span></li>
                    <li><span class="fr"><strong>Alerter utile :</strong> une alerte signale un impact ou sa proximité et renvoie à un runbook ; le reste va dans les tableaux de bord.</span><span class="en"><strong>Useful alerts:</strong> an alert signals impact or its approach and points to a runbook; the rest goes to dashboards.</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> Une métrique montre que le portail ralentit, la trace désigne l'appel à l'annuaire, le journal explique l'erreur.</span><span class="en"><strong>In a project:</strong> A metric shows the portal slowing down, the trace points to the directory call, the log explains the error.</span></p>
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

            <div class="chapter" data-card="3">
                <h5><span class="fr">4. Les 4 Signaux d'Or</span><span class="en">4. The 4 Golden Signals</span></h5>
                <p><span class="fr">Les quatre signaux d'or viennent des pratiques SRE de Google. Ce sont les premières mesures à mettre en place sur un service utilisé par des personnes ou des applications.</span><span class="en">The four golden signals come from Google's SRE practices. They are the first measurements to set up on a service used by people or applications.</span></p>
                <ul>
                    <li><span class="fr"><strong>Latence et trafic :</strong> le temps de réponse (en séparant réussites et échecs) et le volume de demandes.</span><span class="en"><strong>Latency and traffic:</strong> response time (separating successes from failures) and request volume.</span></li>
                    <li><span class="fr"><strong>Erreurs :</strong> la part des requêtes en échec, y compris les réponses fausses.</span><span class="en"><strong>Errors:</strong> the share of failed requests, including wrong responses.</span></li>
                    <li><span class="fr"><strong>Saturation :</strong> la proximité des limites de capacité (processeur, mémoire, disque, licences, connexions).</span><span class="en"><strong>Saturation:</strong> how close the service is to its capacity limits (CPU, memory, disk, licences, connections).</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> Pour un VPN : temps d'établissement, nombre de connexions, taux d'échec d'authentification et part des licences utilisées.</span><span class="en"><strong>In a project:</strong> For a VPN: connection time, number of sessions, authentication failure rate and share of licences in use.</span></p>
            </div>

            <div class="chapter" data-card="4">
                <h5><span class="fr">5. Toil &amp; Post-mortem</span><span class="en">5. Toil &amp; Post-mortems</span></h5>
                <p><span class="fr">Le toil est le travail manuel, répétitif, automatisable et sans valeur durable, qui grossit avec le service. Le réduire libère du temps pour améliorer le système ; le post-mortem évite de revivre les mêmes incidents.</span><span class="en">Toil is manual, repetitive, automatable work with no lasting value that grows with the service. Reducing it frees time to improve the system; post-mortems avoid reliving the same incidents.</span></p>
                <ul>
                    <li><span class="fr"><strong>Mesurer et automatiser :</strong> Google vise moins de 50 % du temps des SRE ; on automatise d'abord les tâches fréquentes.</span><span class="en"><strong>Measure and automate:</strong> Google targets under 50% of SRE time; automate frequent tasks first.</span></li>
                    <li><span class="fr"><strong>Post-mortem sans reproche :</strong> centré sur le système ; chaque action a un responsable et une date.</span><span class="en"><strong>Blameless post-mortem:</strong> focused on the system; each action has an owner and a date.</span></li>
                    <li><span class="fr"><strong>Lien avec ITIL :</strong> ITIL structure incidents, problèmes et changements ; la SRE les outille par la mesure et l'automatisation (changements petits, fréquents, réversibles).</span><span class="en"><strong>Link with ITIL:</strong> ITIL structures incidents, problems and changes; SRE equips them with measurement and automation (small, frequent, reversible changes).</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> Un redémarrage manuel chaque lundi : on l'automatise à court terme, et on ouvre un problème pour en supprimer la cause.</span><span class="en"><strong>In a project:</strong> A manual restart every Monday: automate it short term and open a problem record to remove the cause.</span></p>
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
                <h5><span class="fr">Les fondamentaux</span><span class="en">The fundamentals</span></h5>
                <p><span class="fr">Scrum n'est pas une méthode mais un "framework" léger. Il repose sur l'<strong>empirisme</strong> (la connaissance vient de l'expérience et des décisions basées sur des faits observés) et sur le Lean thinking (réduire le gaspillage).</span><span class="en">Scrum is not a method but a lightweight "framework". It is founded on <strong>empiricism</strong> (knowledge comes from experience and from decisions based on observed facts) and on Lean thinking (reducing waste).</span></p>
                <p><span class="fr"><strong>Les 3 piliers empiriques :</strong></span><span class="en"><strong>The 3 empirical pillars:</strong></span></p>
                <ul>
                    <li><span class="fr"><strong>Transparence :</strong> Le travail émergent et le processus doivent être visibles (ex: Backlog accessible à tous).</span><span class="en"><strong>Transparency:</strong> Emergent work and the process must be visible (e.g. a Backlog accessible to everyone).</span></li>
                    <li><span class="fr"><strong>Inspection :</strong> Les utilisateurs Scrum doivent fréquemment inspecter les artefacts pour détecter les variances indésirables.</span><span class="en"><strong>Inspection:</strong> Scrum users must frequently inspect the artifacts to detect undesirable variances.</span></li>
                    <li><span class="fr"><strong>Adaptation :</strong> Si un aspect dévie, le processus ou les éléments produits doivent être ajustés au plus vite.</span><span class="en"><strong>Adaptation:</strong> If any aspect deviates, the process or the material being produced must be adjusted as soon as possible.</span></li>
                </ul>
                <p><span class="fr"><strong>Les 5 valeurs Scrum :</strong> Pour que Scrum fonctionne, l'équipe doit incarner l'Engagement, le Focus, l'Ouverture, le Respect et le Courage.</span><span class="en"><strong>The 5 Scrum values:</strong> For Scrum to work, the team must embody Commitment, Focus, Openness, Respect and Courage.</span></p>
            </div>

            <div class="chapter" data-card="0">
                <h5><span class="fr">1. Scrum : Les Rôles</span><span class="en">1. Scrum: The Roles</span></h5>
                <p><span class="fr">L'équipe Scrum (généralement 10 personnes ou moins) ne possède pas de hiérarchie interne. Elle inclut :</span><span class="en">The Scrum Team (typically 10 or fewer people) has no internal hierarchy. It includes:</span></p>
                <ul>
                    <li><span class="fr"><strong>Le Product Owner (PO) :</strong> Unique responsable de maximiser la valeur du produit. Il gère le Product Backlog, définit les priorités et s'assure que l'équipe comprend les items. Il est la voix du client.</span><span class="en"><strong>The Product Owner (PO):</strong> Solely accountable for maximizing the value of the product. Manages the Product Backlog, sets priorities and ensures the team understands the items. The voice of the customer.</span></li>
                    <li><span class="fr"><strong>Le Scrum Master (SM) :</strong> Garant de la compréhension de Scrum. C'est un véritable "leader-serviteur" qui aide l'équipe à s'améliorer et élimine les obstacles (impediments) externes.</span><span class="en"><strong>The Scrum Master (SM):</strong> Accountable for Scrum being understood. A true "servant-leader" who helps the team improve and removes external impediments.</span></li>
                    <li><span class="fr"><strong>Les Développeurs :</strong> Professionnels qui réalisent le travail pour créer un incrément utilisable à chaque Sprint. Ils sont pluridisciplinaires et s'auto-organisent pour accomplir le Sprint Goal.</span><span class="en"><strong>The Developers:</strong> Professionals who do the work to create a usable Increment every Sprint. They are cross-functional and self-managing to achieve the Sprint Goal.</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> Sur un projet de migration, le PO priorise les lots avec le métier, le SM fait lever un blocage sur les accès, et les développeurs (ici les ingénieurs système) choisissent comment réaliser chaque lot.</span><span class="en"><strong>In a project:</strong> In a migration project, the PO prioritises work packages with the business, the SM gets an access blocker removed, and the developers (here system engineers) decide how to deliver each package.</span></p>
            </div>

            <div class="chapter" data-card="1">
                <h5><span class="fr">2. Scrum : Cérémonies</span><span class="en">2. Scrum: Events</span></h5>
                <p><span class="fr"><strong>Les Cérémonies au sein du Sprint :</strong> Le Sprint Planning (Que faire et Comment?), le Daily Scrum (Inspection quotidienne de 15 min), la Sprint Review (Démonstration aux parties prenantes) et la Sprint Retrospective (Amélioration des processus de l'équipe).</span><span class="en"><strong>The events within the Sprint:</strong> Sprint Planning (What to do and How?), the Daily Scrum (15-min daily inspection), the Sprint Review (demonstration to stakeholders) and the Sprint Retrospective (improving the team's processes).</span></p>
                <p><span class="fr">Le Sprint est le conteneur des autres événements : il dure un mois au maximum et un nouveau Sprint commence dès la fin du précédent.</span><span class="en">The Sprint is the container for the other events: it lasts one month at most and a new Sprint starts as soon as the previous one ends.</span></p>
                <ul>
                    <li><span class="fr"><strong>Sprint Planning :</strong> fixer le Sprint Goal et choisir les éléments à réaliser.</span><span class="en"><strong>Sprint Planning:</strong> set the Sprint Goal and select the items to deliver.</span></li>
                    <li><span class="fr"><strong>Daily Scrum :</strong> 15 minutes pour inspecter l'avancement vers l'objectif et ajuster le plan du jour.</span><span class="en"><strong>Daily Scrum:</strong> 15 minutes to inspect progress towards the goal and adjust the day's plan.</span></li>
                    <li><span class="fr"><strong>Review puis Rétrospective :</strong> la première porte sur le produit avec les parties prenantes, la seconde sur la façon de travailler de l'équipe.</span><span class="en"><strong>Review then Retrospective:</strong> the first looks at the product with stakeholders, the second at how the team works.</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> Sprint de deux semaines : la Review montre les 20 postes pilotes enrôlés, la Rétrospective décide de préparer les comptes de test plus tôt.</span><span class="en"><strong>In a project:</strong> Two-week sprint: the Review shows the 20 enrolled pilot devices, the Retrospective decides to prepare test accounts earlier.</span></p>
            </div>

            <div class="chapter" data-card="2">
                <h5><span class="fr">3. Scrum : Artefacts</span><span class="en">3. Scrum: Artifacts</span></h5>
                <p><span class="fr"><strong>Les 3 Artefacts et leurs engagements :</strong></span><span class="en"><strong>The 3 Artifacts and their commitments:</strong></span></p>
                <ul>
                    <li><span class="fr"><strong>Product Backlog :</strong> Engagé par le <em>Product Goal</em> (objectif à long terme).</span><span class="en"><strong>Product Backlog:</strong> Commitment: the <em>Product Goal</em> (long-term objective).</span></li>
                    <li><span class="fr"><strong>Sprint Backlog :</strong> Engagé par le <em>Sprint Goal</em> (pourquoi le sprint est précieux).</span><span class="en"><strong>Sprint Backlog:</strong> Commitment: the <em>Sprint Goal</em> (why the Sprint is valuable).</span></li>
                    <li><span class="fr"><strong>Incrément :</strong> Engagé par la <em>Definition of Done (DoD)</em> (critères qualité requis pour que l'incrément soit utilisable).</span><span class="en"><strong>Increment:</strong> Commitment: the <em>Definition of Done (DoD)</em> (quality criteria required for the Increment to be usable).</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> La Definition of Done d'un serveur livré peut exiger : supervision active, sauvegarde testée et documentation à jour.</span><span class="en"><strong>In a project:</strong> The Definition of Done for a delivered server can require active monitoring, a tested backup and up-to-date documentation.</span></p>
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

            <div class="chapter" data-card="0">
                <h5><span class="fr">1. Kanban &amp; Lean IT</span><span class="en">1. Kanban &amp; Lean IT</span></h5>
                <p><span class="fr">Contrairement à Scrum qui découpe le temps en Sprints fixes, <strong>Kanban</strong> régule un flux continu de demandes. Il est particulièrement adapté au RUN, au support N3 et au traitement des demandes de changements (RFC).</span><span class="en">Unlike Scrum, which slices time into fixed Sprints, <strong>Kanban</strong> regulates a continuous flow of demand. It is particularly suited to RUN operations, L3 support and the handling of Requests for Change (RFCs).</span></p>
                <ul>
                    <li><span class="fr"><strong>Limitation explicite du WIP (Work In Progress) :</strong> Plafonner le nombre de tâches simultanées évite le multitâche coûteux et révèle immédiatement les goulots d'étranglement.</span><span class="en"><strong>Explicit WIP (Work In Progress) limits:</strong> Capping the number of simultaneous tasks avoids costly multitasking and immediately reveals bottlenecks.</span></li>
                    <li><span class="fr"><strong>Loi de Little :</strong> Le temps de cycle moyen est directement proportionnel au stock d'en-cours (<em>Cycle Time = WIP / Throughput</em>).</span><span class="en"><strong>Little's Law:</strong> Average cycle time is directly proportional to the amount of work in progress (<em>Cycle Time = WIP / Throughput</em>).</span></li>
                    <li><span class="fr"><strong>Flux et gaspillages :</strong> on suit le Lead Time, le Cycle Time et le débit, et on élimine les attentes, reprises et autres gaspillages (Lean IT).</span><span class="en"><strong>Flow and waste:</strong> track Lead Time, Cycle Time and throughput, and remove waiting, rework and other waste (Lean IT).</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> Avec 20 tickets en cours et 5 terminés par jour, le temps de cycle moyen est de 4 jours ; limiter l'en-cours à 10 le ramène à 2 jours, à débit égal.</span><span class="en"><strong>In a project:</strong> With 20 tickets in progress and 5 closed per day, average cycle time is 4 days; limiting work in progress to 10 brings it down to 2 days at the same throughput.</span></p>
            </div>

            <div class="chapter" data-card="1">
                <h5><span class="fr">2. SAFe (Agilité à l'Échelle)</span><span class="en">2. SAFe (Scaled Agile)</span></h5>
                <p><span class="fr">Lorsque plusieurs équipes techniques (Réseau, Sécurité, Cloud, Applicatifs) travaillent sur un même programme, <strong>SAFe</strong> synchronise leur cadence autour d'un <strong>Agile Release Train (ART)</strong> de 50 à 125 personnes animé par le <em>Release Train Engineer (RTE)</em>.</span><span class="en">When several technical teams (Network, Security, Cloud, Applications) work on the same program, <strong>SAFe</strong> synchronizes their cadence around an <strong>Agile Release Train (ART)</strong> of 50 to 125 people facilitated by the <em>Release Train Engineer (RTE)</em>.</span></p>
                <p><span class="fr">Tous les 8 à 12 semaines, le <strong>PI Planning</strong> réunit l'ensemble des acteurs pour aligner les objectifs du Program Increment et cartographier les dépendances critiques sur le <em>Program Board</em>.</span><span class="en">Every 8 to 12 weeks, <strong>PI Planning</strong> brings everyone together to align the Program Increment objectives and map critical dependencies on the <em>Program Board</em>.</span></p>
                <p><span class="fr"><strong>En projet :</strong> Un programme Zero Trust réunit les équipes réseau, poste et identité : le PI Planning révèle que le MFA doit être en place avant la segmentation.</span><span class="en"><strong>In a project:</strong> A Zero Trust programme brings together network, workplace and identity teams: PI Planning reveals that MFA must be in place before segmentation.</span></p>
            </div>

            <div class="chapter" data-card="2">
                <h5><span class="fr">3. eXtreme Programming (XP)</span><span class="en">3. eXtreme Programming (XP)</span></h5>
                <p><span class="fr">XP apporte les pratiques d'ingénierie indispensables pour maintenir la vélocité sans accumuler de dette technique : <strong>TDD</strong> (écrire le test avant le code), <strong>Pair Programming</strong>, <strong>Intégration Continue (CI)</strong> et simplicité de conception (<strong>YAGNI</strong>). En infrastructure, ces pratiques s'appliquent directement aux scripts PowerShell, Terraform et Ansible.</span><span class="en">XP brings the engineering practices needed to sustain velocity without piling up technical debt: <strong>TDD</strong> (write the test before the code), <strong>Pair Programming</strong>, <strong>Continuous Integration (CI)</strong> and simple design (<strong>YAGNI</strong>). In infrastructure, these practices apply directly to PowerShell, Terraform and Ansible scripts.</span></p>
                <p><span class="fr"><strong>En projet :</strong> Un script Terraform relu à deux et testé automatiquement avant d'être appliqué évite une erreur en production.</span><span class="en"><strong>In a project:</strong> A Terraform script reviewed in pairs and tested automatically before being applied avoids a production mistake.</span></p>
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

            <div class="chapter" data-card="0">
                <h5><span class="fr">1. Cycle en V : Principe</span><span class="en">1. V-Model: Principle</span></h5>
                <p><span class="fr">Le Cycle en V (V-Model) est né dans les années 80 en réponse aux lacunes du modèle en Cascade (Waterfall). Le problème de la Cascade était que les tests n'étaient préparés et exécutés qu'à la toute fin, provoquant des retards massifs en cas de bug de conception.</span><span class="en">The V-Model emerged in the 1980s in response to the shortcomings of the Waterfall model. The problem with Waterfall was that tests were only prepared and run at the very end, causing massive delays when a design flaw surfaced.</span></p>
                <p><span class="fr">Le principe fondamental du Cycle en V est la <strong>symétrie de validation</strong> : pour chaque étape de conception (branche descendante gauche), il existe une étape de validation correspondante (branche ascendante droite). Les scénarios de tests sont écrits <em>pendant</em> la phase de conception associée.</span><span class="en">The fundamental principle of the V-Model is <strong>validation symmetry</strong>: for every design step (left, descending side), there is a corresponding validation step (right, ascending side). Test scenarios are written <em>during</em> the associated design phase.</span></p>
                <p><span class="fr"><strong>En projet :</strong> Dès la rédaction de l'exigence « restauration en moins de 4 heures », on écrit le test de recette qui la vérifiera.</span><span class="en"><strong>In a project:</strong> As soon as the requirement “restore within 4 hours” is written, write the acceptance test that will check it.</span></p>
            </div>

            <div class="chapter" data-card="1">
                <h5><span class="fr">2. Cycle en V : Descente</span><span class="en">2. V-Model: Way Down</span></h5>
                <p><span class="fr">Le projet se décompose du besoin le plus abstrait vers le code le plus concret :</span><span class="en">The project breaks down from the most abstract need to the most concrete code:</span></p>
                <ul>
                    <li><span class="fr"><strong>Expression des besoins :</strong> Dialogue avec le métier. Traduit ce que l'utilisateur veut accomplir (Cahier des charges).</span><span class="en"><strong>Requirements gathering:</strong> Dialogue with the business. Captures what the user wants to accomplish (requirements document).</span></li>
                    <li><span class="fr"><strong>Spécifications fonctionnelles :</strong> Traduit le besoin en fonctionnalités système (Comment le logiciel répond au besoin).</span><span class="en"><strong>Functional specifications:</strong> Translates the need into system features (how the software meets the need).</span></li>
                    <li><span class="fr"><strong>Conception Architecturale :</strong> Définition des grands modules matériels/logiciels et de leurs interfaces.</span><span class="en"><strong>Architectural Design:</strong> Definition of the major hardware/software modules and their interfaces.</span></li>
                    <li><span class="fr"><strong>Conception Détaillée :</strong> Explication du fonctionnement interne de chaque sous-module ou algorithme. C'est l'étape juste avant de coder.</span><span class="en"><strong>Detailed Design:</strong> Description of the inner workings of each sub-module or algorithm. This is the step just before coding.</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> Besoin : travailler à distance. Spécification : accès VPN avec MFA. Architecture : concentrateurs et annuaire. Détail : règles et paramètres.</span><span class="en"><strong>In a project:</strong> Need: work remotely. Specification: VPN access with MFA. Architecture: gateways and directory. Detail: rules and settings.</span></p>
            </div>

            <div class="chapter" data-card="2">
                <h5><span class="fr">3. Cycle en V : Montée</span><span class="en">3. V-Model: Way Up</span></h5>
                <p><span class="fr">Une fois le code (Implémentation) terminé au fond du "V", on remonte la pente pour vérifier chaque niveau :</span><span class="en">Once the code (Implementation) is finished at the bottom of the "V", you climb back up to verify each level:</span></p>
                <ul>
                    <li><span class="fr"><strong>Tests Unitaires :</strong> (Liés à la conception détaillée) Le développeur teste ses propres lignes de code isolément.</span><span class="en"><strong>Unit Tests:</strong> (Linked to detailed design) The developer tests their own lines of code in isolation.</span></li>
                    <li><span class="fr"><strong>Tests d'Intégration :</strong> (Liés à l'architecture) On connecte les modules entre eux pour voir si les interfaces (API, flux) fonctionnent.</span><span class="en"><strong>Integration Tests:</strong> (Linked to architecture) Modules are connected together to check that the interfaces (APIs, data flows) work.</span></li>
                    <li><span class="fr"><strong>Tests de Validation :</strong> (Liés aux spécifications) L'équipe QA vérifie que le logiciel fait bien ce qui était demandé techniquement.</span><span class="en"><strong>Validation Tests:</strong> (Linked to specifications) The QA team checks that the software does what was technically requested.</span></li>
                    <li><span class="fr"><strong>Recette (UAT) :</strong> (Liée à l'expression des besoins) Le client final manipule le produit pour confirmer qu'il répond à son problème initial.</span><span class="en"><strong>Acceptance (UAT):</strong> (Linked to requirements) The end customer uses the product to confirm it solves their original problem.</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> Pour ce VPN : test d'une règle seule, puis du lien avec l'annuaire, puis de la montée en charge, puis recette par des utilisateurs métier.</span><span class="en"><strong>In a project:</strong> For that VPN: test a single rule, then the link with the directory, then load, then acceptance by business users.</span></p>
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
                <h5><span class="fr">Les fondamentaux</span><span class="en">The fundamentals</span></h5>
                <p><span class="fr">Le Project Management Institute (PMI) édite le PMBOK (Project Management Body of Knowledge), qui est un recueil de bonnes pratiques universelles. Le PMBOK n'est pas une méthode à suivre aveuglément : c'est une boîte à outils dans laquelle le Chef de Projet pioche ce dont il a besoin (concept de <em>Tailoring</em> ou adaptation).</span><span class="en">The Project Management Institute (PMI) publishes the PMBOK (Project Management Body of Knowledge), a collection of widely recognized good practices. The PMBOK is not a method to follow blindly: it is a toolbox from which the Project Manager picks what they need (the concept of <em>Tailoring</em>).</span></p>
                <p><span class="fr">À noter : Depuis la 7ème édition, le PMBOK est passé d'une approche strictement basée sur des processus vers une approche basée sur 12 principes directeurs et des domaines de performance (orientée livraison de valeur et intégration de l'Agilité).</span><span class="en">Note: Since the 7th edition, the PMBOK has moved from a strictly process-based approach to one based on 12 principles and performance domains (focused on value delivery and the integration of Agile).</span></p>
            </div>

            <div class="chapter" data-card="0">
                <h5><span class="fr">1. PMI : Les Processus</span><span class="en">1. PMI: The Processes</span></h5>
                <p><span class="fr">Historiquement, le chef de projet (le PMP) navigue dans une matrice complexe comprenant <strong>49 processus</strong> répartis entre :</span><span class="en">Historically, the project manager (the PMP) navigates a complex matrix of <strong>49 processes</strong> spread across:</span></p>
                <ul>
                    <li><span class="fr"><strong>5 Groupes de Processus :</strong> Démarrage (Initiating), Planification (Planning), Exécution (Executing), Contrôle &amp; Maîtrise (Monitoring &amp; Controlling), Clôture (Closing).</span><span class="en"><strong>5 Process Groups:</strong> Initiating, Planning, Executing, Monitoring &amp; Controlling, Closing.</span></li>
                    <li><span class="fr"><strong>Jalons clés :</strong> la charte autorise le projet au démarrage ; le plan de management sert de référence au contrôle ; la clôture formalise l'acceptation.</span><span class="en"><strong>Key milestones:</strong> the charter authorises the project at initiation; the management plan is the baseline for control; closing formalises acceptance.</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> Aucune commande de matériel avant la charte signée ; en clôture, on obtient le PV de recette et on transfère l'exploitation.</span><span class="en"><strong>In a project:</strong> No hardware order before the signed charter; at closing, obtain the acceptance record and hand over to operations.</span></p>
            </div>

            <div class="chapter" data-card="1">
                <h5><span class="fr">2. PMI : Connaissances</span><span class="en">2. PMI: Knowledge Areas</span></h5>
                <p><span class="fr">Les domaines de connaissances regroupent les savoir-faire que le chef de projet mobilise d'un bout à l'autre du projet.</span><span class="en">Knowledge areas group the skills the project manager uses from start to finish.</span></p>
                <ul>
                    <li><span class="fr"><strong>10 Domaines de Connaissances :</strong> Intégration, Périmètre (Scope), Échéancier (Schedule), Coûts, Qualité, Ressources, Communications, Risques, Approvisionnements (Procurement), Parties Prenantes (Stakeholders).</span><span class="en"><strong>10 Knowledge Areas:</strong> Integration, Scope, Schedule, Cost, Quality, Resources, Communications, Risk, Procurement, Stakeholders.</span></li>
                    <li><span class="fr">Par exemple, le processus "Estimer les coûts" fait partie du groupe <em>Planification</em> et du domaine <em>Coûts</em>.</span><span class="en">For example, the "Estimate Costs" process belongs to the <em>Planning</em> group and the <em>Cost</em> area.</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> Pour un achat de licences, le domaine Approvisionnements dicte le calendrier de consultation, que le domaine Échéancier doit intégrer.</span><span class="en"><strong>In a project:</strong> For a licence purchase, Procurement drives the tender timeline, which Schedule has to take into account.</span></p>
            </div>

            <div class="chapter" data-card="2">
                <h5><span class="fr">3. PMI : Triple Contrainte</span><span class="en">3. PMI: Triple Constraint</span></h5>
                <p><span class="fr">C'est le concept central de la gestion de projet prédictive. Le succès d'un projet repose sur l'équilibre entre trois piliers :</span><span class="en">This is the central concept of predictive project management. A project's success rests on balancing three pillars:</span></p>
                <p><span class="fr">Le rôle du Chef de Projet est de maintenir cet équilibre. <em>Exemple :</em> Si le client demande d'ajouter une fonctionnalité (hausse du périmètre), le chef de projet doit obligatoirement demander une hausse du budget ou un allongement du délai. On ne peut pas modifier un côté du triangle sans impacter les autres.</span><span class="en">The Project Manager's role is to maintain this balance. <em>Example:</em> If the customer asks to add a feature (scope increase), the project manager must ask for a bigger budget or a longer timeline. You cannot change one side of the triangle without affecting the others.</span></p>
                <ul>
                    <li><span class="fr"><strong>Périmètre (Scope) :</strong> Ce qui doit être fait (et la Qualité associée).</span><span class="en"><strong>Scope:</strong> What needs to be done (and the associated Quality).</span></li>
                    <li><span class="fr"><strong>Coût :</strong> Le budget financier et les ressources allouées.</span><span class="en"><strong>Cost:</strong> The financial budget and allocated resources.</span></li>
                    <li><span class="fr"><strong>Délai :</strong> Le planning et les dates de livraison.</span><span class="en"><strong>Time:</strong> The schedule and delivery dates.</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> « Ajouter le site de Lyon à la migration : soit deux semaines de plus, soit un renfort chiffré. Quelle option retenez-vous ? »</span><span class="en"><strong>In a project:</strong> “Adding the Lyon site to the migration means either two more weeks or costed extra staff. Which option do you choose?”</span></p>
            </div>

            <div class="chapter" data-card="3">
                <h5><span class="fr">4. Risques &amp; Matrice RACI</span><span class="en">4. Risks &amp; RACI Matrix</span></h5>
                <p><span class="fr">En complément des référentiels complets, deux repères transverses structurent au quotidien le pilotage d'infrastructures IT : la clarté des responsabilités (<strong>RACI</strong>) et l'anticipation des aléas (<strong>Probabilité × Impact</strong>).</span><span class="en">Alongside the full frameworks, two cross-cutting reference points shape day-to-day IT infrastructure project management: clear responsibilities (<strong>RACI</strong>) and anticipating risks (<strong>Probability × Impact</strong>).</span></p>
                <ul>
                    <li><span class="fr"><strong>RACI :</strong> Responsible réalise, Accountable répond du résultat (un seul par activité), Consulted donne un avis, Informed est tenu au courant.</span><span class="en"><strong>RACI:</strong> Responsible does the work, Accountable answers for the result (only one per activity), Consulted gives input, Informed is kept up to date.</span></li>
                    <li><span class="fr"><strong>Cotation :</strong> criticité = probabilité × impact, revue à chaque point de suivi.</span><span class="en"><strong>Scoring:</strong> criticality = probability × impact, reviewed at each status meeting.</span></li>
                    <li><span class="fr"><strong>Quatre réponses :</strong> éviter, transférer, atténuer ou accepter, avec un responsable pour chaque risque.</span><span class="en"><strong>Four responses:</strong> avoid, transfer, mitigate or accept, with an owner for each risk.</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> Risque : un applicatif incompatible avec la nouvelle version. Réponse : atténuer par un test pilote, avec le responsable applicatif comme porteur.</span><span class="en"><strong>In a project:</strong> Risk: an application incompatible with the new version. Response: mitigate through a pilot test, owned by the application manager.</span></p>
            </div>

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

            <div class="chapter" data-card="0">
                <h5><span class="fr">1. EVM (Valeur Acquise)</span><span class="en">1. EVM (Earned Value)</span></h5>
                <p><span class="fr">Comparer uniquement les dépenses réelles au budget initial est trompeur si le projet est en retard. L'<strong>EVM</strong> croise la valeur planifiée (<strong>PV</strong>), la valeur réellement produite (<strong>EV</strong>) et le coût réel engagé (<strong>AC</strong>).</span><span class="en">Comparing only actual spend with the initial budget is misleading if the project is behind schedule. <strong>EVM</strong> combines Planned Value (<strong>PV</strong>), the value actually produced (<strong>EV</strong>) and the Actual Cost incurred (<strong>AC</strong>).</span></p>
                <ul>
                    <li><span class="fr"><strong>SPI (Schedule Performance Index) = EV / PV :</strong> Mesure l'efficacité calendaire.</span><span class="en"><strong>SPI (Schedule Performance Index) = EV / PV:</strong> Measures schedule efficiency.</span></li>
                    <li><span class="fr"><strong>CPI (Cost Performance Index) = EV / AC :</strong> Mesure la rentabilité budgétaire.</span><span class="en"><strong>CPI (Cost Performance Index) = EV / AC:</strong> Measures cost efficiency.</span></li>
                    <li><span class="fr"><strong>EAC :</strong> estimation du coût final, souvent calculée par BAC / CPI (BAC : budget à l'achèvement).</span><span class="en"><strong>EAC:</strong> forecast of the final cost, often computed as BAC / CPI (BAC: budget at completion).</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> Budget 200 k€, PV 100 k€, EV 80 k€, AC 100 k€ : SPI = 0,8 (retard), CPI = 0,8 (surcoût), EAC = 250 k€.</span><span class="en"><strong>In a project:</strong> Budget €200k, PV €100k, EV €80k, AC €100k: SPI = 0.8 (behind), CPI = 0.8 (over budget), EAC = €250k.</span></p>
            </div>

            <div class="chapter" data-card="1">
                <h5><span class="fr">2. Conduite du Changement (ADKAR)</span><span class="en">2. Change Management (ADKAR)</span></h5>
                <p><span class="fr">Une bascule technique réussie à 100% échoue si les utilisateurs contournent l'outil. Le modèle <strong>ADKAR</strong> (Prosci) séquentialise l'accompagnement humain : expliquer le pourquoi (<em>Awareness</em>), susciter l'adhésion (<em>Desire</em>), former (<em>Knowledge</em>), accompagner la pratique (<em>Ability</em>) et pérenniser via un réseau d'ambassadeurs et un support <em>Hypercare</em> (<em>Reinforcement</em>).</span><span class="en">A 100% successful technical cutover still fails if users work around the tool. The <strong>ADKAR</strong> model (Prosci) sequences the people side of change: explain why (<em>Awareness</em>), build buy-in (<em>Desire</em>), train (<em>Knowledge</em>), support practice (<em>Ability</em>) and sustain it through a champion network and <em>Hypercare</em> support (<em>Reinforcement</em>).</span></p>
                <p><span class="fr"><strong>En projet :</strong> Avant de généraliser Teams : expliquer pourquoi, former des référents par service, puis suivre l'usage réel pendant l'Hypercare.</span><span class="en"><strong>In a project:</strong> Before rolling out Teams widely: explain why, train champions in each department, then track real usage during hypercare.</span></p>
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

            <div class="chapter" data-card="0">
                <h5><span class="fr">1. Waterfall : Concept</span><span class="en">1. Waterfall: Concept</span></h5>
                <p><span class="fr">La méthode Waterfall est issue des industries de l'ingénierie lourde et de la construction (où il est impossible de couler les fondations si les plans du toit ne sont pas validés). Elle a été formellement décrite pour le développement logiciel par Winston W. Royce en 1970 (qui, ironiquement, notait déjà que l'utiliser de manière strictement linéaire était risqué !).</span><span class="en">The Waterfall method comes from heavy engineering and construction (where you cannot pour the foundations until the roof plans are approved). It was formally described for software development by Winston W. Royce in 1970 (who, ironically, already noted that using it in a strictly linear way was risky!).</span></p>
                <p><span class="fr">Le principe est simple : <strong>L'avancement coule vers le bas</strong> (comme une cascade), d'une phase à l'autre. Une phase ne commence que lorsque la précédente est formellement signée (Sign-off).</span><span class="en">The principle is simple: <strong>Progress flows downward</strong> (like a waterfall), from one phase to the next. A phase only begins once the previous one has been formally signed off.</span></p>
                <p><span class="fr"><strong>En projet :</strong> Pour câbler un nouveau bâtiment, plans validés, puis commande, puis pose, puis recette : revenir en arrière coûterait très cher.</span><span class="en"><strong>In a project:</strong> To cable a new building: approved plans, then order, installation and acceptance. Going back would be very expensive.</span></p>
            </div>

            <div class="chapter" data-card="1">
                <h5><span class="fr">2. Waterfall : Les 5 Phases</span><span class="en">2. Waterfall: The 5 Phases</span></h5>
                <p><span class="fr">Le projet se découpe en phases massives qui concentrent tout le travail du projet à un instant T :</span><span class="en">The project is split into massive phases, each concentrating all of the project's work at a given point in time:</span></p>
                <ul>
                    <li><span class="fr"><strong>Exigences (Requirements) :</strong> Documentation massive (Cahier des charges) pour capturer 100% du besoin client.</span><span class="en"><strong>Requirements:</strong> Extensive documentation (requirements specification) to capture 100% of the customer's need.</span></li>
                    <li><span class="fr"><strong>Conception (Design) :</strong> Choix des architectures techniques, bases de données, modèles de données.</span><span class="en"><strong>Design:</strong> Choice of technical architectures, databases, data models.</span></li>
                    <li><span class="fr"><strong>Réalisation (Implementation) :</strong> Les développeurs codent l'intégralité du logiciel sans le montrer au client.</span><span class="en"><strong>Implementation:</strong> Developers code the entire software without showing it to the customer.</span></li>
                    <li><span class="fr"><strong>Tests (Verification) :</strong> C'est la phase d'intégration du "Big Bang". On assemble tout et on teste. C'est ici que les problèmes majeurs d'architecture sont souvent découverts.</span><span class="en"><strong>Verification (Testing):</strong> This is the "Big Bang" integration phase. Everything is assembled and tested. Major architecture problems are often discovered here.</span></li>
                    <li><span class="fr"><strong>Déploiement / Maintenance :</strong> Mise en production et corrections de bugs.</span><span class="en"><strong>Deployment / Maintenance:</strong> Go-live and bug fixes.</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> Chaque phase se termine par un jalon signé, par exemple la validation du dossier d'architecture avant tout achat.</span><span class="en"><strong>In a project:</strong> Each phase ends with a signed milestone, for example approval of the architecture file before any purchase.</span></p>
            </div>

            <div class="chapter" data-card="2">
                <h5><span class="fr">3. Waterfall : Limites</span><span class="en">3. Waterfall: Limitations</span></h5>
                <p><span class="fr"><strong>Avantages :</strong> Méthode rassurante pour le management, car le budget, les jalons (milestones) et la documentation finale sont clairs et fixés dès le départ. Très utile si le besoin est parfaitement connu, figé, et le risque de changement nul (ex: logiciel embarqué d'un satellite).</span><span class="en"><strong>Benefits:</strong> A reassuring method for management, since the budget, milestones and final documentation are clear and fixed from the outset. Very useful if the need is perfectly known and frozen, with zero risk of change (e.g. embedded software on a satellite).</span></p>
                <p><span class="fr"><strong>L'Effet Tunnel :</strong> C'est son pire défaut. Le client exprime son besoin au mois 1, et ne voit le logiciel fonctionner qu'au mois 10. Si le besoin était mal compris, ou si le marché a changé, le logiciel livré sera obsolète ou inutile, et la procédure de changement (Change Request) coûtera très cher.</span><span class="en"><strong>The Tunnel Effect:</strong> Its worst flaw. The customer states their need in month 1 and only sees the software working in month 10. If the need was misunderstood, or the market has changed, the delivered software will be obsolete or useless, and the change procedure (Change Request) will be very expensive.</span></p>
                <p><span class="fr"><strong>En projet :</strong> Pour limiter l'effet tunnel : des maquettes ou un pilote présentés aux utilisateurs avant la fin de la réalisation.</span><span class="en"><strong>In a project:</strong> To limit the tunnel effect: show users mock-ups or a pilot before the build is finished.</span></p>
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

            <div class="chapter" data-card="0">
                <h5><span class="fr">1. Approche Hybride (Water-Scrum-Fall)</span><span class="en">1. Hybrid Approach (Water-Scrum-Fall)</span></h5>
                <p><span class="fr">Dans les grands groupes, la direction financière et les comités de pilotage exigent une visibilité budgétaire annuelle et des jalons contractuels fermes (approche prédictive), tandis que les déploiements utilisateurs gagnent à être livrés par vagues itératives (approche agile).</span><span class="en">In large corporations, finance and steering committees demand annual budget visibility and firm contractual milestones (predictive approach), while user rollouts benefit from being delivered in iterative waves (agile approach).</span></p>
                <p><span class="fr">Le modèle <strong>Water-Scrum-Fall</strong> combine le meilleur des deux mondes : cadrage budgétaire rigoureux, réalisation par lots pilotes avec retours terrain, puis bascule encadrée vers l'exploitation (MCO).</span><span class="en">The <strong>Water-Scrum-Fall</strong> model combines the best of both worlds: rigorous budget framing, delivery in pilot batches with field feedback, then a controlled cutover to operations.</span></p>
                <p><span class="fr"><strong>En projet :</strong> Déploiement M365 : budget et jalons validés en COPIL, vagues de migration ajustées selon le pilote, puis transfert au support.</span><span class="en"><strong>In a project:</strong> M365 rollout: budget and milestones approved by the SteerCo, migration waves adjusted after the pilot, then handover to support.</span></p>
            </div>

            <div class="chapter" data-card="1">
                <h5><span class="fr">2. PERT &amp; Chemin Critique (CPM)</span><span class="en">2. PERT &amp; Critical Path (CPM)</span></h5>
                <p><span class="fr">Le réseau <strong>PERT</strong> modélise les dépendances logiques entre tâches (Fin-Début, Début-Début, Fin-Fin). Le <strong>Chemin Critique (CPM)</strong> est la chaîne de tâches la plus longue déterminant la durée minimale du projet : sa marge totale est nulle.</span><span class="en">The <strong>PERT</strong> network models the logical dependencies between tasks (Finish-to-Start, Start-to-Start, Finish-to-Finish). The <strong>Critical Path (CPM)</strong> is the longest chain of tasks, which determines the minimum project duration: its total float is zero.</span></p>
                <ul>
                    <li><span class="fr"><strong>Fast-tracking :</strong> Exécuter en parallèle deux phases initialement séquentielles (augmente le risque de reprise).</span><span class="en"><strong>Fast-tracking:</strong> Running two originally sequential phases in parallel (increases the risk of rework).</span></li>
                    <li><span class="fr"><strong>Crashing :</strong> Allouer des ressources supplémentaires ciblées sur le chemin critique pour raccourcir sa durée.</span><span class="en"><strong>Crashing:</strong> Allocating extra resources targeted at the critical path to shorten its duration.</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> La livraison des commutateurs (6 semaines) est sur le chemin critique : un retard d'une semaine décale la fin d'une semaine.</span><span class="en"><strong>In a project:</strong> Switch delivery (6 weeks) is on the critical path: a one-week delay pushes the end date by one week.</span></p>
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
                <h5><span class="fr">Les fondamentaux</span><span class="en">The fundamentals</span></h5>
                <p><span class="fr">ITIL (Information Technology Infrastructure Library) 4 est une évolution massive par rapport à la version 3. Le passage s'est fait de "la livraison d'un service IT" vers la <strong>Co-création de valeur</strong>. Un service IT n'a de sens que s'il génère de la valeur pour le client, et cette valeur est définie par la perception du client, pas par les métriques techniques du fournisseur IT.</span><span class="en">ITIL (Information Technology Infrastructure Library) 4 is a major evolution from version 3. The focus shifted from "delivering an IT service" to <strong>value co-creation</strong>. An IT service only makes sense if it generates value for the customer, and that value is defined by the customer's perception, not by the IT provider's technical metrics.</span></p>
            </div>

            <div class="chapter" data-card="0">
                <h5><span class="fr">1. ITIL : Le SVS</span><span class="en">1. ITIL: The SVS</span></h5>
                <p><span class="fr">Au cœur du SVS se trouve la Chaîne de Valeur (<em>Planifier, Améliorer, Engager, Concevoir &amp; Transitionner, Obtenir/Construire, Livrer &amp; Soutenir</em>), appuyée par 34 pratiques.</span><span class="en">At the heart of the SVS is the Value Chain (<em>Plan, Improve, Engage, Design &amp; Transition, Obtain/Build, Deliver &amp; Support</em>), supported by 34 practices.</span></p>
                <ul>
                    <li><span class="fr"><strong>Composantes du SVS :</strong> principes directeurs, gouvernance, chaîne de valeur, pratiques et amélioration continue.</span><span class="en"><strong>SVS components:</strong> guiding principles, governance, value chain, practices and continual improvement.</span></li>
                    <li><span class="fr"><strong>Entrée et sortie :</strong> une opportunité ou une demande entre, de la valeur sort.</span><span class="en"><strong>Input and output:</strong> opportunity or demand goes in, value comes out.</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> Une demande d'arrivée d'un collaborateur traverse la chaîne : engager, obtenir le matériel, livrer et soutenir.</span><span class="en"><strong>In a project:</strong> A new-joiner request goes through the chain: engage, obtain the hardware, deliver and support.</span></p>
            </div>

            <div class="chapter" data-card="1">
                <h5><span class="fr">2. ITIL : Les 4 Dimensions</span><span class="en">2. ITIL: The 4 Dimensions</span></h5>
                <p><span class="fr">ITIL 4 insiste sur une approche holistique. Pour éviter de se concentrer uniquement sur les outils techniques, il faut équilibrer 4 dimensions :</span><span class="en">ITIL 4 stresses a holistic approach. To avoid focusing only on technical tools, 4 dimensions must be balanced:</span></p>
                <ul>
                    <li><span class="fr"><strong>Organisations et personnes :</strong> Culture, rôles, compétences (le facteur humain).</span><span class="en"><strong>Organizations and people:</strong> Culture, roles, skills (the human factor).</span></li>
                    <li><span class="fr"><strong>Informations et technologies :</strong> Les outils de gestion, les bases de données (ex: ServiceNow, Jira, EasyVista).</span><span class="en"><strong>Information and technology:</strong> Management tools, databases (e.g. ServiceNow, Jira, EasyVista).</span></li>
                    <li><span class="fr"><strong>Partenaires et fournisseurs :</strong> Les contrats, accords de niveau de service (SLA), outsourcing.</span><span class="en"><strong>Partners and suppliers:</strong> Contracts, service level agreements (SLAs), outsourcing.</span></li>
                    <li><span class="fr"><strong>Flux de valeur et processus :</strong> La façon dont le travail circule pour aboutir au résultat.</span><span class="en"><strong>Value streams and processes:</strong> The way work flows to produce the outcome.</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> Un nouvel outil de ticketing échoue s'il n'est pas accompagné : rôles, formation, contrat d'éditeur et circuit des tickets comptent autant que le logiciel.</span><span class="en"><strong>In a project:</strong> A new ticketing tool fails without support: roles, training, the vendor contract and the ticket flow matter as much as the software.</span></p>
            </div>

            <div class="chapter" data-card="2">
                <h5><span class="fr">3. ITIL : Principes Directeurs</span><span class="en">3. ITIL: Guiding Principles</span></h5>
                <p><span class="fr">Les sept principes guident les décisions dans toute situation, quelle que soit la méthode employée.</span><span class="en">The seven principles guide decisions in any situation, whatever the method used.</span></p>
                <ul>
                    <li><span class="fr"><strong>Valeur et existant :</strong> privilégier la valeur et commencer là où l'on est, en mesurant avant de remplacer.</span><span class="en"><strong>Value and current state:</strong> focus on value and start where you are, measuring before replacing.</span></li>
                    <li><span class="fr"><strong>Itérer et collaborer :</strong> progresser par étapes avec du feedback, travailler ensemble et rendre visible.</span><span class="en"><strong>Iterate and collaborate:</strong> progress in steps with feedback, work together and make work visible.</span></li>
                    <li><span class="fr"><strong>Ensemble et simplicité :</strong> penser de façon holistique, rester simple et pratique, optimiser puis automatiser.</span><span class="en"><strong>Whole and simplicity:</strong> think holistically, keep it simple and practical, optimise then automate.</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> Avant d'automatiser les créations de comptes, on simplifie le formulaire et on supprime les validations inutiles.</span><span class="en"><strong>In a project:</strong> Before automating account creation, simplify the form and remove unnecessary approvals.</span></p>
            </div>

            <div class="chapter" data-card="3">
                <h5><span class="fr">4. ITIL : Incidents, Problèmes &amp; Changements</span><span class="en">4. ITIL: Incidents, Problems &amp; Changes</span></h5>
                <p><span class="fr">Trois pratiques distinctes : réparer vite, comprendre la cause, puis changer sans créer de nouvel incident.</span><span class="en">Three distinct practices: fix fast, understand the cause, then change without creating a new incident.</span></p>
                <ul>
                    <li><span class="fr"><strong>Gestion des Incidents :</strong> Rétablir le service normal le plus rapidement possible (y compris via un contournement).</span><span class="en"><strong>Incident Management:</strong> Restore normal service as quickly as possible (including through a workaround).</span></li>
                    <li><span class="fr"><strong>Gestion des Problèmes :</strong> Rechercher la cause racine (RCA) des incidents récurrents et alimenter la base d'erreurs connues (KEDB).</span><span class="en"><strong>Problem Management:</strong> Find the root cause (RCA) of recurring incidents and feed the Known Error Database (KEDB).</span></li>
                    <li><span class="fr"><strong>Habilitation des Changements (Change Enablement) :</strong> Évaluer les risques et autoriser les changements (Standard pré-approuvé, Normal via CAB, Urgent via ECAB).</span><span class="en"><strong>Change Enablement:</strong> Assess risks and authorize changes (pre-approved Standard, Normal via CAB, Emergency via ECAB).</span></li>
                    <li><span class="fr"><strong>Priorité :</strong> elle combine l'impact et l'urgence.</span><span class="en"><strong>Priority:</strong> it combines impact and urgency.</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> La messagerie tombe : contournement (incident), analyse du certificat expiré (problème), renouvellement automatisé (changement).</span><span class="en"><strong>In a project:</strong> Email goes down: workaround (incident), analysis of the expired certificate (problem), automated renewal (change).</span></p>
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

            <div class="chapter" data-card="0">
                <h5><span class="fr">1. PRINCE2 : Concept</span><span class="en">1. PRINCE2: Concept</span></h5>
                <p><span class="fr">PRINCE2 (PRojects IN Controlled Environments) est la norme de fait du gouvernement britannique, largement utilisée en Europe. C'est une méthode de gouvernance très structurée.</span><span class="en">PRINCE2 (PRojects IN Controlled Environments) is the de facto standard of the UK government and is widely used in Europe. It is a highly structured governance method.</span></p>
                <p><span class="fr">Le Project Board dirige : il autorise chaque séquence et prend les décisions majeures.</span><span class="en">The Project Board directs: it authorises each stage and makes the major decisions.</span></p>
                <p><span class="fr"><strong>En projet :</strong> Le Board réunit l'exécutif (garant du Business Case), un représentant des utilisateurs et un représentant des fournisseurs.</span><span class="en"><strong>In a project:</strong> The Board brings together the Executive (owner of the Business Case), a senior user and a senior supplier.</span></p>
            </div>

            <div class="chapter" data-card="1">
                <h5><span class="fr">2. PRINCE2 : Focus</span><span class="en">2. PRINCE2: Focus</span></h5>
                <p><span class="fr">Elle se distingue par sa focalisation sur le <strong>Produit</strong> (Qu'est-ce qu'on doit livrer concrètement, avec quels critères de qualité ?) et sur le <strong>Business Case</strong> (Cas d'Affaire). Dans PRINCE2, un projet n'a de sens que s'il est rentable ou justifié d'un point de vue business. Ce Business Case est réévalué à la fin de chaque séquence : s'il n'est plus valide, le comité de pilotage ferme le projet prématurément.</span><span class="en">It stands out for its focus on the <strong>Product</strong> (What exactly must we deliver, and to which quality criteria?) and on the <strong>Business Case</strong>. In PRINCE2, a project only makes sense if it is profitable or justified from a business standpoint. The Business Case is reassessed at the end of each stage: if it is no longer valid, the Project Board closes the project prematurely.</span></p>
                <p><span class="fr"><strong>En projet :</strong> En fin de séquence, le coût des licences a doublé : le Business Case est recalculé avant d'autoriser la suite.</span><span class="en"><strong>In a project:</strong> At the end of a stage, licence costs have doubled: the Business Case is recalculated before authorising the next one.</span></p>
            </div>

            <div class="chapter" data-card="2">
                <h5><span class="fr">3. PRINCE2 : Principes</span><span class="en">3. PRINCE2: Principles</span></h5>
                <p><span class="fr">Les sept principes sont obligatoires : justification continue, leçons de l'expérience, rôles définis, séquences, exception, focalisation produit et adaptation.</span><span class="en">The seven principles are mandatory: continued justification, learning from experience, defined roles, stages, exception, product focus and tailoring.</span></p>
                <p><span class="fr">C'est l'un des 7 principes fondamentaux de PRINCE2. Le projet est découpé en niveaux de management (Direction, Chef de Projet, Chef d'Équipe).</span><span class="en">This is one of the 7 fundamental principles of PRINCE2. The project is divided into management levels (Directing, Project Manager, Team Manager).</span></p>
                <p><span class="fr">Pour éviter la micro-gestion, le niveau supérieur accorde au niveau inférieur des <strong>Tolérances</strong> (en termes de temps, coût, qualité, périmètre, bénéfice, risque). Tant que le Chef de Projet navigue dans ces tolérances, il ne dérange pas la Direction. S'il prévoit de dépasser une tolérance (une "exception"), il doit immédiatement remonter un "Rapport d'Exception" au Comité de Pilotage pour qu'il prenne une décision.</span><span class="en">To avoid micromanagement, each level grants the level below <strong>Tolerances</strong> (on time, cost, quality, scope, benefits, risk). As long as the Project Manager stays within these tolerances, they do not disturb the Project Board. If they forecast that a tolerance will be exceeded (an "exception"), they must immediately escalate an "Exception Report" to the Project Board for a decision.</span></p>
                <p><span class="fr"><strong>En projet :</strong> Tolérance de ± 10 % sur le délai d'une séquence : le chef de projet gère deux jours de retard seul, mais alerte s'il en prévoit vingt.</span><span class="en"><strong>In a project:</strong> A ±10% time tolerance on a stage: the project manager handles a two-day delay alone, but escalates if twenty days are forecast.</span></p>
            </div>

            <div class="chapter" data-card="3">
                <h5><span class="fr">4. PRINCE2 : Les 7 Processus</span><span class="en">4. PRINCE2: The 7 Processes</span></h5>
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
                <p><span class="fr"><strong>En projet :</strong> Entre deux séquences, le chef de projet présente le bilan, le plan suivant et le Business Case à jour pour obtenir le Go.</span><span class="en"><strong>In a project:</strong> Between two stages, the project manager presents the results, the next plan and the updated Business Case to get the go-ahead.</span></p>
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

            <div class="chapter" data-card="0">
                <h5><span class="fr">1. DevOps &amp; Pipelines CI/CD</span><span class="en">1. DevOps &amp; CI/CD Pipelines</span></h5>
                <p><span class="fr">Le mouvement <strong>DevOps</strong> (culture <em>CALMS</em>) brise le cloisonnement entre études et production en automatisant le cycle de vie applicatif et infrastructure. Grâce à l'<strong>Infrastructure as Code (IaC)</strong> (Terraform, Ansible, Bicep), les serveurs, réseaux et politiques de sécurité sont versionnés et déployés de manière reproductible, éliminant les dérives manuelles.</span><span class="en">The <strong>DevOps</strong> movement (<em>CALMS</em> culture) breaks down the silo between development and operations by automating the application and infrastructure lifecycle. With <strong>Infrastructure as Code (IaC)</strong> (Terraform, Ansible, Bicep), servers, networks and security policies are versioned and deployed reproducibly, eliminating manual drift.</span></p>
                <ul>
                    <li><span class="fr"><strong>Métriques DORA :</strong> fréquence de déploiement, délai de livraison, taux d'échec des changements et temps de rétablissement.</span><span class="en"><strong>DORA metrics:</strong> deployment frequency, lead time for changes, change failure rate and time to restore.</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> Une règle de pare-feu passe par une demande de fusion, un test automatique et un déploiement tracé, au lieu d'une saisie manuelle.</span><span class="en"><strong>In a project:</strong> A firewall rule goes through a merge request, an automated test and a traced deployment instead of manual typing.</span></p>
            </div>

            <div class="chapter" data-card="1">
                <h5><span class="fr">2. Cloud Hybride &amp; FinOps</span><span class="en">2. Hybrid Cloud &amp; FinOps</span></h5>
                <p><span class="fr">L'hybridation (DataCenter On-Premise interconnecté avec Azure/AWS/M365) nécessite une stratégie de migration adaptée (<strong>6R</strong> : <em>Rehost, Replatform, Refactor, Repurchase, Retire, Retain</em>) et un pilotage <strong>FinOps</strong> continu (<em>Informer, Optimiser, Opérer</em>) pour maîtriser les coûts opérationnels (OPEX).</span><span class="en">Hybridization (an On-Premise data center interconnected with Azure/AWS/M365) requires a suitable migration strategy (<strong>6R</strong>: <em>Rehost, Replatform, Refactor, Repurchase, Retire, Retain</em>) and continuous <strong>FinOps</strong> management (<em>Inform, Optimize, Operate</em>) to control operating costs (OPEX).</span></p>
                <ul>
                    <li><span class="fr"><strong>Responsabilité partagée :</strong> le fournisseur sécurise le cloud ; le client reste responsable de ses données et de ses accès, avec une part variable en IaaS, PaaS et SaaS.</span><span class="en"><strong>Shared responsibility:</strong> the provider secures the cloud; the customer remains responsible for data and access, to a degree that varies across IaaS, PaaS and SaaS.</span></li>
                    <li><span class="fr"><strong>Landing Zone :</strong> un socle cloud préparé (réseau, identité, règles, journalisation) avant d'accueillir les applications.</span><span class="en"><strong>Landing Zone:</strong> a prepared cloud foundation (network, identity, policies, logging) before hosting applications.</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> Une application ancienne est déplacée telle quelle (Rehost), puis optimisée une fois les coûts mesurés.</span><span class="en"><strong>In a project:</strong> A legacy application is moved as is (Rehost), then optimised once costs are measured.</span></p>
            </div>

            <div class="chapter" data-card="2">
                <h5><span class="fr">3. Architecture Zero Trust</span><span class="en">3. Zero Trust Architecture</span></h5>
                <p><span class="fr">Le modèle <strong>Zero Trust</strong> impose une vérification explicite de chaque identité (MFA, SSO, Conditional Access) et de la conformité du terminal (Intune/MDM) selon le principe du moindre privilège.</span><span class="en">The <strong>Zero Trust</strong> model requires explicit verification of every identity (MFA, SSO, Conditional Access) and of device compliance (Intune/MDM), following the principle of least privilege.</span></p>
                <ul>
                    <li><span class="fr"><strong>Présumer la compromission :</strong> segmenter, journaliser et limiter les privilèges dans le temps (PAM, accès juste à temps).</span><span class="en"><strong>Assume breach:</strong> segment, log and time-limit privileges (PAM, just-in-time access).</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> Un administrateur obtient ses droits pour une heure, avec MFA, depuis un poste conforme.</span><span class="en"><strong>In a project:</strong> An administrator gets rights for one hour, with MFA, from a compliant device.</span></p>
            </div>

            <div class="chapter" data-card="3">
                <h5><span class="fr">4. MCO / MCS &amp; Résilience (PRA/PCA)</span><span class="en">4. Operations, Security Upkeep &amp; Resilience (DRP/BCP)</span></h5>
                <p><span class="fr">Côté exploitation (<strong>MCO/MCS</strong>), la résilience repose sur le calibrage du <strong>RPO</strong> et du <strong>RTO</strong>, l'application de la règle de sauvegarde <strong>3-2-1-1-0</strong> (incluant une copie immuable contre les ransomwares) et la réalisation régulière d'exercices de bascule PRA.</span><span class="en">On the operations side (<strong>operational and security maintenance</strong>), resilience relies on setting the right <strong>RPO</strong> and <strong>RTO</strong>, applying the <strong>3-2-1-1-0</strong> backup rule (including an immutable copy against ransomware) and running regular disaster recovery failover exercises.</span></p>
                <ul>
                    <li><span class="fr"><strong>Engagements alignés :</strong> le SLA promis au client s'appuie sur des OLA internes et des contrats fournisseurs (UC) cohérents.</span><span class="en"><strong>Aligned commitments:</strong> the SLA promised to the client relies on consistent internal OLAs and supplier contracts (UC).</span></li>
                </ul>
                <p><span class="fr"><strong>En projet :</strong> RPO de 1 heure et RTO de 4 heures : sauvegarde au moins horaire et exercice de reprise chronométré.</span><span class="en"><strong>In a project:</strong> A 1-hour RPO and 4-hour RTO: back up at least hourly and time the recovery drill.</span></p>
            </div>
`,
};
