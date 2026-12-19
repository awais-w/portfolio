export const profile = {
  name: 'Awais Waheed',
  role: 'Product Designer · Design Technologist · Design System Specialist',
  currentTitle: 'Design System Manager',
  currentCompany: 'dunnhumby',
  currentSystem: 'Forge',
  location: 'London, UK',
  email: 'awais@alwaysawais.com',
  linkedin: 'https://www.linkedin.com/in/alwaysawais/',
  github: 'https://github.com/awais-w',
  website: 'https://www.alwaysawais.com',
  cvUrl: '/CV_AWAIS.pdf',
  studioImage: '/images/generated/studio-craft.jpg',
  heroEyebrow: 'Product Designer · Design Technologist · Design System Specialist',
  heroEyebrowItems: [
    { icon: '🎨', label: 'Product Designer' },
    { icon: '⚙️', label: 'Design Technologist' },
    { icon: '🧩', label: 'Design System Specialist' }
  ],
  heroHeadline: 'Awais Waheed',
  heroLead: 'Architecting scalable design systems built for humans and AI agents.',
  heroSubheadline:
    'Currently leading Forge at dunnhumby — uniting multi-brand token architecture, WCAG AA accessibility, React & Storybook delivery, and AI-native MCP workflows.',
  aboutParagraphs: [
    'With over 15 years across product design, visual craft, and front-end engineering, I specialise in building scalable design systems that help multidisciplinary teams ship faster without compromising quality. My focus sits at the intersection of systems architecture, accessibility, and multi-brand theming—creating foundations that feel effortless for designers to use and predictable for engineers to build with.',
    'Beyond component libraries and Figma Variable architectures, I design AI-native workflows that connect structured design knowledge directly to tokenised production code. By pairing modern tooling such as MCP servers, Figma Make, and structured skill definitions with clear documentation and governance, I build systems that serve human teams and AI agents alike.',
    'Grounded in both computer science and visual media art, I work fluently across Figma and production engineering—including React, TypeScript, CSS Modules, Styled Components, Storybook, and automated UI testing. That dual fluency bridges the gap between system intent and real-world code feasibility.'
  ]
};

export const heroMetrics = [
  {
    value: '15+',
    label: 'Years Experience',
    detail: 'Design & front-end engineering'
  },
  {
    value: '5+',
    label: 'Design Systems',
    detail: 'Forge, Scholar, Vulcan, IWG, Spark'
  },
  {
    value: '12+',
    label: 'Enterprise Brands',
    detail: 'dunnhumby, British Gas, Regus, NatWest'
  },
  {
    value: 'WCAG AA',
    label: 'Accessibility',
    detail: 'Inclusive, tokenised foundations'
  }
];

export const selectedImpact = [
  {
    index: '01',
    title: 'Enterprise System Leadership',
    metric: 'Forge · dunnhumby',
    summary:
      'Leading strategy, governance, contribution models, and release pipelines for dunnhumby’s enterprise design system across product, design, and engineering.'
  },
  {
    index: '02',
    title: 'AI-Native Design-to-Code',
    metric: 'MCP · Figma Make · SKILL.md',
    summary:
      'Architected AI-enabled research, Figma authoring, and implementation workflows that connect structured design context directly with tokenised production code.'
  },
  {
    index: '03',
    title: 'Multi-Brand Token Architecture',
    metric: 'Theming · Localisation',
    summary:
      'Defined scalable token hierarchies supporting multi-brand theming, responsive behaviour, and localisation across dunnhumby, Regus/Fold7, British Gas, and Alchemy.'
  },
  {
    index: '04',
    title: 'Accessible-by-Default Foundations',
    metric: 'WCAG AA · Storybook',
    summary:
      'Established WCAG AA-compliant foundations across colour, typography, spacing, component patterns, and interactive Storybook documentation.'
  }
];

