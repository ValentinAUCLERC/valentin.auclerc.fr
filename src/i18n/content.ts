// Tout le contenu éditorial du site, en FR et en EN.
// Règle : rien d'inventé. Ce qui n'est pas confirmé par Valentin est marqué TODO.

export type Lang = 'fr' | 'en';

export const site = {
  name: 'Valentin Auclerc',
  email: 'valentin@auclerc.fr',
  github: 'https://github.com/ValentinAUCLERC',
  linkedin: 'https://www.linkedin.com/in/valentinauclerc',
  echody: 'https://www.echody.app',
  monEventsoft: {
    play: 'https://play.google.com/store/apps/details?id=com.intrapole.eventsoft',
    appStore: 'https://apps.apple.com/fr/app/eventsoft/id6747716734',
  },
};

const mcp = [
  { label: 'atera-mcp', href: 'https://github.com/ValentinAUCLERC/atera-mcp' },
  { label: 'screenconnect-mcp', href: 'https://github.com/ValentinAUCLERC/screenconnect-mcp' },
  { label: 'ipaidthat-mcp', href: 'https://github.com/ValentinAUCLERC/ipaidthat-mcp' },
];

const fr = {
  lang: 'fr',
  meta: {
    title: 'Valentin Auclerc · Ingénieur logiciel & fondateur d’Echody',
    description:
      'Ingénieur logiciel, PHP depuis 2008, directeur technique adjoint chez Intrapole / EventSoft et fondateur d’Echody, le carnet de voyage à partager.',
  },
  nav: { projects: 'Projets', skills: 'Savoir-faire', path: 'Parcours', contact: 'Contact', switch: 'EN', switchHref: '/en/' },
  hero: {
    hello: 'Bonjour 👋 moi c’est Valentin.',
    line1: 'Ingénieur.',
    line2: 'Fondateur.',
    sub: 'PHP depuis 2008, en pro depuis 2017. Directeur technique adjoint chez Intrapole / EventSoft, et depuis 2026, ma propre startup : Echody.',
    chips: ['PHP · Symfony', 'TypeScript · React', 'DevOps', 'Direction technique', 'IA · Claude'],
  },
  projects: {
    echody: {
      kicker: 'Ma startup · accès anticipé',
      title: 'Echody',
      text: 'Le carnet de voyage à partager, à deux ou entre amis. Chaque souvenir, chaque photo, chaque étape à sa place, sur une carte.',
      detail: 'Conçu, développé et opéré en solo, avec Claude comme équipe d’ingénierie.',
      stack: ['Symfony 8', 'API Platform', 'React 19', 'Capacitor'],
      cta: 'Découvrir Echody',
    },
    mes: {
      kicker: 'Produit & tech · EventSoft',
      title: 'Mon EventSoft',
      text: 'L’app des vacataires de l’événementiel : planning, disponibilités, émargement, contrats. Une seule app pour tous leurs employeurs.',
      detail: 'Je l’ai conçue et je la pilote, du produit à la mise en prod.',
      stack: ['iOS', 'Android', '1 k+ téléchargements'],
      cta: 'Voir sur Google Play',
    },
  },
  skills: {
    title: 'Ce que je sais faire',
    items: [
      { t: 'Back-end PHP', d: 'PHP depuis le collège, en pro depuis 2017 : de l’applicatif legacy à Symfony 8 et API Platform. Du code qui tient en production, et un profiler maison pour savoir pourquoi il rame.' },
      { t: 'Web & mobile', d: 'TypeScript, React et Node côté front comme côté serveur, Capacitor pour les apps iOS et Android.' },
      { t: 'DevOps & infra', d: 'Docker, CI/CD GitHub Actions, Proxmox, auto-hébergement. J’aime que ce que je livre tourne tout seul.' },
      { t: 'IA appliquée', d: 'Agents de développement au quotidien, serveurs MCP, intégrations LLM, bridge Symfony AI pour Mistral.' },
      { t: 'Produit & équipe', d: 'Directeur technique adjoint, Product Owner (CSPO), habitué à faire avancer une équipe de devs en Scrum, et 4 ans mentor Product Manager chez OpenClassrooms.' },
    ],
  },
  oss: {
    title: 'Projets perso & open source',
    featured: [
      { t: 'Remote', d: 'Streaming de bureau et de jeu fait maison, à la Parsec : encodage matériel, QUIC, traversée de NAT, jusqu’à quatre personnes sur le même PC. Serveur Windows, client Windows et Mac. Un projet d’apprentissage, utilisé au quotidien.', tag: 'Rust', status: 'Site en ligne', href: 'https://remote.valentin.auclerc.fr', img: '/images/remote-fr.webp', h: 750, alt: 'Site de Remote : « Ton PC, ailleurs. 8 ms plus tard. » et la fenêtre de l’app avec la liste des ordinateurs' },
      { t: 'Atlas', d: 'Interface web multi-appareils pour mon agent IA auto-hébergé : conversations, revue de PR, consoles SSH et coffre de secrets.', tag: 'TypeScript · React', status: 'Usage perso', img: '/images/atlas.webp', h: 750, alt: 'Atlas : liste des conversations et réponse de l’agent avec tableau et commande' },
      { t: 'Bǐjì 笔记', d: 'Prise de notes pour mes cours de chinois, au clavier et au stylet : saisie pinyin, tons en couleur, enregistrement du cours, hors ligne.', tag: 'JavaScript', status: 'Site en ligne', href: 'https://biji.valentin.auclerc.fr/', img: '/images/biji.webp', h: 750, alt: 'Bǐjì : un cours avec le pinyin au-dessus des caractères et un tableau de vocabulaire' },
    ] as { t: string; d: string; tag: string; status: string; href?: string; img: string; h: number; alt: string }[],
    items: [
      { t: 'Cendre', d: 'Profiler PHP auto-hébergé : call graph, requêtes SQL, timeline, comparaison avant/après et budgets de performance qui font échouer la CI.', tag: 'PHP · Symfony', status: 'MVP en cours' },
      { t: 'Serveurs MCP', d: 'Pour brancher un agent IA sur des outils métier : supervision et tickets (Atera), prise en main à distance (ScreenConnect), factures et compta (iPaidThat). Lecture seule par défaut, publiés sur npm.', tag: 'TypeScript', status: 'Open source', links: mcp },
      { t: 'cao', d: 'Caisse à outils : compose son environnement local à partir de workspaces cloisonnés, secrets chiffrés compris.', tag: 'Go', status: 'Open source', href: 'https://github.com/ValentinAUCLERC/cao' },
      { t: 'Symfony AI × Mistral', d: 'Bridge Symfony AI pour l’API Mistral Conversations.', tag: 'PHP', status: 'Open source', href: 'https://github.com/ValentinAUCLERC/BridgeMistalConversation' },
    ] as { t: string; d: string; tag: string; status: string; href?: string; links?: { label: string; href: string }[] }[],
  },
  path: {
    title: 'Parcours',
    items: [
      { y: '2026 →', t: 'Fondateur · Echody', d: 'Ma startup, développée sous mon EIRL.' },
      {
        y: '2024 →',
        t: 'Directeur technique adjoint · Intrapole / EventSoft',
        d: 'Chez l’éditeur d’EventSoft, le logiciel de gestion du personnel de l’événementiel.',
        bullets: [
          { k: 'Produit', d: 'je conçois et pilote Mon EventSoft (iOS / Android) de bout en bout, et je fais évoluer le cœur PHP d’EventSoft et son API.' },
          { k: 'Infra & run', d: 'production sur Kubernetes et Docker, CI/CD GitHub Actions et runners self-hosted, qualité de code et supervision.' },
          { k: 'IA & outillage', d: 'hub IA interne, serveurs MCP, automatisations GitHub et YouTrack (déploiement par branche, releases).' },
        ],
      },
      { y: '2021 – 2024', t: 'Chef de projet & Product Owner · Intrapole / EventSoft', d: 'Product Owner en mission chez un client d’EventSoft.' },
      { y: '2021 – 2025', t: 'Mentor Product Manager · OpenClassrooms', d: 'En indépendant : accompagnement d’étudiants de la formation Product Manager, des récits utilisateurs à la planification de sprints.' },
      { y: '2017 – 2021', t: 'Administrateur SI & Product Owner · Groupe Partnaire', d: 'Orléans. Product Owner d’une équipe Scrum : analyse des besoins utilisateurs, espace personnel Partnaire. Arrivé en stage, chargé de mission SI.' },
    ] as { y: string; t: string; d: string; bullets?: { k: string; d: string }[] }[],
  },
  contact: {
    title: 'On en parle ?',
    text: 'Un projet, un poste, une question sur Echody : le plus simple, c’est un e-mail.',
  },
  footer: { legal: 'Mentions légales', legalHref: '/mentions-legales/', rights: 'Valentin Auclerc EIRL' },
};

