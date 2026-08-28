/* ==========================================================================
   data.js — everything you'll want to edit lives here.
   Each piece of text is written twice: `en` (English) and `pt` (Português).
   ========================================================================== */

/* --------------------------------------------------------------------------
   1. LINKS
   ⚠️ Replace LINKEDIN with your real profile URL. Until you do, the site
   shows a friendly reminder instead of following a broken link.
   -------------------------------------------------------------------------- */
const CONFIG = {
  github: 'https://github.com/anaaclra04',
  linkedin: 'https://www.linkedin.com/in/anaaclra04',
  email: 'anaaclra04@gmail.com',
  location: { en: 'Orlando, Florida', pt: 'Orlando, Flórida' },
  resumePdf: 'assets/resume/ana-clara-resume.pdf'
};

const LINKEDIN_PLACEHOLDER = 'https://www.linkedin.com/in/anaaclra04';

/* --------------------------------------------------------------------------
   2. QUICK FACTS (the little card in the About section)
   -------------------------------------------------------------------------- */
const FACTS = [
  {
    label: { en: 'Studying', pt: 'Estudando' },
    value: { en: 'BS Computer Science, UCF — expected 2027', pt: 'Bacharelado em Ciência da Computação, UCF — previsão 2027' }
  },
  {
    label: { en: 'GPA', pt: 'Média' },
    value: { en: '3.85 / 4.00', pt: '3,85 / 4,00' }
  },
  {
    label: { en: 'Languages', pt: 'Idiomas' },
    value: { en: 'Portuguese & English — fluent in both', pt: 'Português e inglês — fluente nos dois' }
  },
  {
    label: { en: 'Favourite stacks', pt: 'Stacks favoritas' },
    value: { en: 'MERN & LAMP', pt: 'MERN e LAMP' }
  },
  {
    label: { en: 'Based in', pt: 'Morando em' },
    value: { en: 'Orlando, Florida', pt: 'Orlando, Flórida' }
  }
];

/* --------------------------------------------------------------------------
   3. PERSONALITY CHIPS (About section)
   -------------------------------------------------------------------------- */
const CHIPS = [
  { emoji: '📚', label: { en: 'Reading', pt: 'Leitura' } },
  { emoji: '🩰', label: { en: 'Pilates', pt: 'Pilates' } },
  { emoji: '✈️', label: { en: 'Travelling', pt: 'Viagens' } },
  { emoji: '💗', label: { en: 'Pink, always', pt: 'Rosa, sempre' } },
  { emoji: '🐶', label: { en: 'Dog person', pt: 'Amo cachorros' } },
  { emoji: '🎲', label: { en: 'Board games', pt: 'Jogos de tabuleiro' } },
  { emoji: '🏖️', label: { en: 'Beach days', pt: 'Dias de praia' } }
];

/* --------------------------------------------------------------------------
   4. TECH STACK
   -------------------------------------------------------------------------- */
const STACK = [
  {
    emoji: '⌨️',
    title: { en: 'Languages', pt: 'Linguagens' },
    items: ['Java', 'C', 'Python', 'JavaScript', 'TypeScript', 'SQL', 'PHP', 'Dart']
  },
  {
    emoji: '🎨',
    title: { en: 'Front end', pt: 'Front end' },
    items: ['React', 'React Router', 'Tailwind CSS', 'Vite', 'HTML5', 'CSS3', 'Recharts']
  },
  {
    emoji: '⚙️',
    title: { en: 'Back end', pt: 'Back end' },
    items: ['Node.js', 'Express', 'Flask', 'PHP', 'REST APIs', 'JWT auth']
  },
  {
    emoji: '🗄️',
    title: { en: 'Data', pt: 'Dados' },
    items: ['MySQL', 'MongoDB', 'SQLite', 'pandas', 'Plotly', 'Streamlit']
  },
  {
    emoji: '🧰',
    title: { en: 'Tools', pt: 'Ferramentas' },
    items: ['Git & GitHub', 'Docker', 'npm', 'Postman', 'Figma', 'Gemini API']
  },
  {
    emoji: '🤝',
    title: { en: 'And also', pt: 'E também' },
    items: [
      { en: 'Teaching (Grader TA)', pt: 'Ensino (Grader TA)' },
      { en: 'Mentoring (WISTEM)', pt: 'Mentoria (WISTEM)' },
      { en: 'Bilingual comms', pt: 'Comunicação bilíngue' },
      { en: 'Agile teamwork', pt: 'Trabalho em equipe ágil' }
    ]
  }
];

/* --------------------------------------------------------------------------
   5. PROJECTS
   `tags` drive the filter buttons. `featured: true` makes a card wide.
   -------------------------------------------------------------------------- */