export const projects = [
  {
    id: 'forge_ai',
    featured: true,
    hidden: true, // Set to false when ready to expose
    category: 'AI & Design Ops',
    year: '2024 – Present',
    client: 'dunnhumby',
    title: 'Forge Design System & AI-Native Workflows',
    thumb: '/images/generated/forge-case-study.jpg',
    shortDesc:
      'Leading dunnhumby’s enterprise design system—combining multi-brand token architecture, automated localisation sync, WCAG AA foundations, and AI-native MCP/SKILL.md design-to-code pipelines.',
    tools: ['Figma Variables', 'MCP Tooling', 'SKILL.md', 'React', 'TypeScript', 'Storybook'],
    industry: ['Enterprise SaaS', 'Design Systems', 'AI Workflows'],
    accent: '#38BDF8',
    logo: '/images/logos/dunnhumby.png',
    caseStudy: {
      overview:
        'Forge is dunnhumby’s enterprise design system powering customer data science products globally. As Design System Manager, I lead the strategy, governance, and evolution of Forge alongside a cross-functional team of designers and engineers—while pioneering AI-native workflows that make the design system legible to both humans and AI agents.',
      challenge:
        'Enterprise product teams needed consistent multi-brand theming, responsive behaviour, and localisation across complex data-heavy interfaces—while traditional handoff created drift between Figma libraries, token definitions, and production React components.',
      outcomes: [
        'Defined scalable multi-brand, responsive, and localisation-ready token architecture in Figma Variables synced with engineering.',
        'Architected AI-native pipelines using Figma MCP, Figma Make, and structured SKILL.md instruction sets covering component research, Figma design authoring, SimpleLocalize variable sync, and React/TypeScript/CSS Modules/Storybook delivery.',
        'Established WCAG AA-compliant foundations across colour contrast, typography, spacing, keyboard behaviour, and Storybook documentation.',
        'Formalised contribution models, governance rituals, and release pipelines across product, engineering, and content teams.'
      ],
      highlights: [
        { label: 'Role', value: 'Design System Manager' },
        { label: 'Scope', value: 'Strategy, Governance, Tokens & AI Pipelines' },
        { label: 'Standards', value: 'WCAG AA · Multi-brand · Localisation' }
      ]
    }
  },
  {
    id: 'vulcan_alchemy',
    featured: true,
    hidden: true, // Set to false when ready to expose
    category: 'Design Systems',
    year: '2023 – 2024',
    client: 'Alchemy Global Solutions',
    title: 'Vulcan Design System & OneTouch Platform',
    thumb: '/images/generated/vulcan-case-study.jpg',
    shortDesc:
      'Founded Alchemy’s internal multi-brand design system in Figma and React + Storybook while designing and engineering OneTouch, an enterprise device-grading warehouse platform.',
    tools: ['Figma', 'React', 'TypeScript', 'Redux Toolkit', 'Styled Components', 'Storybook'],
    industry: ['Circular Tech', 'Design Engineering'],
    accent: '#F97316',
    logo: '/images/logos/alchemy.svg',
    caseStudy: {
      overview:
        'Joined Alchemy Global Solutions in a hybrid Senior Product Designer / Front-end Engineer capacity on OneTouch—an internal operations application used to inspect, connect, and grade circular-economy devices at scale. After initial delivery with MUI, I initiated and led Vulcan, Alchemy’s centralised multi-brand design system.',
      challenge:
        'Rapidly growing warehouse workflows and multiple partner brands required a unified component architecture that could guarantee usability, accessibility, and localisation without slowing down front-end feature teams.',
      outcomes: [
        'Designed end-to-end UX flows and shipped production front-end code in React, TypeScript, Redux Toolkit, Styled Components, and React Testing Library.',
        'Built a token-driven, multi-brand Figma UI kit paired directly with React + Storybook components.',
        'Embedded accessibility (WCAG AA) and localisation requirements into the foundation layer and component APIs.',
        'Authored clear usage guidelines and interactive Storybook documentation to accelerate engineering adoption.'
      ],
      highlights: [
        { label: 'Role', value: 'Senior Product Designer / Front-End Engineer' },
        { label: 'Deliverables', value: 'Vulcan UI Kit, React Library & Storybook' },
        { label: 'Stack', value: 'React, TypeScript, Redux Toolkit, RTL' }
      ]
    }
  },
  {
    id: 'iwg_regus',
    featured: true,
    hidden: true, // Set to false when ready to expose
    category: 'Design Systems',
    year: '2023',
    client: 'Fold7 · IWG / Regus',
    title: 'IWG Headless Multi-Brand Design System',
    thumb: '/images/generated/iwg-case-study.jpg',
    shortDesc:
      'Architected a tokenised, headless multi-brand design system for Regus, Signature, Spaces, and HQ—enabling instant brand switching via Figma Variables and GitHub-versioned tokens.',
    tools: ['Figma Variables', 'Tokens Studio', 'GitHub', 'Multi-Brand Theming'],
    industry: ['Workspace', 'Multi-Brand'],
    accent: '#818CF8',
    logo: '/images/logos/regus.svg',
    caseStudy: {
      overview:
        'Contracted through Fold7 to architect a single, scalable headless multi-brand design system serving IWG’s global workspace portfolio—including Regus, Signature, Spaces, and HQ.',
      challenge:
        'Maintaining separate UI kits per brand caused duplicated effort, inconsistent interaction patterns, and slow rollout of cross-brand product updates.',
      outcomes: [
        'Engineered a unified semantic token architecture using Figma Variables and Tokens Studio, version-controlled in GitHub.',
        'Enabled one-click brand switching across Regus, Signature, Spaces, and HQ from a single component foundation.',
        'Established consistent, accessible component patterns and structural conventions across all workspace brands.'
      ],
      highlights: [
        { label: 'Role', value: 'Design System Consultant' },
        { label: 'Brands', value: 'Regus, Signature, Spaces, HQ' },
        { label: 'Architecture', value: 'Headless · Token-Driven · GitHub-Synced' }
      ]
    }
  },
  {
    id: 'spark',
    featured: false,
    category: 'Design Systems',
    year: '2022',
    client: 'British Gas',
    title: 'Spark Design System',
    thumb: '/images/thumbs/spark.jpg',
    shortDesc:
      'Comprehensive case study detailing the creation of a scalable multi-brand design system for a new British Gas digital product—from research and token foundations to governance.',
    tools: ['Figma', 'Design Systems', 'User Research', 'Governance', 'Testing'],
    industry: ['Energy', 'Design Systems'],
    contentUrl: '/spark/Spark.html'
  },
  {
    id: 'centrica_designOps',
    featured: false,
    category: 'AI & Design Ops',
    year: '2022',
    client: 'Centrica / British Gas',
    title: 'Centrica — Design Ops Setup',
    thumb: '/images/thumbs/centrica_designOps.jpg',
    shortDesc:
      'A strategic Design Operations initiative establishing team rituals, contribution workflows, governance standards, and collaborative tooling across a multi-brand design organisation.',
    tools: ['Design Ops', 'Governance', 'Workshops', 'Figma Plugins'],
    industry: ['Energy', 'Design Ops'],
    contentUrl: '/designOps/design_ops.html'
  },
  {
    id: 'bg_brandRefresh',
    featured: false,
    category: 'Product & UI',
    year: '2022',
    client: 'British Gas',
    title: 'British Gas — Brand Refresh',
    thumb: '/images/thumbs/bg_brandRefresh.jpg',
    shortDesc:
      'A digital visual identity refresh for British Gas spanning research, audit analysis, ideation, component UI updates, and usability validation across customer journeys.',
    tools: ['Research', 'UI Design', 'Design Tokens', 'Usability Testing'],
    industry: ['Energy', 'Brand'],
    contentUrl: '/brandrefresh/brandRefresh.html'
  },
  {
    id: 'natwest_ui',
    featured: false,
    category: 'Product & UI',
    year: '2018',
    client: 'NatWest',
    title: 'NatWest Premier App',
    thumb: '/images/thumbs/natwest_ui.jpg',
    shortDesc:
      'A premium mobile application for NatWest Premier account holders, bringing together curated travel, cinema, and lifestyle benefits in a refined booking experience.',
    tools: ['UI Design', 'Visual Language', 'Prototyping', 'Zeplin'],
    industry: ['Banking', 'Loyalty']
  },
  {
    id: 'rbs_travel',
    featured: false,
    category: 'Product & UI',
    year: '2017',
    client: 'RBS',
    title: 'RBS Travel Platform',
    thumb: '/images/thumbs/rbs_travel.jpg',
    shortDesc:
      'A dedicated travel booking platform for Royal Bank of Scotland customers providing seamless discovery and redemption of exclusive travel offers and loyalty benefits.',
    tools: ['UX/UI Design', 'Prototyping', 'Visual Design'],
    industry: ['Travel', 'Banking'],
    contentUrl: '/rbsTravel/rbs_travel.html'
  },
  {
    id: 'accolade_ui',
    featured: false,
    category: 'Design Systems',
    year: '2016',
    client: 'Mastercard',
    title: 'Accolade Bank Benefits Hub',
    thumb: '/images/thumbs/accolade_dev.jpg',
    shortDesc:
      'A white-label, themeable web design language created for the Mastercard Benefits Optimizer (MBO) program to power plug-and-play loyalty portals for partner banks.',
    tools: ['White-Label UI', 'Style Guides', 'Responsive Design'],
    industry: ['Banking', 'Multi-Brand']
  }
];

