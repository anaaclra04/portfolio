/* ==========================================================================
   i18n.js — every string that lives directly in index.html, in both languages.
   Keys match the `data-i18n="..."` attributes in the markup.
   ========================================================================== */

const I18N = {
  en: {
    'a11y.skip': 'Skip to content',

    'nav.about': 'About',
    'nav.stack': 'Stack',
    'nav.projects': 'Projects',
    'nav.beyond': 'Beyond the code',
    'nav.resume': 'Resume',
    'nav.contact': 'Contact',

    'hero.greetings': ['Hi there!', 'Olá!', 'Hey!', 'Oi, tudo bem?'],
    'hero.role': 'Computer Science student @ UCF · Full-stack developer',
    'hero.tagline': 'I build full-stack software that solves real problems — with a soft spot for pink, good books, and one-way tickets.',
    'hero.ctaProjects': 'See my projects',
    'hero.ctaResume': 'Resume',

    'polaroid.books': 'one more chapter',
    'polaroid.travel': 'next stop?',
    'polaroid.pilates': "reformer o'clock",

    'about.eyebrow': '01 — About',
    'about.title': 'Nice to meet you',
    'about.p1': "I'm a Computer Science student at the University of Central Florida (Go Knights! ⚔️) with a 3.85 GPA and a real passion for building software people actually use. Most of my work lives in the MERN and LAMP stacks, somewhere between a well-designed database and a front end that feels good to click.",
    'about.p2': "I've been a Grader TA and a WISTEM mentor at UCF, which taught me that explaining an idea clearly is half of engineering. Outside the terminal I'm usually mid-book, on a reformer, or planning the next trip — and I do all of it in two languages.",
    'about.quickTitle': 'Quick facts',

    'stack.eyebrow': '02 — Tech stack',
    'stack.title': 'Things I build with',
    'stack.lede': 'The tools I reach for most — picked up across coursework, internship work, and projects that started as “what if I just tried it?”',

    'projects.eyebrow': '03 — Projects',
    'projects.title': "Stuff I've built",
    'projects.lede': "A mix of internship work, class projects, and things I built because the idea wouldn't leave me alone.",
    'projects.code': 'Code',
    'projects.live': 'Live site',

    'beyond.eyebrow': '04 — Beyond the code',
    'beyond.title': 'The non-technical stack',
    'beyond.lede': 'Because a developer is more than a list of frameworks.',
    'beyond.books.title': 'Reading',
    'beyond.books.body': 'Always mid-book, always looking for the next one. Fiction for the escape, non-fiction for the arguments I get to have with the author.',
    'beyond.pilates.title': 'Pilates',
    'beyond.pilates.body': 'My reset button. Turns out “small, controlled, consistent movements” is also very good advice for shipping software.',
    'beyond.pilates.breathe': 'inhale · exhale · repeat',
    'beyond.travel.title': 'Travelling',
    'beyond.travel.body': 'Collecting stamps, ferry timetables and group-chat receipts — the last one is literally why I built TripTally.',
    'beyond.lang.title': 'Português',
    'beyond.lang.body': 'Fluent in Portuguese and English — I think in both, debug in both, and occasionally mix them mid-sentence. Try the EN/PT switch up top; this whole site speaks two languages.',
    'beyond.lang.hint': 'tap for another',

    'resume.eyebrow': '05 — Resume',
    'resume.title': 'The short version',
    'resume.cardTitle': 'Full resume',
    'resume.cardBody': "The complete version — coursework, experience and everything that didn't fit on this page.",
    'resume.download': 'Download PDF',
    'resume.missing': 'PDF coming soon — drop yours into assets/resume/.',

    'contact.title': "Let's build something",
    'contact.lede': 'Internships, collaborations, or a book recommendation — my inbox is open in English and Portuguese.',
    'contact.email': 'Email me',
    'contact.github': 'GitHub',
    'contact.linkedin': 'LinkedIn',

    'footer.made': 'Made with',
    'footer.made2': ', coffee and a lot of pink.',

    'toast.linkedin': 'Add your LinkedIn URL in assets/js/data.js 💗',
    'toast.copied': 'Email copied!'
  },

  pt: {
    'a11y.skip': 'Pular para o conteúdo',

    'nav.about': 'Sobre',
    'nav.stack': 'Tecnologias',
    'nav.projects': 'Projetos',
    'nav.beyond': 'Além do código',
    'nav.resume': 'Currículo',
    'nav.contact': 'Contato',

    'hero.greetings': ['Olá!', 'Oi, tudo bem?', 'E aí!', 'Hi there!'],
    'hero.role': 'Estudante de Ciência da Computação na UCF · Desenvolvedora full-stack',
    'hero.tagline': 'Crio software full-stack que resolve problemas de verdade — com um carinho especial por rosa, bons livros e passagens só de ida.',
    'hero.ctaProjects': 'Ver meus projetos',
    'hero.ctaResume': 'Currículo',

    'polaroid.books': 'mais um capítulo',
    'polaroid.travel': 'próximo destino?',
    'polaroid.pilates': 'hora do reformer',

    'about.eyebrow': '01 — Sobre',
    'about.title': 'Prazer, sou a Ana Clara',
    'about.p1': 'Sou estudante de Ciência da Computação na University of Central Florida (Go Knights! ⚔️), com média 3,85 e uma paixão real por construir software que as pessoas realmente usam. A maior parte do meu trabalho vive nas stacks MERN e LAMP, em algum lugar entre um banco de dados bem modelado e um front end gostoso de usar.',
    'about.p2': 'Já fui Grader TA e mentora do WISTEM na UCF, e isso me ensinou que explicar uma ideia com clareza é metade da engenharia. Fora do terminal, geralmente estou no meio de um livro, no reformer ou planejando a próxima viagem — e faço tudo isso em dois idiomas.',
    'about.quickTitle': 'Resumo rápido',

    'stack.eyebrow': '02 — Tecnologias',
    'stack.title': 'Com o que eu construo',
    'stack.lede': 'As ferramentas que mais uso — aprendidas entre disciplinas, estágio e projetos que começaram com um “e se eu tentasse?”',

    'projects.eyebrow': '03 — Projetos',
    'projects.title': 'O que eu já construí',
    'projects.lede': 'Uma mistura de trabalho de estágio, projetos de faculdade e coisas que construí porque a ideia não saía da minha cabeça.',
    'projects.code': 'Código',
    'projects.live': 'Ver no ar',

    'beyond.eyebrow': '04 — Além do código',
    'beyond.title': 'A stack não técnica',
    'beyond.lede': 'Porque uma desenvolvedora é mais do que uma lista de frameworks.',
    'beyond.books.title': 'Leitura',
    'beyond.books.body': 'Sempre no meio de um livro e sempre procurando o próximo. Ficção pela fuga, não ficção pelas discussões que eu tenho com o autor.',
    'beyond.pilates.title': 'Pilates',
    'beyond.pilates.body': 'Meu botão de reset. No fim das contas, “movimentos pequenos, controlados e constantes” também é um ótimo conselho para entregar software.',
    'beyond.pilates.breathe': 'inspira · expira · repete',
    'beyond.travel.title': 'Viagens',
    'beyond.travel.body': 'Coleciono carimbos, horários de balsa e recibos no grupo do WhatsApp — o último é literalmente o motivo pelo qual criei o TripTally.',
    'beyond.lang.title': 'Português',
    'beyond.lang.body': 'Fluente em português e inglês — penso nos dois, depuro nos dois e de vez em quando misturo no meio da frase. Experimenta o botão EN/PT lá em cima: este site inteiro fala duas línguas.',
    'beyond.lang.hint': 'toque para ver outra',

    'resume.eyebrow': '05 — Currículo',
    'resume.title': 'A versão curta',
    'resume.cardTitle': 'Currículo completo',
    'resume.cardBody': 'A versão completa — disciplinas, experiência e tudo que não coube nesta página.',
    'resume.download': 'Baixar PDF',
    'resume.missing': 'PDF em breve — coloque o seu em assets/resume/.',

    'contact.title': 'Vamos construir algo',
    'contact.lede': 'Estágios, colaborações ou uma indicação de livro — minha caixa de entrada está aberta em inglês e português.',
    'contact.email': 'Me mande um e-mail',
    'contact.github': 'GitHub',
    'contact.linkedin': 'LinkedIn',

    'footer.made': 'Feito com',
    'footer.made2': ', café e muito rosa.',

    'toast.linkedin': 'Adicione seu link do LinkedIn em assets/js/data.js 💗',
    'toast.copied': 'E-mail copiado!'
  }
};