const PROJECTS = [
  {
    emoji: '🧳',
    name: 'TripTally',
    featured: true,
    year: '2026',
    tags: ['fullstack', 'personal'],
    kind: { en: 'Personal project', pt: 'Projeto pessoal' },
    blurb: {
      en: 'A full-stack app that lets travel groups log shared expenses and instantly see who owes whom. Built after one too many chaotic group-chat settlements — custom cost-allocation logic, mobile-first design.',
      pt: 'App full-stack para grupos de viagem registrarem despesas compartilhadas e verem na hora quem deve a quem. Nasceu depois de acertos de contas caóticos no grupo do WhatsApp — lógica própria de divisão de custos e design mobile-first.'
    },
    tech: ['React 19', 'TypeScript', 'Tailwind CSS', 'Vite', 'Flask', 'Python'],
    repo: 'https://github.com/anaaclra04/TripTally'
  },
  {
    emoji: '🏡',
    name: 'IDX Property Search',
    year: '2026',
    tags: ['fullstack', 'internship'],
    kind: { en: 'Internship project', pt: 'Projeto de estágio' },
    blurb: {
      en: 'A Zillow/Redfin-style property search backed by real MLS data: filtering, full listing detail pages, interactive maps and open-house schedules, running on a Dockerised MySQL database.',
      pt: 'Busca de imóveis no estilo Zillow/Redfin com dados reais de MLS: filtros, páginas de detalhes completas, mapas interativos e agenda de visitas, rodando sobre um banco MySQL em Docker.'
    },
    tech: ['React 19', 'React Router', 'Node.js', 'Express', 'MySQL', 'Docker'],
    repo: 'https://github.com/anaaclra04/idx-property-search'
  },
  {
    emoji: '🚚',
    name: 'Fleet Maintenance Tracker',
    year: '2026',
    tags: ['data', 'course'],
    kind: { en: 'Database course project (COP4710)', pt: 'Projeto de banco de dados (COP4710)' },
    blurb: {
      en: 'A multi-page Streamlit dashboard over a MySQL fleet database: KPI metrics, fuel-spend and service-cost charts, plus forms to log vehicles, drivers, trips, fuel receipts and driver assignments.',
      pt: 'Dashboard em Streamlit sobre um banco MySQL de frotas: métricas de KPI, gráficos de gastos com combustível e manutenção, além de formulários para cadastrar veículos, motoristas, viagens, abastecimentos e escalas.'
    },
    tech: ['Python', 'Streamlit', 'MySQL', 'pandas', 'Plotly'],
    repo: 'https://github.com/anaaclra04/fleetMaintenanceTracker'
  },
  {
    emoji: '🔍',
    name: 'WhoOwnsIt',
    year: '2026',
    tags: ['fullstack', 'team'],
    kind: { en: 'Hackathon — team project', pt: 'Hackathon — projeto em equipe' },
    blurb: {
      en: 'Snap a photo of any product and find out who really owns it. Gemini traces the brand up its corporate ownership chain, then the app validates the parent company’s ticker against live market data and charts it.',
      pt: 'Tire uma foto de qualquer produto e descubra quem realmente é o dono. O Gemini rastreia a marca até a empresa-mãe, e o app valida o ticker com dados reais de mercado e monta os gráficos.'
    },
    tech: ['React 19', 'Vite', 'Node.js', 'Express', 'Gemini API', 'Recharts'],
    repo: 'https://github.com/Nascfn/BloomKnights2026',
    demo: 'https://whoownsit.app'
  },
  {
    emoji: '🗺️',
    name: 'MERN Travel Agent',
    year: '2026',
    tags: ['fullstack', 'team'],
    kind: { en: 'Team project (COP4331C)', pt: 'Projeto em equipe (COP4331C)' },
    blurb: {
      en: 'A travel-planning platform with JWT authentication, email verification, Google Maps search and trip management — React + TypeScript on the web, Flutter on mobile, Express and MongoDB underneath.',
      pt: 'Plataforma de planejamento de viagens com autenticação JWT, verificação por e-mail, busca no Google Maps e gestão de roteiros — React + TypeScript na web, Flutter no mobile, Express e MongoDB por baixo.'
    },
    tech: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Flutter', 'Google Maps'],
    repo: 'https://github.com/brocw/mern-travel-agent'
  },
  {
    emoji: '📇',
    name: 'LAMP Contact Manager',
    year: '2026',
    tags: ['fullstack', 'team', 'course'],
    kind: { en: 'Team project (COP4331C)', pt: 'Projeto em equipe (COP4331C)' },
    blurb: {
      en: 'A classic LAMP-stack contact manager: registration and login, per-user contact search and management, and a PHP API talking to MySQL — the project where the fundamentals really clicked.',
      pt: 'Um gerenciador de contatos clássico em LAMP: cadastro e login, busca e gestão de contatos por usuário, e uma API em PHP conversando com MySQL — o projeto em que os fundamentos fizeram sentido de vez.'
    },
    tech: ['PHP', 'MySQL', 'JavaScript', 'HTML', 'CSS'],
    repo: 'https://github.com/brocw/team-22-lamp'
  }
];