export const experiences = [
  {
    company: 'dunnhumby',
    role: 'Design System Manager',
    period: 'Jul 2024 – Present',
    location: 'London',
    logo: '/images/logos/dunnhumby.png',
    color: '#38BDF8',
    isCurrent: true,
    url: 'https://www.dunnhumby.com/',
    summary:
      'Leading Forge, dunnhumby’s enterprise design system across strategy, governance, multi-brand token architecture, and AI-native design-to-code workflows.',
    highlights: [
      'Lead the strategy, governance, and evolution of Forge alongside a cross-functional team of designers and engineers.',
      'Define scalable token architectures supporting multi-brand theming, responsiveness, and localisation; partner across product, engineering, and content to drive adoption.',
      'Implement AI-driven workflows with MCP, Figma Make, and structured SKILL.md files to bridge design context with production-ready, tokenised code.'
    ]
  },
  {
    company: 'BPP',
    role: 'Design System Design Lead',
    period: 'Jan 2024 – Jun 2024',
    location: 'London',
    logo: '/images/logos/bpp.png',
    color: '#818CF8',
    url: 'https://www.bpp.com/',
    summary:
      'Evolved Scholar’s design system through structured token architecture, WCAG accessibility alignment, and clearer governance across product teams.',
    highlights: [
      'Evolved Scholar’s design system through stronger token architecture, Figma library foundations, accessibility practice, and design-to-development parity.',
      'Established governance guidance and shared conventions to support consistent adoption across product teams.'
    ]
  },
  {
    company: 'Alchemy Global Solutions',
    role: 'Senior Product Designer / Front-end Engineer',
    period: 'Jun 2023 – Jan 2024',
    location: 'Greater London',
    logo: '/images/logos/alchemy.svg',
    color: '#F97316',
    url: 'https://www.alchemyglobalsolutions.com/',
    summary:
      'Combined hands-on product design and React/TypeScript engineering on OneTouch while founding Vulcan, Alchemy’s multi-brand design system.',
    highlights: [
      'Combined UX/UI design and front-end engineering across React, TypeScript, Redux Toolkit, Styled Components, and React Testing Library.',
      'Built Vulcan—a multi-brand, token-driven Figma UI kit paired with Storybook components and documentation covering usage, accessibility, and localisation.'
    ]
  },
  {
    company: 'Fold7',
    role: 'Design System Consultant',
    period: 'Apr 2023 – Jul 2023',
    location: 'London',
    logo: '/images/logos/fold7.svg',
    color: '#E2E8F0',
    url: 'https://fold7.com/',
    summary:
      'Architected a headless, token-driven multi-brand design system for IWG workspace brands (Regus, Signature, Spaces, HQ).',
    highlights: [
      'Created a tokenised, headless multi-brand design system for Regus and affiliated brands using Figma Variables and Tokens Studio synced with GitHub to enable rapid brand switching.'
    ]
  },
  {
    company: 'British Gas',
    role: 'Design System Lead',
    period: 'Nov 2021 – Mar 2023',
    location: 'London',
    logo: '/images/logos/britishgas.png',
    color: '#0EA5E9',
    url: 'https://www.britishgas.co.uk/',
    summary:
      'Established Design Operations, governance rituals, and multi-brand design systems across one of the UK’s largest energy providers.',
    highlights: [
      'Established design operations, team structures, and collaborative rituals while creating and maintaining multi-brand design systems and UI kits.',
      'Mentored designers through workshops and learning sessions; contributed to user research, usability testing, and custom Figma plugin development.'
    ]
  },
  {
    company: 'Autodesk Construction Solutions',
    role: 'Senior UX/UI Designer',
    period: 'May 2021 – Nov 2021',
    location: 'London',
    logo: '/images/logos/autodesk.png',
    color: '#94A3B8',
    url: 'https://www.autodesk.com/',
    summary:
      'Designed complex cloud SaaS construction-management workflows and standardised Figma prototyping practices.',
    highlights: [
      'Delivered research, ideation, UX mapping, wireframing, and prototyping for complex SaaS construction-management workflows.',
      'Created a bespoke wireframe library and file-structure standard; mentored the design team in Figma and prototyping practices.'
    ]
  },
  {
    company: "Sainsbury's Digital, Tech and Data",
    role: 'Lead Product Designer / UI Developer',
    period: 'Mar 2019 – Apr 2021',
    location: 'Milton Keynes',
    logo: '/images/logos/sainsburys.png',
    color: '#FB923C',
    url: 'https://www.sainsburys.co.uk/',
    summary:
      'Owned end-to-end UX/UI design and contributed production React, TypeScript, and Storybook code for an internal call-centre operations platform.',
    highlights: [
      'Owned end-to-end UX/UI design for an internal call-centre operations platform from discovery and prototyping through delivery and iteration.',
      'Partnered with product, BA, and engineering teams while contributing hands-on React, TypeScript, and Redux code and maintaining unit-tested Storybook components.'
    ]
  }
];

