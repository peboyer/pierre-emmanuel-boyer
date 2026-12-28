// Cartes de révision. Un texte bilingue s'écrit ["français", "english"] ; un texte identique
// dans les deux langues s'écrit "simplement". Pour ajouter une carte, copier un bloc { … } dans « cards ».
// « filter » = icône et nom court du bouton de filtre en haut de la page.
// « course » désigne le cours de flashcards-cours.js ouvert par le bouton « Chapitres détaillés ».
window.FLASHCARDS = [
{
  filter: ["🔄","Agile & Scrum"],
  name: ["Agile Scrum, Lean &amp; Échelle (SAFe)", "Agile Scrum, Lean &amp; Scaling (SAFe)"],
  isNew: false,
  icon: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8\"></path><path d=\"M21 3v5h-5\"></path><circle cx=\"12\" cy=\"12\" r=\"3\"></circle></svg>",
  cards: [
    {
      icon: "<path d=\"M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2\"></path><circle cx=\"9\" cy=\"7\" r=\"4\"></circle><path d=\"M23 21v-2a4 4 0 0 0-3-3.87\"></path><path d=\"M16 3.13a4 4 0 0 1 0 7.75\"></path>",
      title: ["Scrum : Les Rôles", "Scrum: The Roles"],
      question: ["Quels sont les 3 rôles officiels (accountabilities) définis par le framework Scrum ?", "What are the 3 official roles (accountabilities) defined by the Scrum framework?"],
      heading: ["Les 3 Rôles Scrum", "The 3 Scrum Roles"],
      paragraphs: [["Il n'y a pas de hiérarchie au sein d'une équipe Scrum. Elle se compose de :", "There is no hierarchy within a Scrum Team. It consists of:"]],
      items: [
        ["<strong>Product Owner (PO) :</strong> Gère le Backlog et maximise la valeur.", "<strong>Product Owner (PO):</strong> Manages the Backlog and maximizes value."],
        ["<strong>Scrum Master (SM) :</strong> Leader-serviteur, garant de la méthode.", "<strong>Scrum Master (SM):</strong> Servant-leader, guardian of the method."],
        ["<strong>Développeurs :</strong> Équipe auto-organisée qui crée l'incrément.", "<strong>Developers:</strong> Self-managing team that creates the Increment."]
      ],
      tags: [["Rôles", "Roles"], ["Auto-organisation", "Self-management"]],
      course: "scrum",
    },
    {
      icon: "<circle cx=\"12\" cy=\"12\" r=\"10\"></circle><polyline points=\"12 6 12 12 16 14\"></polyline>",
      title: ["Scrum : Cérémonies", "Scrum: Events"],
      question: ["Quels sont les 4 événements officiels qui rythment un Sprint Scrum ?", "What are the 4 official events that set the rhythm of a Scrum Sprint?"],
      heading: ["Les Événements Scrum", "The Scrum Events"],
      paragraphs: [["Tout se déroule au sein d'un <strong>Sprint</strong> (Timeboxé), qui contient :", "Everything happens within a <strong>Sprint</strong> (timeboxed), which contains:"]],
      items: [
        ["<strong>Sprint Planning :</strong> Définition de l'objectif et du Sprint Backlog.", "<strong>Sprint Planning:</strong> Defining the Sprint Goal and Sprint Backlog."],
        ["<strong>Daily Scrum :</strong> Point de 15 minutes de synchro.", "<strong>Daily Scrum:</strong> 15-minute sync."],
        ["<strong>Sprint Review :</strong> Démo de l'incrément et feedback.", "<strong>Sprint Review:</strong> Increment demo and feedback."],
        ["<strong>Sprint Retrospective :</strong> Amélioration continue de l'équipe.", "<strong>Sprint Retrospective:</strong> Continuous team improvement."]
      ],
      tags: ["Timebox", ["Cérémonies", "Events"]],
      course: "scrum",
    },
    {
      icon: "<path d=\"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z\"></path><polyline points=\"14 2 14 8 20 8\"></polyline><line x1=\"16\" y1=\"13\" x2=\"8\" y2=\"13\"></line><line x1=\"16\" y1=\"17\" x2=\"8\" y2=\"17\"></line><polyline points=\"10 9 9 9 8 9\"></polyline>",
      title: ["Scrum : Artefacts", "Scrum: Artifacts"],
      question: ["Quels sont les 3 artefacts produits dans le framework Scrum ?", "What are the 3 artifacts produced in the Scrum framework?"],
      heading: ["Les 3 Artefacts Scrum", "The 3 Scrum Artifacts"],
      paragraphs: [["Ce sont les éléments tangibles représentant le travail ou la valeur :", "These are the tangible elements representing work or value:"]],
      items: [
        ["<strong>Product Backlog :</strong> Liste priorisée de tout ce qui est requis pour le produit.", "<strong>Product Backlog:</strong> Ordered list of everything needed for the product."],
        ["<strong>Sprint Backlog :</strong> Liste des éléments sélectionnés pour le sprint en cours.", "<strong>Sprint Backlog:</strong> List of items selected for the current Sprint."],
        ["<strong>L'Incrément :</strong> Somme des éléments \"Terminés\" à la fin du sprint.", "<strong>The Increment:</strong> Sum of the \"Done\" items at the end of the Sprint."]
      ],
      tags: [["Artefacts", "Artifacts"], ["Valeur", "Value"]],
      course: "scrum",
    },
    {
      icon: "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"></rect><line x1=\"9\" y1=\"3\" x2=\"9\" y2=\"21\"></line><line x1=\"15\" y1=\"3\" x2=\"15\" y2=\"21\"></line>",
      title: "Kanban &amp; Lean IT",
      question: ["Comment la méthode Kanban régule-t-elle le flux de travail sans itérations fixes (Sprints) ?", "How does the Kanban method regulate workflow without fixed iterations (Sprints)?"],
      heading: ["Flux Tiré &amp; Limites WIP", "Pull Flow &amp; WIP Limits"],
      paragraphs: [["Kanban optimise le flux continu en équilibrant la demande avec la capacité réelle de l'équipe :", "Kanban optimizes continuous flow by balancing demand with the team's actual capacity:"]],
      items: [
        ["<strong>Limitation du WIP :</strong> Plafond d'éléments en cours par colonne (<em>Stop starting, start finishing</em>).", "<strong>WIP Limits:</strong> Cap on items in progress per column (<em>Stop starting, start finishing</em>)."],
        ["<strong>Loi de Little :</strong> Cycle Time moyen = WIP / Débit moyen.", "<strong>Little's Law:</strong> Average Cycle Time = WIP / Average Throughput."],
        ["<strong>Métriques :</strong> Lead Time, Cycle Time &amp; Throughput.", "<strong>Metrics:</strong> Lead Time, Cycle Time &amp; Throughput."],
        ["<strong>Lean IT :</strong> Élimination des 7 gaspillages (attente, reprises...).", "<strong>Lean IT:</strong> Eliminating the 7 wastes (waiting, rework...)."]
      ],
      tags: [["Flux Tiré", "Pull Flow"], "WIP Limit", ["RUN / N3", "RUN / L3"]],
      course: "lean-safe",
    },
    {
      icon: "<rect x=\"2\" y=\"7\" width=\"20\" height=\"10\" rx=\"2\"></rect><line x1=\"8\" y1=\"7\" x2=\"8\" y2=\"17\"></line><line x1=\"16\" y1=\"7\" x2=\"16\" y2=\"17\"></line><circle cx=\"6\" cy=\"19\" r=\"1.5\"></circle><circle cx=\"18\" cy=\"19\" r=\"1.5\"></circle>",
      title: ["SAFe (Agilité à l'Échelle)", "SAFe (Scaled Agile)"],
      question: ["Que désignent l'ART (Agile Release Train) et le PI Planning dans le framework SAFe ?", "What do the ART (Agile Release Train) and PI Planning refer to in the SAFe framework?"],
      heading: ["Synchronisation Multi-Équipes", "Multi-Team Synchronization"],
      paragraphs: [["SAFe coordonne des dizaines d'équipes autour d'une vision portefeuille commune :", "SAFe coordinates dozens of teams around a shared portfolio vision:"]],
      items: [
        ["<strong>Agile Release Train (ART) :</strong> « Équipe d'équipes » de 50 à 125 personnes animée par le RTE.", "<strong>Agile Release Train (ART):</strong> A \"team of teams\" of 50 to 125 people facilitated by the RTE."],
        ["<strong>Program Increment (PI) :</strong> Horizon de planification de 8 à 12 semaines.", "<strong>Program Increment (PI):</strong> Planning horizon of 8 to 12 weeks."],
        ["<strong>PI Planning :</strong> Événement collectif de synchronisation et gestion des dépendances (Program Board).", "<strong>PI Planning:</strong> Collective event for alignment and dependency management (Program Board)."]
      ],
      tags: ["SAFe", "ART", "PI Planning"],
      course: "lean-safe",
    },
    {
      icon: "<polyline points=\"16 18 22 12 16 6\"></polyline><polyline points=\"8 6 2 12 8 18\"></polyline><line x1=\"14\" y1=\"4\" x2=\"10\" y2=\"20\"></line>",
      title: "eXtreme Programming (XP)",
      question: ["Quelles pratiques d'ingénierie XP garantissent la qualité technique en environnement Agile ?", "Which XP engineering practices guarantee technical quality in an Agile environment?"],
      heading: ["Excellence d'Ingénierie", "Engineering Excellence"],
      paragraphs: [["XP complète Scrum en apportant des pratiques techniques rigoureuses :", "XP complements Scrum with rigorous technical practices:"]],
      items: [
        ["<strong>TDD (Test-Driven Development) :</strong> Écrire les tests automatisés avant le code.", "<strong>TDD (Test-Driven Development):</strong> Write automated tests before the code."],
        ["<strong>Pair Programming :</strong> Revue continue en binôme.", "<strong>Pair Programming:</strong> Continuous review in pairs."],
        ["<strong>Intégration Continue (CI) &amp; Refactoring :</strong> Zéro dette technique.", "<strong>Continuous Integration (CI) &amp; Refactoring:</strong> Zero technical debt."],
        ["<strong>Simplicité (YAGNI) :</strong> Ne développer que le strict nécessaire.", "<strong>Simplicity (YAGNI):</strong> Build only what is strictly necessary."]
      ],
      tags: ["TDD", "CI", ["Qualité Code", "Code Quality"]],
      course: "lean-safe",
    },
  ]
},
{
  filter: ["📐","PMI / PMBOK"],
  name: ["Méthodologie PMI, Risques, EVM &amp; Changement", "PMI Methodology, Risks, EVM &amp; Change"],
  isNew: false,
  icon: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"></rect><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"></rect><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"></rect><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"></rect></svg>",
  cards: [
    {
      icon: "<polygon points=\"5 3 19 12 5 21 5 3\"></polygon>",
      title: ["PMI : Les Processus", "PMI: The Processes"],
      question: ["Quels sont les 5 groupes de processus fondamentaux du PMBOK ?", "What are the 5 fundamental Process Groups of the PMBOK?"],
      heading: ["Les 5 Groupes de Processus", "The 5 Process Groups"],
      paragraphs: [["Ces phases structurent la vie du projet :", "These phases structure the life of the project:"]],
      items: [
        ["<strong>Démarrage :</strong> Autorisation (Charte).", "<strong>Initiating:</strong> Authorization (Charter)."],
        ["<strong>Planification :</strong> Définition des objectifs.", "<strong>Planning:</strong> Defining the objectives."],
        ["<strong>Exécution :</strong> Réalisation du travail.", "<strong>Executing:</strong> Performing the work."],
        ["<strong>Contrôle &amp; Maîtrise :</strong> Suivi des écarts.", "<strong>Monitoring &amp; Controlling:</strong> Tracking variances."],
        ["<strong>Clôture :</strong> Fin formelle du projet.", "<strong>Closing:</strong> Formal end of the project."]
      ],
      tags: ["PMBOK", ["Processus", "Processes"]],
      course: "pmp",
    },
    {
      icon: "<circle cx=\"12\" cy=\"12\" r=\"10\"></circle><line x1=\"2\" y1=\"12\" x2=\"22\" y2=\"12\"></line><path d=\"M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z\"></path>",
      title: ["PMI : Connaissances", "PMI: Knowledge Areas"],
      question: ["Citez au moins 5 des 10 domaines de connaissances couverts par le PMI.", "Name at least 5 of the 10 Knowledge Areas covered by PMI."],
      heading: ["Les Domaines de Connaissances", "The Knowledge Areas"],
      paragraphs: [["Le chef de projet doit maîtriser 10 aspects cruciaux :", "The project manager must master 10 crucial aspects:"]],
      items: [
        ["1. Intégration &nbsp;|&nbsp; 2. Périmètre (Scope)", "1. Integration &nbsp;|&nbsp; 2. Scope"],
        ["3. Échéancier (Temps) &nbsp;|&nbsp; 4. Coûts", "3. Schedule (Time) &nbsp;|&nbsp; 4. Cost"],
        ["5. Qualité &nbsp;|&nbsp; 6. Ressources", "5. Quality &nbsp;|&nbsp; 6. Resources"],
        ["7. Communications &nbsp;|&nbsp; 8. Risques", "7. Communications &nbsp;|&nbsp; 8. Risk"],
        ["9. Approvisionnements &nbsp;|&nbsp; 10. Parties Prenantes", "9. Procurement &nbsp;|&nbsp; 10. Stakeholders"]
      ],
      tags: [["Connaissances", "Knowledge"], "Global"],
      course: "pmp",
    },
    {
      icon: "<path d=\"M12 2L2 22h20L12 2z\"></path>",
      title: ["PMI : Triple Contrainte", "PMI: Triple Constraint"],
      question: ["Qu'est-ce que la \"Triple Contrainte\" (ou Triangle de Fer) en gestion de projet ?", "What is the \"Triple Constraint\" (or Iron Triangle) in project management?"],
      heading: ["Le Triangle de Fer", "The Iron Triangle"],
      paragraphs: [["Il représente l'équilibre fondamental de tout projet. Si l'on modifie un élément, les autres sont impactés :", "It represents the fundamental balance of any project. Changing one element affects the others:"]],
      items: [
        ["<strong>Le Coût (Budget)</strong>", "<strong>Cost (Budget)</strong>"],
        ["<strong>Le Délai (Temps)</strong>", "<strong>Time (Schedule)</strong>"],
        ["<strong>Le Périmètre (Scope / Qualité)</strong>", "<strong>Scope (and Quality)</strong>"]
      ],
      tags: [["Fondamentaux", "Fundamentals"], ["Équilibre", "Balance"]],
      course: "pmp",
    },
    {
      icon: "<path d=\"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z\"></path><line x1=\"12\" y1=\"8\" x2=\"12\" y2=\"12\"></line><line x1=\"12\" y1=\"16\" x2=\"12.01\" y2=\"16\"></line>",
      title: ["Risques &amp; Matrice RACI", "Risks &amp; RACI Matrix"],
      question: ["Quelle est la règle d'or du rôle « A » dans une matrice RACI et quelles sont les 4 stratégies face à un risque ?", "What is the golden rule for the \"A\" role in a RACI matrix, and what are the 4 risk response strategies?"],
      heading: ["Gouvernance &amp; Maîtrise des Aléas", "Governance &amp; Risk Control"],
      paragraphs: [["Double dispositif clé pour sécuriser l'exécution :", "Two key tools to secure execution:"]],
      items: [
        ["<strong>RACI :</strong> <em>Responsible</em> (fait), <em>Accountable</em> (<strong>1 seul décideur</strong>), <em>Consulted</em>, <em>Informed</em>.", "<strong>RACI:</strong> <em>Responsible</em> (does), <em>Accountable</em> (<strong>only 1 decision-maker</strong>), <em>Consulted</em>, <em>Informed</em>."],
        ["<strong>Cotation Risque :</strong> Criticité = Probabilité × Impact.", "<strong>Risk Scoring:</strong> Criticality = Probability × Impact."],
        ["<strong>4 Réponses :</strong> Éviter, Transférer, Atténuer (Mitiger), Accepter.", "<strong>4 Responses:</strong> Avoid, Transfer, Mitigate, Accept."]
      ],
      tags: ["RACI", ["Risques", "Risks"], ["Gouvernance", "Governance"]],
      course: "pmp",
    },
    {
      icon: "<line x1=\"18\" y1=\"20\" x2=\"18\" y2=\"10\"></line><line x1=\"12\" y1=\"20\" x2=\"12\" y2=\"4\"></line><line x1=\"6\" y1=\"20\" x2=\"6\" y2=\"14\"></line><line x1=\"2\" y1=\"20\" x2=\"22\" y2=\"20\"></line>",
      title: ["EVM (Valeur Acquise)", "EVM (Earned Value)"],
      question: ["Comment interpréter les indices SPI (EV/PV) et CPI (EV/AC) en Earned Value Management ?", "How do you interpret the SPI (EV/PV) and CPI (EV/AC) indices in Earned Value Management?"],
      heading: ["Pilotage Coûts &amp; Délais (EVM)", "Cost &amp; Schedule Control (EVM)"],
      paragraphs: [["Mesure objective croisant planning, budget et avancement physique réel :", "Objective measure combining schedule, budget and actual physical progress:"]],
      items: [
        ["<strong>PV :</strong> Valeur planifiée • <strong>EV :</strong> Valeur acquise • <strong>AC :</strong> Coût réel.", "<strong>PV:</strong> Planned Value • <strong>EV:</strong> Earned Value • <strong>AC:</strong> Actual Cost."],
        ["<strong>SPI = EV / PV :</strong> &lt; 1 signifie retard sur l'échéancier.", "<strong>SPI = EV / PV:</strong> &lt; 1 means behind schedule."],
        ["<strong>CPI = EV / AC :</strong> &lt; 1 signifie dépassement budgétaire.", "<strong>CPI = EV / AC:</strong> &lt; 1 means over budget."],
        ["<strong>EAC :</strong> Estimation du coût final à l'achèvement.", "<strong>EAC:</strong> Estimate at Completion (forecast final cost)."]
      ],
      tags: ["EVM", "SPI / CPI", "Budget"],
      course: "change-evm",
    },
    {
      icon: "<polyline points=\"22 7 13.5 15.5 8.5 10.5 2 17\"></polyline><polyline points=\"16 7 22 7 22 13\"></polyline>",
      title: ["Conduite du Changement (ADKAR)", "Change Management (ADKAR)"],
      question: ["Que signifient les 5 lettres du modèle de conduite du changement ADKAR (Prosci) ?", "What do the 5 letters of the ADKAR change management model (Prosci) stand for?"],
      heading: ["Les 5 Étapes de l'Adoption", "The 5 Steps to Adoption"],
      paragraphs: [["Modèle individuel assurant le succès humain d'une transformation IT :", "Individual model ensuring the human success of an IT transformation:"]],
      items: [
        ["<strong>A — Awareness :</strong> Comprendre pourquoi changer.", "<strong>A — Awareness:</strong> Understand why to change."],
        ["<strong>D — Desire :</strong> Vouloir participer au changement.", "<strong>D — Desire:</strong> Want to take part in the change."],
        ["<strong>K — Knowledge :</strong> Savoir comment faire (formations).", "<strong>K — Knowledge:</strong> Know how to do it (training)."],
        ["<strong>A — Ability :</strong> Mettre en pratique au quotidien.", "<strong>A — Ability:</strong> Put it into practice daily."],
        ["<strong>R — Reinforcement :</strong> Ancrer dans la durée (Hypercare).", "<strong>R — Reinforcement:</strong> Make it stick (Hypercare)."]
      ],
      tags: ["ADKAR", "Adoption", "Change"],
      course: "change-evm",
    },
  ]
},
{
  filter: ["🔽",["Cycle en V","V-Model"]],
  name: ["Cycle en V", "V-Model"],
  isNew: false,
  icon: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 3l6 14 3-7 6-7\"></path><path d=\"M9 17h12\" stroke-dasharray=\"2 2\" opacity=\"0.5\"></path></svg>",
  cards: [
    {
      icon: "<path d=\"M4 4l8 16 8-16\"></path>",
      title: ["Cycle en V : Principe", "V-Model: Principle"],
      question: ["Quel est le principe fondamental du Cycle en V liant la conception et les tests ?", "What is the fundamental principle of the V-Model linking design and testing?"],
      heading: ["La validation symétrique", "Symmetrical validation"],
      paragraphs: [["Le principe est que <strong>toute phase de conception (branche descendante) est associée à une phase de validation (branche ascendante)</strong> de niveau équivalent.", "The principle is that <strong>every design phase (left, descending side) is paired with a validation phase (right, ascending side)</strong> at the same level."], ["On prépare les scénarios de tests dès l'écriture des spécifications.", "Test scenarios are prepared as soon as the specifications are written."]],
      tags: [["Symétrie", "Symmetry"], "Validation"],
      course: "vmodel",
    },
    {
      icon: "<line x1=\"12\" y1=\"5\" x2=\"12\" y2=\"19\"></line><polyline points=\"19 12 12 19 5 12\"></polyline>",
      title: ["Cycle en V : Descente", "V-Model: Way Down"],
      question: ["Citez, dans l'ordre, les étapes de la phase de conception (branche descendante).", "List, in order, the steps of the design phase (descending side)."],
      heading: ["La Phase Descendante", "The Descending Phase"],
      paragraphs: [["Du plus global au plus technique :", "From the broadest to the most technical:"]],
      items: [
        ["<strong>1. Expression des besoins :</strong> (Cahier des charges)", "<strong>1. Requirements gathering:</strong> (Requirements document)"],
        ["<strong>2. Spécifications :</strong> (Fonctionnalités)", "<strong>2. Specifications:</strong> (Features)"],
        ["<strong>3. Conception Architecturale :</strong> (Composants)", "<strong>3. Architectural Design:</strong> (Components)"],
        ["<strong>4. Conception Détaillée :</strong> (Algorithmique locale)", "<strong>4. Detailed Design:</strong> (Local algorithms)"]
      ],
      tags: [["Conception", "Design"], "Build"],
      course: "vmodel",
    },
    {
      icon: "<line x1=\"12\" y1=\"19\" x2=\"12\" y2=\"5\"></line><polyline points=\"5 12 12 5 19 12\"></polyline>",
      title: ["Cycle en V : Montée", "V-Model: Way Up"],
      question: ["À quelle étape de la conception correspondent les \"Tests d'Intégration\" lors de la remontée ?", "Which design step do \"Integration Tests\" correspond to on the way back up?"],
      heading: ["Les Tests d'Intégration", "Integration Tests"],
      paragraphs: [["Ils vérifient que les modules communiquent entre eux. Ils valident donc la <strong>Conception Architecturale</strong>.", "They check that the modules communicate with each other. They therefore validate the <strong>Architectural Design</strong>."]],
      items: [
        ["Unitaires ➔ Conception détaillée", "Unit ➔ Detailed design"],
        ["<strong>Intégration ➔ Architecture</strong>", "<strong>Integration ➔ Architecture</strong>"],
        ["Système (Validation) ➔ Spécifications", "System (Validation) ➔ Specifications"],
        ["Recette (UAT) ➔ Besoins", "Acceptance (UAT) ➔ Requirements"]
      ],
      tags: ["Tests", ["Intégration", "Integration"]],
      course: "vmodel",
    },
  ]
},
{
  filter: ["🛡️","ITIL 4 & ITSM"],
  name: "ITIL 4 (ITSM)",
  isNew: false,
  icon: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z\"></path></svg>",
  cards: [
    {
      icon: "<circle cx=\"12\" cy=\"12\" r=\"10\"></circle><path d=\"M12 8v4l3 3\"></path>",
      title: ["ITIL : Le SVS", "ITIL: The SVS"],
      question: ["Que signifie SVS dans ITIL 4 et quel est son rôle principal ?", "What does SVS stand for in ITIL 4 and what is its main role?"],
      heading: ["Le Service Value System", "The Service Value System"],
      paragraphs: [["SVS signifie <strong>Système de Valeur des Services</strong>.", "SVS stands for <strong>Service Value System</strong>."], ["Il montre comment les composantes de l'organisation fonctionnent ensemble. Il prend en entrée une <strong>Opportunité/Demande</strong> et la transforme en <strong>Valeur</strong>.", "It shows how the components of the organization work together. It takes an <strong>Opportunity/Demand</strong> as input and turns it into <strong>Value</strong>."]],
      tags: [["Valeur", "Value"], "SVS"],
      course: "itil",
    },
    {
      icon: "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" ry=\"2\"></rect><line x1=\"12\" y1=\"3\" x2=\"12\" y2=\"21\"></line><line x1=\"3\" y1=\"12\" x2=\"21\" y2=\"12\"></line>",
      title: ["ITIL : Les 4 Dimensions", "ITIL: The 4 Dimensions"],
      question: ["Quelles sont les 4 dimensions de la gestion des services selon ITIL 4 ?", "What are the 4 dimensions of service management according to ITIL 4?"],
      heading: ["Les 4 Dimensions", "The 4 Dimensions"],
      paragraphs: [["Pour fournir un service efficace, il faut équilibrer :", "To deliver an effective service, you need to balance:"]],
      items: [
        ["<strong>1. Organisations et Personnes</strong>", "<strong>1. Organizations and People</strong>"],
        ["<strong>2. Informations et Technologies</strong>", "<strong>2. Information and Technology</strong>"],
        ["<strong>3. Partenaires et Fournisseurs</strong>", "<strong>3. Partners and Suppliers</strong>"],
        ["<strong>4. Flux de valeur et Processus</strong>", "<strong>4. Value Streams and Processes</strong>"]
      ],
      tags: [["Holistique", "Holistic"], ["Équilibre", "Balance"]],
      course: "itil",
    },
    {
      icon: "<path d=\"M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z\"></path>",
      title: ["ITIL : Principes Directeurs", "ITIL: Guiding Principles"],
      question: ["Citez au moins 3 des 7 principes directeurs (Guiding Principles) d'ITIL 4.", "Name at least 3 of the 7 Guiding Principles of ITIL 4."],
      heading: ["Les Principes Directeurs", "The Guiding Principles"],
      paragraphs: [["Ce sont les recommandations universelles de conduite :", "These are universal recommendations for conduct:"]],
      items: [
        ["<strong>Privilégier la valeur</strong>", "<strong>Focus on value</strong>"],
        ["Commencer là où on est", "Start where you are"],
        ["Progresser itérativement avec feedback", "Progress iteratively with feedback"],
        ["Collaborer et promouvoir la visibilité", "Collaborate and promote visibility"],
        ["Penser et travailler de façon holistique", "Think and work holistically"],
        ["Rester simple et pratique", "Keep it simple and practical"],
        ["Optimiser et automatiser", "Optimize and automate"]
      ],
      tags: ["Mindset", "Guides"],
      course: "itil",
    },
    {
      icon: "<circle cx=\"12\" cy=\"12\" r=\"3\"></circle><path d=\"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z\"></path>",
      title: ["ITIL : Incidents, Problèmes &amp; Changements", "ITIL: Incidents, Problems &amp; Changes"],
      question: ["Quelle différence fondamentale distingue la gestion des Incidents de celle des Problèmes dans ITIL 4 ?", "What fundamental difference separates Incident Management from Problem Management in ITIL 4?"],
      heading: ["Stabilité &amp; Évolution Maîtrisée", "Stability &amp; Controlled Change"],
      paragraphs: [["Trois pratiques opérationnelles complémentaires :", "Three complementary operational practices:"]],
      items: [
        ["<strong>Incidents :</strong> Rétablir le service au plus vite (contourner si besoin, priorité Impact × Urgence).", "<strong>Incidents:</strong> Restore service as fast as possible (use a workaround if needed; priority = Impact × Urgency)."],
        ["<strong>Problèmes :</strong> Identifier la cause racine (RCA) et documenter les erreurs connues (KEDB).", "<strong>Problems:</strong> Identify the root cause (RCA) and document known errors (KEDB)."],
        ["<strong>Changements (CAB) :</strong> Évaluer les risques (Standard, Normal, Urgent / ECAB).", "<strong>Changes (CAB):</strong> Assess risks (Standard, Normal, Emergency / ECAB)."]
      ],
      tags: ["RCA", "KEDB", "CAB"],
      course: "itil",
    },
  ]
},
{
  filter: ["🌊",["Waterfall & Hybride","Waterfall & Hybrid"]],
  name: ["Waterfall, Approche Hybride &amp; Ordonnancement", "Waterfall, Hybrid Approach &amp; Scheduling"],
  isNew: false,
  icon: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 4h4v4h4v4h4v4h4\"></path></svg>",
  cards: [
    {
      icon: "<path d=\"M4 4h4v4h4v4h4v4h4\"></path>",
      title: ["Waterfall : Concept", "Waterfall: Concept"],
      question: ["Quelle est la règle d'or d'enchaînement des tâches dans la méthode Waterfall ?", "What is the golden rule for sequencing tasks in the Waterfall method?"],
      heading: ["Le Séquentiel Strict", "Strictly Sequential"],
      paragraphs: [["Dans la méthode en cascade, <strong>une phase ne peut commencer que lorsque la phase précédente est totalement achevée et validée</strong>.", "In the Waterfall method, <strong>a phase can only start once the previous phase is fully completed and approved</strong>."], ["Il n'y a (théoriquement) aucun chevauchement ni retour en arrière possible sans procédure complexe de gestion du changement.", "There is (in theory) no overlap and no going back without a complex change management procedure."]],
      tags: [["Séquentiel", "Sequential"], ["Rigide", "Rigid"]],
      course: "waterfall",
    },
    {
      icon: "<path d=\"M12 2v20 M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6\"></path>",
      title: ["Waterfall : Les 5 Phases", "Waterfall: The 5 Phases"],
      question: ["Quelles sont les 5 phases canoniques de la méthode Waterfall ?", "What are the 5 canonical phases of the Waterfall method?"],
      heading: ["Les 5 phases Waterfall", "The 5 Waterfall phases"],
      paragraphs: [["Les étapes fondatrices (version classique, inspirée du modèle de Royce) :", "The founding steps (classic version, inspired by Royce's model):"]],
      items: [
        ["<strong>1. Requirements :</strong> Fixer les exigences.", "<strong>1. Requirements:</strong> Lock down the requirements."],
        ["<strong>2. Design :</strong> Conception technique.", "<strong>2. Design:</strong> Technical design."],
        ["<strong>3. Implementation :</strong> Développement/Codage.", "<strong>3. Implementation:</strong> Development/Coding."],
        ["<strong>4. Verification :</strong> Tests.", "<strong>4. Verification:</strong> Testing."],
        ["<strong>5. Maintenance :</strong> Déploiement et suivi.", "<strong>5. Maintenance:</strong> Deployment and follow-up."]
      ],
      tags: [["Étapes", "Steps"], ["Classique", "Classic"]],
      course: "waterfall",
    },
    {
      icon: "<path d=\"M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z\"></path><line x1=\"12\" y1=\"9\" x2=\"12\" y2=\"13\"></line><line x1=\"12\" y1=\"17\" x2=\"12.01\" y2=\"17\"></line>",
      title: ["Waterfall : Limites", "Waterfall: Limitations"],
      question: ["Quel est le principal défaut de la méthode Waterfall face aux méthodes Agiles ?", "What is the main drawback of the Waterfall method compared with Agile methods?"],
      heading: ["L'Effet Tunnel", "The Tunnel Effect"],
      paragraphs: [["Le principal défaut est le <strong>manque de flexibilité et l'effet tunnel</strong>.", "The main drawback is the <strong>lack of flexibility and the tunnel effect</strong>."], ["Le client ne voit le logiciel fonctionnel qu'à la toute fin du projet. Si le besoin a changé entre-temps, il est extrêmement coûteux de faire un retour en arrière.", "The customer only sees working software at the very end of the project. If the need has changed in the meantime, going back is extremely costly."]],
      tags: [["Effet Tunnel", "Tunnel Effect"], ["Risque Client", "Customer Risk"]],
      course: "waterfall",
    },
    {
      icon: "<path d=\"M2 12h4l3-7 6 14 3-7h4\"></path>",
      title: ["Approche Hybride (Water-Scrum-Fall)", "Hybrid Approach (Water-Scrum-Fall)"],
      question: ["Comment s'articulent les phases prédictives et agiles dans un pilotage hybride Water-Scrum-Fall ?", "How do predictive and agile phases fit together in hybrid Water-Scrum-Fall management?"],
      heading: ["Gouvernance Macro &amp; Vagues Agiles", "Macro Governance &amp; Agile Waves"],
      paragraphs: [["Concilie les exigences budgétaires des COPIL avec la souplesse d'exécution terrain :", "Reconciles steering committee budget requirements with flexible execution in the field:"]],
      items: [
        ["<strong>Amont (Water) :</strong> Business Case, budget annuel et jalons validés.", "<strong>Upstream (Water):</strong> Business Case, annual budget and approved milestones."],
        ["<strong>Cœur (Scrum/Kanban) :</strong> Pilotes IT, ambassadeurs et déploiement par vagues.", "<strong>Core (Scrum/Kanban):</strong> IT pilots, champions and wave-based rollout."],
        ["<strong>Aval (Fall) :</strong> Bascule finale, passage en MCO et clôture.", "<strong>Downstream (Fall):</strong> Final cutover, handover to operations and closure."]
      ],
      tags: [["Hybride", "Hybrid"], ["COPIL", "SteerCo"], ["Vagues", "Waves"]],
      course: "hybrid-pert",
    },
    {
      icon: "<circle cx=\"5\" cy=\"12\" r=\"2.5\"></circle><circle cx=\"12\" cy=\"5\" r=\"2.5\"></circle><circle cx=\"12\" cy=\"19\" r=\"2.5\"></circle><circle cx=\"19\" cy=\"12\" r=\"2.5\"></circle><line x1=\"7\" y1=\"10.5\" x2=\"10\" y2=\"7\"></line><line x1=\"14\" y1=\"7\" x2=\"17\" y2=\"10.5\"></line><line x1=\"7\" y1=\"13.5\" x2=\"10\" y2=\"17\" stroke-dasharray=\"2 2\"></line><line x1=\"14\" y1=\"17\" x2=\"17\" y2=\"13.5\" stroke-dasharray=\"2 2\"></line>",
      title: ["PERT &amp; Chemin Critique (CPM)", "PERT &amp; Critical Path (CPM)"],
      question: ["Qu'est-ce que le chemin critique (CPM) et quels sont les deux leviers pour réduire sa durée ?", "What is the critical path (CPM) and what are the two levers to shorten its duration?"],
      heading: ["Ordonnancement &amp; Marges", "Scheduling &amp; Float"],
      paragraphs: [["Modélisation des dépendances (FD, DD, FF) pour sécuriser la date de fin :", "Modeling dependencies (FS, SS, FF) to secure the end date:"]],
      items: [
        ["<strong>Chemin critique :</strong> Séquence la plus longue à <strong>marge totale nulle (0 j)</strong>.", "<strong>Critical path:</strong> Longest sequence with <strong>zero total float (0 d)</strong>."],
        ["<strong>Fast-tracking :</strong> Paralléliser des tâches initialement séquentielles.", "<strong>Fast-tracking:</strong> Running originally sequential tasks in parallel."],
        ["<strong>Crashing :</strong> Ajouter des ressources ciblées sur les tâches critiques.", "<strong>Crashing:</strong> Adding targeted resources to critical tasks."]
      ],
      tags: ["CPM", "PERT", "Cutover"],
      course: "hybrid-pert",
    },
  ]
},
{
  filter: ["👑","PRINCE2"],
  name: ["Méthodologie PRINCE2", "PRINCE2 Methodology"],
  isNew: false,
  icon: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2 20h20 M5 20l2-12 3 4 2-6 2 6 3-4 2 12\"></path></svg>",
  cards: [
    {
      icon: "<path d=\"M2 20h20 M5 20l2-12 3 4 2-6 2 6 3-4 2 12\"></path>",
      title: ["PRINCE2 : Concept", "PRINCE2: Concept"],
      question: ["Que signifie l'acronyme PRINCE2 ?", "What does the acronym PRINCE2 stand for?"],
      heading: "PRojects IN Controlled Environments",
      paragraphs: [["C'est une méthode de gestion de projet structurée qui se concentre sur l'organisation, la gestion et le contrôle du projet.", "It is a structured project management method that focuses on the organization, management and control of the project."], ["Contrairement aux méthodes Agiles (centrées sur l'équipe) ou PMI (centrées sur le chef de projet), PRINCE2 définit un environnement hautement structuré où la direction (Board) prend les décisions majeures.", "Unlike Agile methods (team-centered) or PMI (project manager-centered), PRINCE2 defines a highly structured environment where the Project Board makes the major decisions."]],
      tags: [["Contrôlé", "Controlled"], ["Gouvernance", "Governance"]],
      course: "prince2",
    },
    {
      icon: "<rect x=\"3\" y=\"11\" width=\"18\" height=\"11\" rx=\"2\" ry=\"2\"></rect><path d=\"M7 11V7a5 5 0 0 1 10 0v4\"></path>",
      title: ["PRINCE2 : Focus", "PRINCE2: Focus"],
      question: ["Sur quel document de justification PRINCE2 met-il un focus constant du début à la fin du projet ?", "Which justification document does PRINCE2 keep a constant focus on from the start to the end of the project?"],
      heading: ["Le Business Case", "The Business Case"],
      paragraphs: [["PRINCE2 exige une <strong>Justification Commerciale Continue</strong>.", "PRINCE2 requires <strong>Continued Business Justification</strong>."], ["Le Business Case (pourquoi on fait le projet, ses coûts et bénéfices) n'est pas seulement créé au début : il est mis à jour et vérifié à chaque fin de phase. Si le projet n'est plus viable, il doit être arrêté.", "The Business Case (why the project is being done, its costs and benefits) is not just created at the start: it is updated and checked at the end of each stage. If the project is no longer viable, it must be stopped."]],
      tags: ["Business Case", ["Viabilité", "Viability"]],
      course: "prince2",
    },
    {
      icon: "<path d=\"M12 2L2 22h20L12 2z\"></path>",
      title: ["PRINCE2 : Principes", "PRINCE2: Principles"],
      question: ["Citez 3 des 7 principes directeurs obligatoires pour qu'un projet soit considéré comme conforme à PRINCE2.", "Name 3 of the 7 principles that are mandatory for a project to be considered PRINCE2-compliant."],
      heading: ["Les Principes PRINCE2", "The PRINCE2 Principles"],
      paragraphs: [["Ils sont obligatoires :", "They are mandatory:"]],
      items: [
        ["Justification commerciale continue.", "Continued business justification."],
        ["Leçons tirées de l'expérience.", "Learn from experience."],
        ["Rôles et responsabilités définis.", "Defined roles and responsibilities."],
        ["Management par séquences.", "Manage by stages."],
        ["<strong>Management par exception</strong> (délégation avec des tolérances).", "<strong>Manage by exception</strong> (delegation with tolerances)."],
        ["Focalisation sur le produit.", "Focus on products."],
        ["Adaptation à l'environnement du projet.", "Tailor to suit the project environment."]
      ],
      tags: [["Principes", "Principles"], "Exception"],
      course: "prince2",
    },
    {
      icon: "<polyline points=\"9 11 12 14 22 4\"></polyline><path d=\"M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11\"></path>",
      title: ["PRINCE2 : Les 7 Processus", "PRINCE2: The 7 Processes"],
      question: ["Quel document de référence (contrat projet) est produit lors du processus « Initialiser le projet (IP) » ?", "Which baseline document (the project's contract) is produced during the \"Initiating a Project (IP)\" process?"],
      heading: ["Cycle de Vie &amp; PID", "Lifecycle &amp; PID"],
      paragraphs: [["Chaîne des 7 processus structurant chaque séquence :", "Chain of the 7 processes structuring each stage:"]],
      items: [
        ["<strong>Élaborer (SU) &amp; Diriger (DP) :</strong> Cadrage et décisions du Project Board.", "<strong>Starting Up (SU) &amp; Directing (DP):</strong> Project framing and Project Board decisions."],
        ["<strong>Initialiser (IP) :</strong> Rédaction du <strong>PID</strong> (Documentation d'Initialisation).", "<strong>Initiating (IP):</strong> Writing the <strong>PID</strong> (Project Initiation Documentation)."],
        ["<strong>Contrôler (CS) &amp; Livrer (MP) :</strong> Exécution par lots de travaux.", "<strong>Controlling (CS) &amp; Delivering (MP):</strong> Execution through Work Packages."],
        ["<strong>Limite de séquence (SB) &amp; Clore (CP) :</strong> Go/No-Go et bilan.", "<strong>Stage Boundary (SB) &amp; Closing (CP):</strong> Go/No-Go and review."]
      ],
      tags: ["PID", ["Séquences", "Stages"], "Go / No-Go"],
      course: "prince2",
    },
  ]
},
{
  filter: ["☁️","Cloud & DevOps"],
  name: ["Cloud, DevOps &amp; Cybersécurité", "Cloud, DevOps &amp; Cybersecurity"],
  isNew: true,
  icon: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z\"></path></svg>",
  cards: [
    {
      icon: "<path d=\"M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.74-8z\"></path>",
      title: ["DevOps &amp; Pipelines CI/CD", "DevOps &amp; CI/CD Pipelines"],
      question: ["Que signifie l'acronyme CALMS en DevOps et comment l'Infrastructure as Code (IaC) sécurise-t-elle les déploiements ?", "What does the acronym CALMS stand for in DevOps, and how does Infrastructure as Code (IaC) make deployments safer?"],
      heading: ["Culture CALMS &amp; Automatisation", "CALMS Culture &amp; Automation"],
      paragraphs: [["Unifie le développement (Dev) et l'exploitation (Ops) pour livrer plus vite et sans dérive :", "Unites development (Dev) and operations (Ops) to deliver faster and without drift:"]],
      items: [
        ["<strong>CALMS :</strong> Culture, Automation, Lean, Measurement, Sharing.", "<strong>CALMS:</strong> Culture, Automation, Lean, Measurement, Sharing."],
        ["<strong>CI/CD :</strong> Build, tests et déploiements automatisés reproductibles.", "<strong>CI/CD:</strong> Reproducible automated builds, tests and deployments."],
        ["<strong>IaC (Terraform, Ansible) :</strong> Supprime le <em>configuration drift</em> manuel.", "<strong>IaC (Terraform, Ansible):</strong> Eliminates manual <em>configuration drift</em>."],
        ["<strong>Métriques DORA :</strong> Fréquence, Lead Time, MTTR, taux d'échec.", "<strong>DORA Metrics:</strong> Frequency, Lead Time, MTTR, failure rate."]
      ],
      tags: ["CI/CD", "IaC", "DORA"],
      course: "cloud-cyber",
    },
    {
      icon: "<path d=\"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z\"></path><line x1=\"12\" y1=\"11\" x2=\"12\" y2=\"17\"></line><path d=\"M9.5 13.5h5\"></path>",
      title: ["Cloud Hybride &amp; FinOps", "Hybrid Cloud &amp; FinOps"],
      question: ["Quelles sont les 3 phases itératives du cycle FinOps pour maîtriser les coûts Cloud (OPEX) ?", "What are the 3 iterative phases of the FinOps cycle for controlling Cloud costs (OPEX)?"],
      heading: ["Architecture &amp; Gouvernance FinOps", "FinOps Architecture &amp; Governance"],
      paragraphs: [["Pilote l'hybridation On-Premise / Cloud et transforme la valeur financière :", "Steers the On-Premise / Cloud hybrid setup and transforms financial value:"]],
      items: [
        ["<strong>Cycle FinOps :</strong> 1. Informer (tagging) → 2. Optimiser (rightsizing) → 3. Opérer.", "<strong>FinOps Cycle:</strong> 1. Inform (tagging) → 2. Optimize (rightsizing) → 3. Operate."],
        ["<strong>Stratégie 6R :</strong> Rehost (Lift &amp; Shift), Replatform, Refactor, Replace...", "<strong>6R Strategy:</strong> Rehost (Lift &amp; Shift), Replatform, Refactor, Replace..."],
        ["<strong>Responsabilité partagée :</strong> IaaS, PaaS, SaaS &amp; Landing Zone.", "<strong>Shared responsibility:</strong> IaaS, PaaS, SaaS &amp; Landing Zone."]
      ],
      tags: ["FinOps", ["Hybride", "Hybrid"], "CAPEX/OPEX"],
      course: "cloud-cyber",
    },
    {
      icon: "<rect x=\"3\" y=\"11\" width=\"18\" height=\"11\" rx=\"2\"></rect><path d=\"M7 11V7a5 5 0 0 1 10 0v4\"></path><circle cx=\"12\" cy=\"16\" r=\"1\"></circle>",
      title: ["Architecture Zero Trust", "Zero Trust Architecture"],
      question: ["Quels sont les 3 principes fondateurs de l'architecture de cybersécurité Zero Trust ?", "What are the 3 founding principles of the Zero Trust cybersecurity architecture?"],
      heading: ["« Ne jamais faire confiance, toujours vérifier »", "\"Never trust, always verify\""],
      paragraphs: [["Remplace le périmètre réseau traditionnel par un contrôle dynamique continu :", "Replaces the traditional network perimeter with continuous dynamic control:"]],
      items: [
        ["<strong>3 Principes :</strong> Vérifier explicitement, Moindre privilège, Présumer la compromission.", "<strong>3 Principles:</strong> Verify explicitly, Least privilege, Assume breach."],
        ["<strong>Identité &amp; Poste :</strong> MFA, SSO, Accès Conditionnel, conformité MDM/Intune.", "<strong>Identity &amp; Device:</strong> MFA, SSO, Conditional Access, MDM/Intune compliance."],
        ["<strong>Conformité :</strong> Micro-segmentation, PAM/JIT, ISO 27001 &amp; NIS2.", "<strong>Compliance:</strong> Micro-segmentation, PAM/JIT, ISO 27001 &amp; NIS2."]
      ],
      tags: ["Zero Trust", "MFA / IAM", "NIS2"],
      course: "cloud-cyber",
    },
    {
      icon: "<rect x=\"2\" y=\"3\" width=\"20\" height=\"8\" rx=\"2\"></rect><rect x=\"2\" y=\"13\" width=\"20\" height=\"8\" rx=\"2\"></rect><line x1=\"6\" y1=\"7\" x2=\"6.01\" y2=\"7\"></line><line x1=\"6\" y1=\"17\" x2=\"6.01\" y2=\"17\"></line>",
      title: ["MCO / MCS &amp; Résilience (PRA/PCA)", "Operations, Security Upkeep &amp; Resilience (DRP/BCP)"],
      question: ["Quelle différence distingue le RPO du RTO lors d'un sinistre majeur (PRA) ?", "What is the difference between RPO and RTO in a major disaster (DRP)?"],
      heading: ["Continuité &amp; Maintien Opérationnel", "Continuity &amp; Operational Maintenance"],
      paragraphs: [["Garantit la disponibilité, la sécurité et la reprise des infrastructures critiques :", "Guarantees the availability, security and recovery of critical infrastructure:"]],
      items: [
        ["<strong>RPO :</strong> Perte de données maximale admissible (fraîcheur sauvegarde).", "<strong>RPO:</strong> Maximum acceptable data loss (backup freshness)."],
        ["<strong>RTO :</strong> Durée maximale d'interruption tolérable avant remise en service.", "<strong>RTO:</strong> Maximum tolerable outage before service is restored."],
        ["<strong>Règle 3-2-1-1-0 :</strong> 3 copies, 2 supports, 1 hors site, 1 immuable, 0 erreur.", "<strong>3-2-1-1-0 Rule:</strong> 3 copies, 2 media, 1 off-site, 1 immutable, 0 errors."],
        ["<strong>Engagements :</strong> Alignement SLA (client) ↔ OLA (interne) ↔ UC (fournisseurs).", "<strong>Commitments:</strong> Alignment of SLA (customer) ↔ OLA (internal) ↔ UC (suppliers)."]
      ],
      tags: ["RPO / RTO", ["PRA / PCA", "DRP / BCP"], ["MCO / MCS", "O&amp;M / SecOps"]],
      course: "cloud-cyber",
    },
  ]
},
{
  filter: ["🧭",["Posture","PM Mindset"]],
  name: ["Posture du Chef de Projet", "Project Manager Mindset"],
  isNew: true,
  icon: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"7\" r=\"4\"></circle><path d=\"M5.5 21a6.5 6.5 0 0 1 13 0\"></path></svg>",
  cards: [
    {
      icon: "<circle cx=\"9\" cy=\"8\" r=\"3\"></circle><circle cx=\"17\" cy=\"10\" r=\"2\"></circle><path d=\"M3 20a6 6 0 0 1 12 0M15 20a4 4 0 0 1 6-3\"></path>",
      title: ["Parties Prenantes", "Stakeholders"],
      question: ["Comment priorisez-vous vos parties prenantes et adaptez-vous votre communication à chacune ?", "How do you prioritize your stakeholders and adapt your communication to each of them?"],
      heading: ["Cartographie Pouvoir / Intérêt", "Power / Interest Mapping"],
      paragraphs: [["Identifier tôt qui influence le projet évite les blocages tardifs :", "Identifying early who influences the project prevents late roadblocks:"]],
      items: [
        ["<strong>Pouvoir fort, intérêt fort :</strong> gérer de près (sponsor, métier clé).", "<strong>High power, high interest:</strong> manage closely (sponsor, key business owners)."],
        ["<strong>Pouvoir fort, intérêt faible :</strong> satisfaire, sans noyer de détails.", "<strong>High power, low interest:</strong> keep satisfied without drowning them in detail."],
        ["<strong>Pouvoir faible, intérêt fort :</strong> tenir informé (utilisateurs, support).", "<strong>Low power, high interest:</strong> keep informed (users, support)."],
        ["<strong>Pouvoir faible, intérêt faible :</strong> surveiller.", "<strong>Low power, low interest:</strong> monitor."]
      ],
      tags: ["Mendelow", "RACI", "Communication"],
      course: "posture",
    },
    {
      icon: "<path d=\"M12 3v18M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0zM8 21h8\"></path>",
      title: ["COPIL &amp; Arbitrage", "SteerCo &amp; Trade-offs"],
      question: ["Que doit contenir un dossier d'arbitrage pour que le COPIL décide en séance ?", "What must a decision paper contain so that the SteerCo can decide during the meeting?"],
      heading: ["Faire décider, pas seulement informer", "Drive decisions, not just updates"],
      paragraphs: [["Le COPIL sert à trancher ce que l'équipe projet ne peut pas résoudre seule :", "The SteerCo settles what the project team cannot resolve alone:"]],
      items: [
        ["<strong>Le problème :</strong> en une phrase, avec son impact chiffré.", "<strong>The problem:</strong> in one sentence, with its quantified impact."],
        ["<strong>Les options :</strong> 2 ou 3 scénarios (coût, délai, risque).", "<strong>The options:</strong> 2 or 3 scenarios (cost, time, risk)."],
        ["<strong>La recommandation :</strong> votre choix, argumenté.", "<strong>The recommendation:</strong> your choice, with its rationale."],
        ["<strong>La date butoir :</strong> ce que coûte l'absence de décision.", "<strong>The deadline:</strong> what not deciding will cost."]
      ],
      tags: [["COPIL", "SteerCo"], ["COPROJ", "Project committee"], ["Décision", "Decision"]],
      course: "posture",
    },
    {
      icon: "<path d=\"M12 21s-7-4.5-7-11a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 6.5-7 11-7 11z\"></path>",
      title: ["Leadership au Service de l'Équipe", "Servant Leadership"],
      question: ["Comment mobiliser une équipe projet sur laquelle vous n'avez aucune autorité hiérarchique ?", "How do you mobilize a project team over which you have no line authority?"],
      heading: ["Leadership d'influence", "Leading by influence"],
      paragraphs: [["En organisation matricielle, l'adhésion compte plus que le statut :", "In a matrix organization, buy-in matters more than status:"]],
      items: [
        ["<strong>Donner du sens :</strong> relier chaque lot à un bénéfice métier.", "<strong>Give meaning:</strong> link each work package to a business benefit."],
        ["<strong>Lever les obstacles :</strong> protéger l'équipe des interruptions.", "<strong>Remove obstacles:</strong> shield the team from interruptions."],
        ["<strong>Feedback SBI :</strong> Situation, Comportement, Impact.", "<strong>SBI feedback:</strong> Situation, Behavior, Impact."],
        ["<strong>Reconnaître :</strong> créditer publiquement les contributions.", "<strong>Recognize:</strong> credit contributions publicly."]
      ],
      tags: ["Servant Leader", "SBI", ["Matriciel", "Matrix"]],
      course: "posture",
    },
    {
      icon: "<path d=\"M4 5h10v8H8l-4 3zM16 9h4v10l-3-2h-6v-2\"></path>",
      title: ["Gestion des Conflits", "Conflict Management"],
      question: ["Quels sont les 5 modes de gestion des conflits du modèle Thomas-Kilmann ?", "What are the 5 conflict-handling modes of the Thomas-Kilmann model?"],
      heading: ["Modèle Thomas-Kilmann", "Thomas-Kilmann model"],
      paragraphs: [["Aucun mode n'est bon partout : on choisit selon l'enjeu et la relation.", "No mode fits every case: choose according to the stakes and the relationship."]],
      items: [
        ["<strong>Collaborer :</strong> chercher une solution gagnant-gagnant.", "<strong>Collaborating:</strong> look for a win-win solution."],
        ["<strong>Compromettre :</strong> chacun cède une partie.", "<strong>Compromising:</strong> each side gives something up."],
        ["<strong>Imposer :</strong> urgence ou sécurité en jeu.", "<strong>Competing:</strong> when urgency or security is at stake."],
        ["<strong>Accommoder ou éviter :</strong> enjeu mineur ou besoin de recul.", "<strong>Accommodating or avoiding:</strong> minor issue or need for a cooling-off period."]
      ],
      tags: [["Négociation", "Negotiation"], ["Médiation", "Mediation"], ["Posture", "Mindset"]],
      course: "posture",
    },
    {
      icon: "<path d=\"M12 3 2 20h20zM12 10v4M12 17h.01\"></path>",
      title: ["Gestion de Crise", "Crisis Management"],
      question: ["Une mise en production échoue un vendredi soir : quelles sont vos premières actions ?", "A production go-live fails on a Friday evening: what are your first actions?"],
      heading: ["Garder le contrôle sous pression", "Staying in control under pressure"],
      paragraphs: [["Rétablir le service d'abord, analyser ensuite :", "Restore service first, analyze afterwards:"]],
      items: [
        ["<strong>Qualifier :</strong> qui est touché, quel impact, quelle évolution.", "<strong>Assess:</strong> who is affected, what impact, how it is evolving."],
        ["<strong>Décider :</strong> rollback selon les critères fixés avant la bascule.", "<strong>Decide:</strong> roll back according to criteria set before the cutover."],
        ["<strong>Communiquer :</strong> points réguliers, faits établis, prochaine échéance.", "<strong>Communicate:</strong> regular updates, established facts, time of the next one."],
        ["<strong>Apprendre :</strong> retour d'expérience sans recherche de coupable.", "<strong>Learn:</strong> blameless post-mortem."]
      ],
      tags: ["Rollback", ["Cellule de crise", "Crisis unit"], ["REX", "Post-mortem"]],
      course: "posture",
    },
  ]
},
{
  filter: ["🤖",["IA & AIOps","AI & AIOps"]],
  name: ["IA &amp; AIOps", "AI &amp; AIOps"],
  isNew: true,
  icon: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"5\" y=\"5\" width=\"14\" height=\"14\" rx=\"2\"></rect><path d=\"M9 9h6v6H9zM9 1v4M15 1v4M9 19v4M15 19v4M1 9h4M1 15h4M19 9h4M19 15h4\"></path></svg>",
  cards: [
    {
      icon: "<path d=\"M4 4h16v12H9l-5 4zM8 9h8M8 12h5\"></path>",
      title: ["IA Générative &amp; LLM", "Generative AI &amp; LLMs"],
      question: ["Qu'est-ce qu'un LLM et pourquoi peut-il « halluciner » ?", "What is an LLM and why can it “hallucinate”?"],
      heading: ["Comprendre avant de déployer", "Understand before you deploy"],
      paragraphs: [["Un grand modèle de langage prédit la suite la plus probable d'un texte :", "A large language model predicts the most likely continuation of a text:"]],
      items: [
        ["<strong>Tokens :</strong> fragments de texte, base du calcul et du coût.", "<strong>Tokens:</strong> pieces of text, the basis of computation and cost."],
        ["<strong>Fenêtre de contexte :</strong> volume lu en une fois.", "<strong>Context window:</strong> how much it can read at once."],
        ["<strong>Hallucination :</strong> réponse plausible mais fausse.", "<strong>Hallucination:</strong> a plausible but false answer."],
        ["<strong>Parades :</strong> sources fournies, évaluation, relecture humaine.", "<strong>Safeguards:</strong> supplied sources, evaluation, human review."]
      ],
      tags: ["LLM", "Tokens", "Prompt"],
      course: "ia",
    },
    {
      icon: "<path d=\"M6 2h8l4 4v6M6 2v18h6M14 2v4h4\"></path><circle cx=\"16\" cy=\"17\" r=\"3\"></circle><path d=\"M18.5 19.5 21 22\"></path>",
      title: ["RAG : l'IA sur vos Documents", "RAG: AI on Your Documents"],
      question: ["À quoi sert le RAG et en quoi diffère-t-il du fine-tuning ?", "What is RAG for and how does it differ from fine-tuning?"],
      heading: "Retrieval-Augmented Generation",
      paragraphs: [["Le modèle répond à partir d'extraits retrouvés dans vos sources :", "The model answers from passages retrieved from your sources:"]],
      items: [
        ["<strong>Indexer :</strong> découper les documents et calculer des <em>embeddings</em>.", "<strong>Index:</strong> split documents and compute <em>embeddings</em>."],
        ["<strong>Retrouver :</strong> sélectionner les passages proches de la question.", "<strong>Retrieve:</strong> select the passages closest to the question."],
        ["<strong>Générer :</strong> répondre en citant les sources.", "<strong>Generate:</strong> answer while citing the sources."],
        ["<strong>Fine-tuning :</strong> ajuste le comportement, pas la base de connaissances à jour.", "<strong>Fine-tuning:</strong> adjusts behavior; it does not keep knowledge up to date."]
      ],
      tags: ["Embeddings", ["Base vectorielle", "Vector DB"], "Sources"],
      course: "ia",
    },
    {
      icon: "<rect x=\"5\" y=\"8\" width=\"14\" height=\"11\" rx=\"3\"></rect><path d=\"M12 4v4M9 13h.01M15 13h.01M2 13h3M19 13h3\"></path><circle cx=\"12\" cy=\"3\" r=\"1\"></circle>",
      title: ["Agents IA", "AI Agents"],
      question: ["Qu'est-ce qui distingue un agent IA d'un chatbot, et comment l'encadrer ?", "What sets an AI agent apart from a chatbot, and how do you keep it under control?"],
      heading: ["De la réponse à l'action", "From answering to acting"],
      paragraphs: [["Un agent enchaîne des étapes et utilise des outils pour atteindre un objectif :", "An agent chains steps and uses tools to reach a goal:"]],
      items: [
        ["<strong>Outils :</strong> API, scripts, connecteurs (ex. protocole MCP).", "<strong>Tools:</strong> APIs, scripts, connectors (e.g. the MCP protocol)."],
        ["<strong>Moindre privilège :</strong> des droits limités et dédiés.", "<strong>Least privilege:</strong> limited, dedicated permissions."],
        ["<strong>Humain dans la boucle :</strong> validation des actions sensibles.", "<strong>Human in the loop:</strong> approval of sensitive actions."],
        ["<strong>Risque clé :</strong> l'injection de prompt via un contenu piégé.", "<strong>Key risk:</strong> prompt injection through booby-trapped content."]
      ],
      tags: ["Agents", "MCP", ["Traçabilité", "Traceability"]],
      course: "ia",
    },
    {
      icon: "<path d=\"M3 12h4l3-8 4 16 3-8h4\"></path>",
      title: "AIOps",
      question: ["Quels problèmes d'exploitation l'AIOps cherche-t-il à résoudre ?", "Which operational problems does AIOps aim to solve?"],
      heading: ["L'IA au service du RUN", "AI supporting IT operations"],
      paragraphs: [["Exploiter métriques, journaux et traces pour agir plus vite :", "Use metrics, logs and traces to act faster:"]],
      items: [
        ["<strong>Corrélation :</strong> regrouper les alertes d'une même cause.", "<strong>Correlation:</strong> group alerts sharing the same cause."],
        ["<strong>Détection d'anomalies :</strong> repérer un écart avant la panne.", "<strong>Anomaly detection:</strong> spot a deviation before the outage."],
        ["<strong>Remédiation :</strong> runbooks automatisés et supervisés.", "<strong>Remediation:</strong> automated, supervised runbooks."],
        ["<strong>Mesure :</strong> bruit d'alertes, MTTD, MTTR.", "<strong>Measurement:</strong> alert noise, MTTD, MTTR."]
      ],
      tags: [["Observabilité", "Observability"], "MTTR", "Runbook"],
      course: "ia",
    },
    {
      icon: "<path d=\"M12 3 2 21h20zM7 13h10M5 17h14\"></path>",
      title: ["AI Act Européen", "EU AI Act"],
      question: ["Quels sont les 4 niveaux de risque de l'AI Act ?", "What are the 4 risk levels of the AI Act?"],
      heading: ["Une approche par le risque", "A risk-based approach"],
      paragraphs: [["Plus le système présente de risques, plus les obligations sont lourdes :", "The riskier the system, the heavier the obligations:"]],
      items: [
        ["<strong>Inacceptable :</strong> interdit (ex. notation sociale).", "<strong>Unacceptable:</strong> banned (e.g. social scoring)."],
        ["<strong>Haut risque :</strong> annexe III à partir du 2 décembre 2027.", "<strong>High risk:</strong> Annex III from 2 December 2027."],
        ["<strong>Transparence :</strong> signaler chatbots et deepfakes (août 2026).", "<strong>Transparency:</strong> disclose chatbots and deepfakes (August 2026)."],
        ["<strong>Minimal :</strong> pas d'obligation spécifique.", "<strong>Minimal:</strong> no specific obligation."]
      ],
      tags: ["AI Act", ["Conformité", "Compliance"], ["Gouvernance IA", "AI Governance"]],
      course: "ia",
    },
  ]
},
{
  filter: ["🔐",["Cyber & Conformité","Cyber & Compliance"]],
  name: ["Cybersécurité &amp; Conformité", "Cybersecurity &amp; Compliance"],
  isNew: true,
  icon: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z\"></path></svg>",
  cards: [
    {
      icon: "<path d=\"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM8.5 12l2.5 2.5 4.5-5\"></path>",
      title: ["Directive NIS2", "NIS2 Directive"],
      question: ["Qui est concerné par NIS2 et quels sont les délais de notification d'un incident important ?", "Who is in scope of NIS2 and what are the deadlines for reporting a significant incident?"],
      heading: ["Élever le niveau de cybersécurité", "Raising the cybersecurity baseline"],
      paragraphs: [["Elle vise les entités « essentielles » et « importantes » de 18 secteurs :", "It targets “essential” and “important” entities across 18 sectors:"]],
      items: [
        ["<strong>Alerte précoce :</strong> sous 24 heures.", "<strong>Early warning:</strong> within 24 hours."],
        ["<strong>Notification :</strong> sous 72 heures.", "<strong>Notification:</strong> within 72 hours."],
        ["<strong>Rapport final :</strong> sous un mois après la notification.", "<strong>Final report:</strong> within one month of the notification."],
        ["<strong>France :</strong> loi promulguée le 23 décembre 2026 ; suivre les décrets.", "<strong>France:</strong> law enacted on 23 December 2026; watch for the decrees."]
      ],
      tags: ["NIS2", "ANSSI", ["Loi Résilience", "Resilience Act"]],
      course: "conformite",
    },
    {
      icon: "<path d=\"M3 10 12 3l9 7M5 10v9M10 10v9M14 10v9M19 10v9M3 21h18\"></path>",
      title: ["Règlement DORA", "DORA Regulation"],
      question: ["Quels sont les 5 piliers du règlement DORA ?", "What are the 5 pillars of the DORA regulation?"],
      heading: ["Résilience numérique de la finance", "Digital resilience in finance"],
      paragraphs: [["Applicable depuis le 17 janvier 2025 (à ne pas confondre avec les métriques DORA) :", "Applicable since 17 January 2025 (not to be confused with the DORA metrics):"]],
      items: [
        ["<strong>Risques TIC :</strong> gouvernance et maîtrise.", "<strong>ICT risk:</strong> governance and management."],
        ["<strong>Incidents :</strong> classification et déclaration.", "<strong>Incidents:</strong> classification and reporting."],
        ["<strong>Tests de résilience :</strong> dont tests d'intrusion avancés (TLPT).", "<strong>Resilience testing:</strong> including threat-led penetration testing (TLPT)."],
        ["<strong>Prestataires TIC</strong> et <strong>partage d'informations</strong> sur les menaces.", "<strong>ICT third parties</strong> and threat <strong>information sharing</strong>."]
      ],
      tags: ["DORA", ["Banque", "Banking"], ["Tiers TIC", "ICT third parties"]],
      course: "conformite",
    },
    {
      icon: "<rect x=\"5\" y=\"11\" width=\"14\" height=\"10\" rx=\"2\"></rect><path d=\"M8 11V7a4 4 0 0 1 8 0v4M12 15v2\"></path>",
      title: ["RGPD &amp; Projets IT", "GDPR in IT Projects"],
      question: ["Qu'exigent le « privacy by design » et la violation de données dans un projet IT ?", "What do “privacy by design” and data breaches require in an IT project?"],
      heading: ["Protéger les données dès la conception", "Data protection by design"],
      paragraphs: [["La conformité se prépare au cadrage, pas à la recette :", "Compliance is prepared at scoping time, not at acceptance:"]],
      items: [
        ["<strong>Minimisation :</strong> ne collecter que le nécessaire.", "<strong>Minimization:</strong> collect only what is necessary."],
        ["<strong>AIPD :</strong> analyse d'impact si le risque est élevé.", "<strong>DPIA:</strong> impact assessment when the risk is high."],
        ["<strong>Violation :</strong> notifier la CNIL sous 72 heures, sauf risque improbable.", "<strong>Breach:</strong> notify the authority (CNIL) within 72 hours, unless risk is unlikely."],
        ["<strong>Personnes :</strong> les informer si le risque est élevé.", "<strong>Individuals:</strong> inform them when the risk is high."]
      ],
      tags: [["RGPD", "GDPR"], ["AIPD", "DPIA"], "DPO"],
      course: "conformite",
    },
    {
      icon: "<circle cx=\"12\" cy=\"9\" r=\"6\"></circle><path d=\"M9 14l-2 8 5-3 5 3-2-8M9.5 9l2 2 3.5-4\"></path>",
      title: "ISO/IEC 27001",
      question: ["Que certifie l'ISO 27001 et comment sont organisées ses mesures de sécurité ?", "What does ISO 27001 certify and how are its security controls organized?"],
      heading: ["Un système de management (SMSI)", "A management system (ISMS)"],
      paragraphs: [["La version 2022 propose 93 mesures en annexe A, choisies selon les risques :", "The 2022 version lists 93 controls in Annex A, selected according to risk:"]],
      items: [
        ["<strong>Organisationnelles :</strong> 37 mesures.", "<strong>Organizational:</strong> 37 controls."],
        ["<strong>Personnes :</strong> 8 mesures.", "<strong>People:</strong> 8 controls."],
        ["<strong>Physiques :</strong> 14 mesures.", "<strong>Physical:</strong> 14 controls."],
        ["<strong>Technologiques :</strong> 34 mesures.", "<strong>Technological:</strong> 34 controls."]
      ],
      tags: [["SMSI", "ISMS"], "Audit", "PDCA"],
      course: "conformite",
    },
    {
      icon: "<circle cx=\"11\" cy=\"11\" r=\"7\"></circle><path d=\"M16 16l5 5M8 11h6M11 8v6\"></path>",
      title: "EBIOS Risk Manager",
      question: ["Citez les 5 ateliers de la méthode EBIOS Risk Manager.", "Name the 5 workshops of the EBIOS Risk Manager method."],
      heading: ["La méthode d'analyse de l'ANSSI", "ANSSI's risk analysis method"],
      paragraphs: [["Des enjeux métiers jusqu'au plan de traitement :", "From business stakes to the treatment plan:"]],
      items: [
        ["<strong>1 et 2 :</strong> cadrage et socle de sécurité, puis sources de risque.", "<strong>1 and 2:</strong> scope and security baseline, then risk origins."],
        ["<strong>3 :</strong> scénarios stratégiques (écosystème).", "<strong>3:</strong> strategic scenarios (ecosystem)."],
        ["<strong>4 :</strong> scénarios opérationnels (modes d'attaque).", "<strong>4:</strong> operational scenarios (attack paths)."],
        ["<strong>5 :</strong> traitement du risque et risques résiduels.", "<strong>5:</strong> risk treatment and residual risks."]
      ],
      tags: ["EBIOS RM", "ANSSI", ["Risques", "Risks"]],
      course: "conformite",
    },
  ]
},
{
  filter: ["💻",["M365 & Poste de travail","M365 & Workplace"]],
  name: ["Poste de Travail &amp; M365", "Workplace &amp; M365"],
  isNew: true,
  icon: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"2\"></rect><path d=\"M2 20h20\"></path></svg>",
  cards: [
    {
      icon: "<rect x=\"7\" y=\"2\" width=\"10\" height=\"20\" rx=\"2\"></rect><path d=\"M11 18h2\"></path>",
      title: "Microsoft Intune",
      question: ["Quelle différence entre gérer un appareil (MDM) et protéger uniquement les applications (MAM) ?", "What is the difference between managing a device (MDM) and protecting only the apps (MAM)?"],
      heading: ["Gestion moderne des terminaux", "Modern endpoint management"],
      paragraphs: [["Intune administre postes et mobiles depuis le cloud :", "Intune manages computers and mobile devices from the cloud:"]],
      items: [
        ["<strong>MDM :</strong> l'appareil est enrôlé, configuré et effaçable.", "<strong>MDM:</strong> the device is enrolled, configured and can be wiped."],
        ["<strong>MAM :</strong> seules les données des applications pro sont protégées (BYOD).", "<strong>MAM:</strong> only work app data is protected (BYOD)."],
        ["<strong>Conformité :</strong> chiffrement, version d'OS, code de verrouillage.", "<strong>Compliance:</strong> encryption, OS version, screen lock."],
        ["<strong>Déploiement :</strong> applications et mises à jour par anneaux.", "<strong>Deployment:</strong> apps and updates in rings."]
      ],
      tags: ["MDM", "MAM", "BYOD"],
      course: "workplace",
    },
    {
      icon: "<path d=\"M5 15c-2 2-2 6-2 6s4 0 6-2M9 15l-3-3c2-6 8-9 15-9 0 7-3 13-9 15zM15 9h.01\"></path>",
      title: "Windows Autopilot",
      question: ["Comment Autopilot change-t-il la préparation d'un poste neuf ?", "How does Autopilot change the way a new computer is prepared?"],
      heading: ["Le poste prêt sans masterisation", "Ready to work without imaging"],
      paragraphs: [["Le matériel peut aller directement du fournisseur à l'utilisateur :", "Hardware can go straight from the supplier to the user:"]],
      items: [
        ["<strong>Inscription :</strong> l'appareil est rattaché à l'organisation.", "<strong>Registration:</strong> the device is tied to the organization."],
        ["<strong>Connexion :</strong> l'utilisateur s'identifie au premier démarrage.", "<strong>Sign-in:</strong> the user authenticates at first boot."],
        ["<strong>Configuration :</strong> Intune applique politiques et applications.", "<strong>Configuration:</strong> Intune applies policies and apps."],
        ["<strong>Réemploi :</strong> réinitialisation sans reconstruire d'image.", "<strong>Reuse:</strong> reset without rebuilding an image."]
      ],
      tags: ["Autopilot", "Zero Touch", "Entra ID"],
      course: "workplace",
    },
    {
      icon: "<path d=\"M12 11v4a6 6 0 0 1-1 3M8 20c1-2 1-4 1-9a3 3 0 0 1 6 0v3M5 17c.5-2 .5-4 .5-6a6.500 6.5 0 0 1 13 0c0 3 0 5-.5 7\"></path>",
      title: "Windows Hello for Business",
      question: ["Pourquoi Windows Hello est-il plus sûr qu'un mot de passe ?", "Why is Windows Hello safer than a password?"],
      heading: ["Authentification sans mot de passe", "Passwordless authentication"],
      paragraphs: [["Une clé liée à l'appareil, déverrouillée par un geste local :", "A key bound to the device, unlocked by a local gesture:"]],
      items: [
        ["<strong>Clé asymétrique :</strong> la clé privée reste protégée sur le poste (TPM).", "<strong>Asymmetric key:</strong> the private key stays protected on the device (TPM)."],
        ["<strong>Biométrie ou PIN :</strong> ils ne circulent pas sur le réseau.", "<strong>Biometrics or PIN:</strong> they never travel over the network."],
        ["<strong>Anti-hameçonnage :</strong> aucun secret à saisir sur un faux site.", "<strong>Phishing-resistant:</strong> no secret to type into a fake site."],
        ["<strong>Déploiement :</strong> pilote, vagues, secours prévu.", "<strong>Rollout:</strong> pilot, waves, a fallback planned."]
      ],
      tags: ["Passwordless", "TPM", "FIDO2"],
      course: "workplace",
    },
    {
      icon: "<rect x=\"5\" y=\"11\" width=\"14\" height=\"10\" rx=\"2\"></rect><path d=\"M8 11V8a4 4 0 0 1 8 0M10 16l1.500 1.500 3-3\"></path>",
      title: ["Accès Conditionnel", "Conditional Access"],
      question: ["Sur quels signaux l'accès conditionnel s'appuie-t-il pour décider ?", "Which signals does Conditional Access use to make its decision?"],
      heading: ["Le moteur de décision Zero Trust", "The Zero Trust decision engine"],
      paragraphs: [["Dans Microsoft Entra ID : « si ces conditions, alors ces contrôles » :", "In Microsoft Entra ID: “if these conditions, then these controls”:"]],
      items: [
        ["<strong>Signaux :</strong> utilisateur, application, appareil, lieu, risque.", "<strong>Signals:</strong> user, app, device, location, risk."],
        ["<strong>Décision :</strong> autoriser, exiger MFA ou appareil conforme, bloquer.", "<strong>Decision:</strong> allow, require MFA or a compliant device, block."],
        ["<strong>Prudence :</strong> tester en mode rapport seul avant d'appliquer.", "<strong>Caution:</strong> test in report-only mode before enforcing."],
        ["<strong>Secours :</strong> comptes d'urgence surveillés.", "<strong>Fallback:</strong> monitored emergency access accounts."]
      ],
      tags: ["Entra ID", "MFA", "Zero Trust"],
      course: "workplace",
    },
    {
      icon: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"></rect><path d=\"M3 7l9 6 9-6\"></path>",
      title: ["Migration vers Exchange Online", "Migrating to Exchange Online"],
      question: ["Quelles sont les principales méthodes de migration vers Exchange Online ?", "What are the main methods for migrating to Exchange Online?"],
      heading: ["Bascule, hybride ou progressive", "Cutover, hybrid or phased"],
      paragraphs: [["Le choix dépend du volume, de la coexistence souhaitée et de la source :", "The choice depends on volume, the coexistence needed and the source:"]],
      items: [
        ["<strong>Cutover :</strong> tout en une fois, pour les petits périmètres.", "<strong>Cutover:</strong> everything at once, for small scopes."],
        ["<strong>Hybride :</strong> coexistence et déplacements par vagues.", "<strong>Hybrid:</strong> coexistence and moves in waves."],
        ["<strong>IMAP :</strong> depuis une messagerie non Exchange (courriels seuls).", "<strong>IMAP:</strong> from a non-Exchange system (email only)."],
        ["<strong>À préparer :</strong> annuaire, DNS, flux SMTP, communication.", "<strong>To prepare:</strong> directory, DNS, SMTP flows, communication."]
      ],
      tags: ["Exchange", ["Hybride", "Hybrid"], ["Vagues", "Waves"]],
      course: "workplace",
    },
  ]
},
{
  filter: ["💶",["FinOps & Achats","FinOps & Procurement"]],
  name: ["FinOps &amp; Achats IT", "FinOps &amp; IT Procurement"],
  isNew: true,
  icon: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9\"></circle><path d=\"M15 9a4 4 0 1 0 0 6M7 11h6M7 13.500h5\"></path></svg>",
  cards: [
    {
      icon: "<path d=\"M4 20V10M10 20V4M16 20v-7M2 20h20\"></path>",
      title: "CAPEX &amp; OPEX",
      question: ["Quelle différence entre CAPEX et OPEX, et qu'est-ce que le Cloud change ?", "What is the difference between CAPEX and OPEX, and what does the cloud change?"],
      heading: ["Deux natures de dépense", "Two kinds of spending"],
      paragraphs: [["La distinction pèse sur le budget et la décision d'investir :", "The distinction shapes the budget and the investment decision:"]],
      items: [
        ["<strong>CAPEX :</strong> investissement amorti sur plusieurs années.", "<strong>CAPEX:</strong> investment depreciated over several years."],
        ["<strong>OPEX :</strong> charge de fonctionnement de l'exercice.", "<strong>OPEX:</strong> operating expense of the current year."],
        ["<strong>Cloud :</strong> souvent de l'OPEX, variable avec l'usage.", "<strong>Cloud:</strong> usually OPEX, varying with usage."],
        ["<strong>Réflexe :</strong> valider le traitement avec la finance.", "<strong>Good habit:</strong> confirm the accounting treatment with finance."]
      ],
      tags: ["CAPEX", "OPEX", "Budget"],
      course: "finops",
    },
    {
      icon: "<circle cx=\"12\" cy=\"12\" r=\"9\"></circle><path d=\"M12 3v9l6 6\"></path>",
      title: ["Coût Total de Possession", "Total Cost of Ownership"],
      question: ["Que faut-il inclure dans un TCO au-delà du prix d'achat ?", "What should a TCO include beyond the purchase price?"],
      heading: ["Comparer sur toute la durée de vie", "Compare over the whole lifecycle"],
      paragraphs: [["Le moins cher à l'achat n'est pas toujours le moins cher à l'usage :", "The cheapest to buy is not always the cheapest to run:"]],
      items: [
        ["<strong>Acquisition :</strong> matériel, licences, intégration.", "<strong>Acquisition:</strong> hardware, licences, integration."],
        ["<strong>Exploitation :</strong> support, maintenance, énergie, équipes.", "<strong>Operation:</strong> support, maintenance, energy, staff."],
        ["<strong>Transition :</strong> migration, formation, double run.", "<strong>Transition:</strong> migration, training, dual running."],
        ["<strong>Sortie :</strong> réversibilité et décommissionnement.", "<strong>Exit:</strong> reversibility and decommissioning."]
      ],
      tags: ["TCO", "ROI", ["Cycle de vie", "Lifecycle"]],
      course: "finops",
    },
    {
      icon: "<path d=\"M6 2h8l4 4v16H6zM14 2v4h4M9 12h6M9 16h6\"></path>",
      title: ["Appels d'Offres", "Tendering"],
      question: ["Quelle différence entre RFI, RFP et RFQ ?", "What is the difference between an RFI, an RFP and an RFQ?"],
      heading: ["Du besoin au contrat", "From need to contract"],
      paragraphs: [["Trois consultations pour trois niveaux de maturité :", "Three requests for three levels of maturity:"]],
      items: [
        ["<strong>RFI :</strong> explorer le marché.", "<strong>RFI:</strong> explore the market."],
        ["<strong>RFP :</strong> demander une solution à un besoin décrit.", "<strong>RFP:</strong> ask for a solution to a described need."],
        ["<strong>RFQ :</strong> demander un prix sur un besoin figé.", "<strong>RFQ:</strong> ask for a price on a fixed need."],
        ["<strong>Notation :</strong> grille et pondération fixées avant réception.", "<strong>Scoring:</strong> criteria and weights set before bids arrive."]
      ],
      tags: ["RFI", "RFP", "RFQ"],
      course: "finops",
    },
    {
      icon: "<path d=\"M4 4h16v16H4zM8 12l3 3 5-6\"></path>",
      title: ["Contrats &amp; SLA", "Contracts &amp; SLAs"],
      question: ["Quelles clauses vérifiez-vous avant de signer avec un prestataire IT ?", "Which clauses do you check before signing with an IT supplier?"],
      heading: ["Sécuriser la relation fournisseur", "Securing the supplier relationship"],
      paragraphs: [["Un bon contrat prévoit aussi ce qui se passe quand cela va mal :", "A good contract also covers what happens when things go wrong:"]],
      items: [
        ["<strong>Niveaux de service :</strong> indicateurs, mesure, pénalités.", "<strong>Service levels:</strong> metrics, measurement, penalties."],
        ["<strong>Sécurité :</strong> notification d'incident et droit d'audit.", "<strong>Security:</strong> incident notification and audit rights."],
        ["<strong>Données :</strong> localisation, propriété, restitution.", "<strong>Data:</strong> location, ownership, return."],
        ["<strong>Réversibilité :</strong> délais, formats, assistance.", "<strong>Exit plan:</strong> timelines, formats, assistance."]
      ],
      tags: ["SLA", ["Pénalités", "Penalties"], ["Réversibilité", "Reversibility"]],
      course: "finops",
    },
    {
      icon: "<path d=\"M3 7l6 6 4-4 8 8M15 17h6v-6\"></path>",
      title: ["Optimiser la Facture Cloud", "Cutting the Cloud Bill"],
      question: ["Citez quatre leviers pour réduire une facture Cloud sans dégrader le service.", "Name four levers to reduce a cloud bill without degrading the service."],
      heading: ["Les leviers d'optimisation", "Optimization levers"],
      paragraphs: [["On agit d'abord sur l'usage, puis sur le tarif :", "Act on usage first, then on the rate:"]],
      items: [
        ["<strong>Supprimer :</strong> ressources orphelines ou oubliées.", "<strong>Remove:</strong> orphaned or forgotten resources."],
        ["<strong>Planifier :</strong> arrêter le hors production la nuit et le week-end.", "<strong>Schedule:</strong> stop non-production at night and weekends."],
        ["<strong>Ajuster :</strong> dimensionner selon l'usage réel.", "<strong>Rightsize:</strong> size according to actual usage."],
        ["<strong>S'engager :</strong> réservations sur les charges stables.", "<strong>Commit:</strong> reservations for steady workloads."]
      ],
      tags: ["Rightsizing", ["Réservations", "Reservations"], "Tagging"],
      course: "finops",
    },
  ]
},
{
  filter: ["📡",["SRE & Observabilité","SRE & Observability"]],
  name: ["SRE &amp; Observabilité", "SRE &amp; Observability"],
  isNew: true,
  icon: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 12h4l3-8 4 16 3-8h4\"></path></svg>",
  cards: [
    {
      icon: "<circle cx=\"12\" cy=\"12\" r=\"9\"></circle><circle cx=\"12\" cy=\"12\" r=\"5\"></circle><circle cx=\"12\" cy=\"12\" r=\"1\"></circle>",
      title: "SLI, SLO &amp; SLA",
      question: ["Quelle différence entre SLI, SLO et SLA ?", "What is the difference between an SLI, an SLO and an SLA?"],
      heading: ["Mesurer, viser, s'engager", "Measure, target, commit"],
      paragraphs: [["Trois notions à ne pas confondre :", "Three notions not to be confused:"]],
      items: [
        ["<strong>SLI :</strong> la mesure (ex. taux de requêtes réussies).", "<strong>SLI:</strong> the measurement (e.g. request success rate)."],
        ["<strong>SLO :</strong> l'objectif interne (ex. 99,9 % sur 30 jours).", "<strong>SLO:</strong> the internal target (e.g. 99.9% over 30 days)."],
        ["<strong>SLA :</strong> l'engagement contractuel, avec conséquences.", "<strong>SLA:</strong> the contractual commitment, with consequences."],
        ["<strong>Règle :</strong> un SLO plus strict que le SLA laisse une marge.", "<strong>Rule:</strong> an SLO stricter than the SLA leaves a margin."]
      ],
      tags: ["SLI", "SLO", "SLA"],
      course: "sre",
    },
    {
      icon: "<path d=\"M6 3h12M6 21h12M8 3c0 6 8 6 8 9s-8 3-8 9M16 3c0 6-8 6-8 9s8 3 8 9\"></path>",
      title: ["Budget d'Erreur", "Error Budget"],
      question: ["Que permet le budget d'erreur et combien vaut-il pour un SLO de 99,9 % ?", "What is the error budget for, and how much is it with a 99.9% SLO?"],
      heading: ["Arbitrer vitesse et fiabilité", "Balancing speed and reliability"],
      paragraphs: [["C'est la part d'échec tolérée : 100 % moins le SLO.", "It is the tolerated share of failure: 100% minus the SLO."]],
      items: [
        ["<strong>99,9 % sur 30 jours :</strong> environ 43 minutes.", "<strong>99.9% over 30 days:</strong> about 43 minutes."],
        ["<strong>99,99 % sur 30 jours :</strong> environ 4 minutes.", "<strong>99.99% over 30 days:</strong> about 4 minutes."],
        ["<strong>Budget disponible :</strong> on peut livrer des changements.", "<strong>Budget left:</strong> changes can be shipped."],
        ["<strong>Budget épuisé :</strong> priorité à la fiabilité.", "<strong>Budget spent:</strong> reliability comes first."]
      ],
      tags: ["Error Budget", "SLO", "Release"],
      course: "sre",
    },
    {
      icon: "<path d=\"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z\"></path><circle cx=\"12\" cy=\"12\" r=\"3\"></circle>",
      title: ["Les Trois Piliers", "The Three Pillars"],
      question: ["Quelle différence entre supervision et observabilité ?", "What is the difference between monitoring and observability?"],
      heading: ["Métriques, journaux, traces", "Metrics, logs, traces"],
      paragraphs: [["La supervision signale un symptôme connu ; l'observabilité aide à comprendre l'imprévu :", "Monitoring flags a known symptom; observability helps explain the unexpected:"]],
      items: [
        ["<strong>Métriques :</strong> des chiffres dans le temps.", "<strong>Metrics:</strong> numbers over time."],
        ["<strong>Journaux :</strong> des événements détaillés et horodatés.", "<strong>Logs:</strong> detailed, time-stamped events."],
        ["<strong>Traces :</strong> le parcours d'une requête entre services.", "<strong>Traces:</strong> the path of a request across services."],
        ["<strong>Standard :</strong> OpenTelemetry pour les collecter.", "<strong>Standard:</strong> OpenTelemetry to collect them."]
      ],
      tags: ["OpenTelemetry", "Logs", "APM"],
      course: "sre",
    },
    {
      icon: "<path d=\"M4 18a8 8 0 1 1 16 0zM12 18l4-6\"></path>",
      title: ["Les 4 Signaux d'Or", "The 4 Golden Signals"],
      question: ["Quels sont les 4 signaux d'or à surveiller sur un service ?", "What are the 4 golden signals to watch on a service?"],
      heading: ["Le tableau de bord essentiel", "The essential dashboard"],
      paragraphs: [["Issus des pratiques SRE de Google :", "Drawn from Google's SRE practices:"]],
      items: [
        ["<strong>Latence :</strong> temps de réponse.", "<strong>Latency:</strong> response time."],
        ["<strong>Trafic :</strong> volume de demandes.", "<strong>Traffic:</strong> volume of demand."],
        ["<strong>Erreurs :</strong> part des requêtes en échec.", "<strong>Errors:</strong> share of failed requests."],
        ["<strong>Saturation :</strong> proximité des limites de capacité.", "<strong>Saturation:</strong> how close to capacity limits."]
      ],
      tags: [["Latence", "Latency"], "Saturation", "Alerting"],
      course: "sre",
    },
    {
      icon: "<path d=\"M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5\"></path>",
      title: ["Toil &amp; Post-mortem", "Toil &amp; Post-mortems"],
      question: ["Qu'appelle-t-on le « toil » et comment le réduire ?", "What is “toil” and how do you reduce it?"],
      heading: ["Apprendre et automatiser", "Learn and automate"],
      paragraphs: [["Le toil est le travail manuel, répétitif, sans valeur durable :", "Toil is manual, repetitive work with no lasting value:"]],
      items: [
        ["<strong>Mesurer :</strong> Google vise moins de 50 % du temps des SRE.", "<strong>Measure:</strong> Google aims for under 50% of SRE time."],
        ["<strong>Automatiser :</strong> les tâches fréquentes d'abord.", "<strong>Automate:</strong> frequent tasks first."],
        ["<strong>Post-mortem :</strong> sans reproche, centré sur le système.", "<strong>Post-mortem:</strong> blameless, focused on the system."],
        ["<strong>Suivi :</strong> chaque action a un responsable et une date.", "<strong>Follow-up:</strong> every action has an owner and a date."]
      ],
      tags: ["Toil", ["Automatisation", "Automation"], "Post-mortem"],
      course: "sre",
    },
  ]
},
];