const en: typeof fr = {
  lang: 'en',
  meta: {
    title: 'Valentin Auclerc · Software engineer & founder of Echody',
    description:
      'Software engineer writing PHP since 2008, deputy CTO at Intrapole / EventSoft and founder of Echody, the travel journal you share.',
  },
  nav: { projects: 'Projects', skills: 'Skills', path: 'Experience', contact: 'Contact', switch: 'FR', switchHref: '/' },
  hero: {
    hello: 'Hi 👋 I’m Valentin.',
    line1: 'Engineer.',
    line2: 'Founder.',
    sub: 'PHP since 2008, professionally since 2017. Deputy CTO at Intrapole / EventSoft, and since 2026, my own startup: Echody.',
    chips: ['PHP · Symfony', 'TypeScript · React', 'DevOps', 'Tech leadership', 'AI · Claude'],
  },
  projects: {
    echody: {
      kicker: 'My startup · early access',
      title: 'Echody',
      text: 'The travel journal you share, as a couple or with your crew. Every memory, every photo, every stop in its place, on a map.',
      detail: 'Designed, built and run solo, with Claude as my engineering team.',
      stack: ['Symfony 8', 'API Platform', 'React 19', 'Capacitor'],
      cta: 'Discover Echody',
    },
    mes: {
      kicker: 'Product & tech · EventSoft',
      title: 'Mon EventSoft',
      text: 'The app for event-industry staff: schedule, availability, digital sign-off, contracts. One app for all their employers.',
      detail: 'I designed it and I run it, from product to production.',
      stack: ['iOS', 'Android', '1k+ downloads'],
      cta: 'See on Google Play',
    },
  },
  skills: {
    title: 'What I do',
    items: [
      { t: 'PHP back-end', d: 'PHP since middle school, professionally since 2017: from legacy apps to Symfony 8 and API Platform. Code that holds up in production, and a home-made profiler to find out why it’s slow.' },
      { t: 'Web & mobile', d: 'TypeScript, React and Node on both the front and the server, Capacitor for iOS and Android apps.' },
      { t: 'DevOps & infra', d: 'Docker, GitHub Actions CI/CD, Proxmox, self-hosting. I like what I ship to run on its own.' },
      { t: 'Applied AI', d: 'Coding agents every day, MCP servers, LLM integrations, a Symfony AI bridge for Mistral.' },
      { t: 'Product & team', d: 'Deputy CTO, Product Owner (CSPO), used to moving a dev team forward with Scrum, and 4 years as a Product Manager mentor at OpenClassrooms.' },
    ],
  },
  oss: {
    title: 'Side projects & open source',
    featured: [
      { t: 'Remote', d: 'Home-made desktop and game streaming, Parsec-style: hardware encoding, QUIC, NAT traversal, up to four people on the same PC. Windows host, Windows and Mac clients. A learning project I use every day.', tag: 'Rust', status: 'Live site', href: 'https://remote.valentin.auclerc.fr/en/', img: '/images/remote-en.webp', h: 750, alt: 'Remote website: “Your PC, elsewhere. 8 ms later.” and the app window listing computers' },
      { t: 'Atlas', d: 'Multi-device web interface for my self-hosted AI agent: conversations, PR review, SSH consoles and a secrets vault.', tag: 'TypeScript · React', status: 'Personal use', img: '/images/atlas.webp', h: 750, alt: 'Atlas: conversation list and an agent answer with a table and a command' },
      { t: 'Bǐjì 笔记', d: 'Note-taking for my Chinese classes, with keyboard and stylus: pinyin input, colour-coded tones, class recording, works offline.', tag: 'JavaScript', status: 'Live site', href: 'https://biji.valentin.auclerc.fr/', img: '/images/biji.webp', h: 750, alt: 'Bǐjì: a lesson with pinyin above the characters and a vocabulary table' },
    ],
    items: [
      { t: 'Cendre', d: 'Self-hosted PHP profiler: call graph, SQL queries, timeline, before/after comparison and performance budgets that fail the CI.', tag: 'PHP · Symfony', status: 'MVP in progress' },
      { t: 'MCP servers', d: 'Plugging an AI agent into business tools: monitoring and tickets (Atera), remote support (ScreenConnect), invoices and accounting (iPaidThat). Read-only by default, published on npm.', tag: 'TypeScript', status: 'Open source', links: mcp },
      { t: 'cao', d: 'A toolbox to compose your local setup from isolated workspaces, encrypted secrets included.', tag: 'Go', status: 'Open source', href: 'https://github.com/ValentinAUCLERC/cao' },
      { t: 'Symfony AI × Mistral', d: 'Symfony AI bridge for the Mistral Conversations API.', tag: 'PHP', status: 'Open source', href: 'https://github.com/ValentinAUCLERC/BridgeMistalConversation' },
    ],
  },
  path: {
    title: 'Experience',
    items: [
      { y: '2026 →', t: 'Founder · Echody', d: 'My startup, run through my own company.' },
      {
        y: '2024 →',
        t: 'Deputy CTO · Intrapole / EventSoft',
        d: 'At the publisher of EventSoft, the staff management software for the events industry.',
        bullets: [
          { k: 'Product', d: 'I design and run Mon EventSoft (iOS / Android) end to end, and I evolve the EventSoft PHP core and its API.' },
          { k: 'Infra & ops', d: 'production on Kubernetes and Docker, GitHub Actions CI/CD with self-hosted runners, code quality and monitoring.' },
          { k: 'AI & tooling', d: 'internal AI hub, MCP servers, GitHub and YouTrack automation (per-branch deployments, releases).' },
        ],
      },
      { y: '2021 – 2024', t: 'Project manager & Product Owner · Intrapole / EventSoft', d: 'Product Owner on assignment at an EventSoft customer.' },
      { y: '2021 – 2025', t: 'Product Manager mentor · OpenClassrooms', d: 'Freelance: mentoring students of the Product Manager program, from user stories to sprint planning.' },
      { y: '2017 – 2021', t: 'IS administrator & Product Owner · Groupe Partnaire', d: 'Orléans. Product Owner of a Scrum team: user needs analysis, the Partnaire customer portal. Started as an IS intern.' },
    ],
  },
  contact: {
    title: 'Let’s talk',
    text: 'A project, a role, a question about Echody: email is the simplest way.',
  },
  footer: { legal: 'Legal notice', legalHref: '/en/legal-notice/', rights: 'Valentin Auclerc EIRL' },
};

export const content = { fr, en };