export const earlierExperience = [
  {
    company: 'Semantic Integration (Pearson)',
    role: 'UX/UI Consultant',
    period: 'Jan 2019 – Feb 2019',
    location: 'London',
    summary:
      'Led UX research, information architecture, usability testing, and high-fidelity UI delivery for an internal Pearson asset-management application.'
  },
  {
    company: 'Affinion International',
    role: 'Lead Front-end Designer / Developer',
    period: 'Jul 2014 – Nov 2018',
    location: 'Slough',
    summary:
      'Designed and built greenfield FinTech loyalty websites and mobile interfaces with React/Redux (NatWest, RBS, Mastercard) while mentoring junior UX/UI designers.'
  },
  {
    company: 'Superdrug',
    role: 'Web Designer / Developer',
    period: 'Jul 2012 – Jul 2014',
    location: 'London',
    summary:
      'Designed and developed the core e-commerce website, campaign microsites, and responsive email experiences using HTML, CSS, JavaScript, and JSON.'
  },
  {
    company: 'Coral & Kaplan International',
    role: 'Visual & UI Designer / Developer',
    period: 'Aug 2010 – Jun 2012',
    location: 'London',
    summary:
      'Delivered responsive web interfaces, digital campaigns, and cross-browser front-end builds across gaming and international education platforms.'
  }
];