/* --------------------------------------------------------------------------
   6. FILTERS
   -------------------------------------------------------------------------- */
const FILTERS = [
  { id: 'all', label: { en: 'All', pt: 'Todos' } },
  { id: 'fullstack', label: { en: 'Full stack', pt: 'Full stack' } },
  { id: 'data', label: { en: 'Data', pt: 'Dados' } },
  { id: 'internship', label: { en: 'Internship', pt: 'Estágio' } },
  { id: 'team', label: { en: 'Team', pt: 'Equipe' } },
  { id: 'personal', label: { en: 'Personal', pt: 'Pessoal' } }
];

/* --------------------------------------------------------------------------
   7. RESUME TIMELINE (newest first)
   -------------------------------------------------------------------------- */
const TIMELINE = [
  {
    when: { en: 'Expected 2027', pt: 'Previsão 2027' },
    role: { en: 'BS in Computer Science', pt: 'Bacharelado em Ciência da Computação' },
    place: { en: 'University of Central Florida', pt: 'University of Central Florida' },
    detail: {
      en: 'Maintaining a 3.85 GPA. Coursework across data structures, databases, systems software and full-stack processes.',
      pt: 'Média de 3,85. Disciplinas de estruturas de dados, bancos de dados, software de sistemas e processos full-stack.'
    }
  },
  {
    when: { en: '2026', pt: '2026' },
    role: { en: 'Full-stack intern project — IDX Property Search', pt: 'Projeto de estágio full-stack — IDX Property Search' },
    place: { en: 'MLS property search platform', pt: 'Plataforma de busca de imóveis MLS' },
    detail: {
      en: 'Built listing search, detail pages and map views against real MLS data, with a Dockerised MySQL backend and an Express API.',
      pt: 'Desenvolvi a busca de imóveis, páginas de detalhes e mapas com dados reais de MLS, com backend MySQL em Docker e API em Express.'
    }
  },
  {
    when: { en: '2026', pt: '2026' },
    role: { en: 'Grader Teaching Assistant', pt: 'Grader Teaching Assistant' },
    place: { en: 'University of Central Florida', pt: 'University of Central Florida' },
    detail: {
      en: 'Graded coursework and gave students the kind of feedback that explains the why, not just the score.',
      pt: 'Corrigi trabalhos e dei aos alunos o tipo de feedback que explica o porquê, não só a nota.'
    }
  },
  {
    when: { en: '2026', pt: '2026' },
    role: { en: 'WISTEM Mentor', pt: 'Mentora WISTEM' },
    place: { en: 'Women in STEM, UCF', pt: 'Women in STEM, UCF' },
    detail: {
      en: 'Mentored students navigating their first years in STEM — course planning, project advice, and a lot of encouragement.',
      pt: 'Mentorei estudantes nos primeiros anos em STEM — planejamento de disciplinas, conselhos de projeto e muito incentivo.'
    }
  },
  {
    when: { en: 'Current', pt: 'Atual' },
    role: { en: 'Tax Preparer Assistant', pt: 'Assistente de Contabilidade Fiscal' },
    place: { en: 'Orlando, FL', pt: 'Orlando, FL' },
    detail: {
      en: 'Precision and data integrity as a daily habit — useful training for anyone who ends up designing schemas.',
      pt: 'Precisão e integridade de dados como hábito diário — ótimo treino para quem acaba modelando bancos de dados.'
    }
  }
];

/* --------------------------------------------------------------------------
   8. FUN — Portuguese phrases for the language card
   -------------------------------------------------------------------------- */
const PHRASES = [
  { pt: 'Bora codar!', en: "Let's go code!" },
  { pt: 'Deu ruim no deploy.', en: 'The deploy went sideways.' },
  { pt: 'Funciona na minha máquina.', en: 'It works on my machine.' },
  { pt: 'Café primeiro, bug depois.', en: 'Coffee first, bugs later.' },
  { pt: 'Saudade de um código limpo.', en: 'Missing clean code.' },
  { pt: 'Mais um capítulo e eu durmo.', en: 'One more chapter and I sleep.' }
];

/* --------------------------------------------------------------------------
   9. MARQUEE — the scrolling ribbon under the hero
   -------------------------------------------------------------------------- */
const MARQUEE = [
  'React', '💗', 'TypeScript', '📚', 'Node.js', '✈️', 'MySQL', '🩰',
  'Python', '🇧🇷', 'Flask', '⚔️', 'Docker', '💗', 'MongoDB', '🎲'
];