export const brands = [
  { name: 'dunnhumby', logo: '/images/logos/dunnhumby.png', height: '24px' },
  { name: 'BPP', logo: '/images/logos/bpp.png', height: '28px' },
  { name: 'Alchemy', logo: '/images/logos/alchemy.svg', height: '22px' },
  { name: 'Fold7', logo: '/images/logos/fold7.svg', height: '18px' },
  { name: 'Regus', logo: '/images/logos/regus.svg', height: '36px' },
  { name: 'British Gas', logo: '/images/logos/britishgas.png', height: '28px' },
  { name: 'Autodesk', logo: '/images/logos/autodesk.png', height: '20px' },
  { name: "Sainsbury's", logo: '/images/logos/sainsburys.png', height: '24px' },
  { name: 'Argos', logo: '/images/logos/argos.png', height: '24px' },
  { name: 'Pearson', logo: '/images/logos/pearson.svg', height: '38px' },
  { name: 'Mastercard', logo: '/images/logos/mastercard.png', height: '28px' },
  { name: 'NatWest', logo: '/images/logos/natwest.png', height: '24px' },
  { name: 'RBS', logo: '/images/logos/rbs.png', height: '24px' },
  { name: 'Superdrug', logo: '/images/logos/superdrug.png', height: '24px' }
];

export const skillGroups = [
  {
    category: 'Design Systems',
    description: 'Architecture, governance, and multi-brand foundations at enterprise scale.',
    items: [
      'Figma & Variables',
      'Design Tokens',
      'Storybook',
      'Code Connect',
      'Chromatic',
      'Multi-Brand Theming',
      'Governance & Contribution Models',
      'Documentation'
    ]
  },
  {
    category: 'AI & Design-to-Code',
    description: 'Bridging structured design knowledge directly with tokenised production code.',
    items: [
      'MCP Tooling',
      'Figma Make',
      'SKILL.md Workflows',
      'Structured Design Knowledge',
      'AI-Assisted Research',
      'AI-Ready Design Systems',
      'Localisation Automation'
    ]
  },
  {
    category: 'Front-End Engineering',
    description: 'Hands-on component architecture and production UI delivery.',
    items: [
      'React',
      'TypeScript',
      'Redux Toolkit',
      'CSS Modules',
      'Styled Components',
      'Tailwind CSS',
      'Sass',
      'HTML5 & CSS3',
      'JavaScript (ES6+)',
      'REST APIs'
    ]
  },
  {
    category: 'Quality, Accessibility & Research',
    description: 'Accessible-by-default engineering paired with user-centred product discovery.',
    items: [
      'Accessibility (WCAG AA)',
      'Localisation',
      'React Testing Library',
      'Unit Testing',
      'Git',
      'User Research & Usability Testing',
      'Information Architecture',
      'Prototyping & User Flows',
      'Agile / Scrum'
    ]
  }
];

export const toolStack = [
  { name: 'Figma', icon: '/images/tools/figma.png' },
  { name: 'Figma Make', icon: '/images/tools/figma-make.svg' },
  { name: 'MCP', icon: '/images/tools/mcp.svg' },
  { name: 'Code Connect', icon: '/images/tools/code-connect.svg' },
  { name: 'React', icon: '/images/tools/react.png' },
  { name: 'TypeScript', icon: '/images/tools/typescript.png' },
  { name: 'Storybook', icon: '/images/tools/storybook.png' },
  { name: 'Framer', icon: '/images/tools/framer.png' },
  { name: 'Zeroheight', icon: '/images/tools/zeroheight.png' },
  { name: 'Miro', icon: '/images/tools/miro.png' },
  { name: 'Git', icon: '/images/tools/git.png' },
  { name: 'JavaScript', icon: '/images/tools/js.png' }
];

export const leadershipHighlights = [
  {
    title: 'Governance & Contribution Models',
    detail:
      'Establishing clear decision frameworks, RFC rituals, contribution paths, and cross-functional adoption standards across product, design, and engineering.'
  },
  {
    title: 'Workshops & Design Critiques',
    detail:
      'Facilitating discovery workshops, structured critiques, and ways-of-working alignment sessions that build shared ownership across distributed teams.'
  },
  {
    title: 'Designer & Engineer Mentoring',
    detail:
      'Coaching designers in Figma architecture, prototyping, and accessibility while partnering closely with engineers on component APIs and front-end craft.'
  },
  {
    title: 'Design Operations & Tooling',
    detail:
      'Defining scalable Figma library conventions, documentation practices, and custom plugin tooling that remove everyday friction from product delivery.'
  },
  {
    title: 'Accessibility & Localisation Advocacy',
    detail:
      'Championing WCAG AA compliance, semantic token discipline, and multi-language readiness as built-in foundations rather than late-stage checks.'
  },
  {
    title: 'AI-Enabled Practice Enablement',
    detail:
      'Sharing structured playbooks, MCP pipelines, and skill-driven design-to-code patterns that help teams adopt AI responsibly while preserving system fidelity.'
  }
];

export const education = [
  {
    degree: 'MSc New Media Art & Design',
    institution: 'University of West London',
    period: '2009 – 2010'
  },
  {
    degree: 'BSc Computer Science',
    institution: 'University of Central Punjab',
    period: '1999 – 2002'
  }
];
