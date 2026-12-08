export const SITE = {
  title: 'AI Transformation Playbook',
  subtitle: 'Satya Gunampalli · G5InfoTech',
  description:
    'Executive frameworks, the Human Advantage in the Age of AI, Developer Productivity, Spec-Driven Development (SDD), interactive AI-Native Enterprise Simulator, and leadership overview decks — by Satya Gunampalli and G5InfoTech.',
  author: 'Satya Gunampalli',
  org: 'G5InfoTech',
  email: 'Satya@G5InfoTech.com',
  githubUrl: 'https://github.com/satya-ai-guru/ai-transformation',
  liveUrl: 'https://satya-ai-guru.github.io/ai-transformation/',
};

export interface NavChildItem {
  label: string;
  href: string;
  desc: string;
  tag?: string;
  children?: NavChildItem[];
}

export interface NavItem {
  label: string;
  href: string;
  shortLabel?: string;
  dropdownHeader?: string;
  align?: 'left' | 'right';
  children?: NavChildItem[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Exec Deck', href: '/slides/' },
  {
    label: 'Framework',
    href: '/framework/',
    dropdownHeader: 'Organizational Framework & Simulator',
    align: 'left',
    children: [
      {
        label: 'Organizational AI Thesis',
        href: '/framework/',
        tag: 'Core Essay',
        desc: 'The Three Kinds of Work, Coordination Trap, Useful Subtraction, Privacy & CFO Economics.',
      },
      {
        label: 'Executive Transformation Simulator',
        href: '/simulator/',
        tag: '3 Companies ▸',
        desc: '5-state browser strategy game from individual AI to governed agent swarms & live CFO ROI.',
        children: [
          {
            label: 'ApexFin Solutions (150 Staff)',
            href: '/simulator/?org=midmarket',
            tag: 'Mid-Market',
            desc: '$28M payroll · 40/53/7 baseline mix · High agility, fast 90-day habits.',
          },
          {
            label: 'NovaCloud Systems (500 Staff)',
            href: '/simulator/?org=growth',
            tag: 'Growth Tech',
            desc: '$96M payroll · 35/59/6 baseline mix · Resolve speed-vs-architecture tension.',
          },
          {
            label: 'GlobalCore Financial (1,200 Staff)',
            href: '/simulator/?org=enterprise',
            tag: 'Enterprise',
            desc: '$240M payroll · 31/63/6 baseline mix · Golden Path & $18M+ annual ROI upside.',
          },
          {
            label: 'All Companies & 5-State Guide',
            href: '/simulator/',
            tag: 'Overview',
            desc: 'Compare all 3 org profiles and read the full breakdown of States 01–05.',
          },
        ],
      },
    ],
  },
  { label: 'Human Advantage', href: '/individual/' },
  { label: 'Teams', href: '/teams/' },
  { label: 'AI Teammates', href: '/agents/' },
  {
    label: 'Dev Productivity',
    href: '/dev-productivity/',
    dropdownHeader: 'Dev Productivity & Spec-Driven Development',
    align: 'right',
    children: [
      {
        label: 'Dev Productivity & Future of SDLC',
        href: '/dev-productivity/',
        tag: 'Eng 3.0',
        desc: 'The 16% coding rule, AI-native SDLC, Engineering Intelligence & Golden Path scale architecture.',
      },
      {
        label: 'Spec-Driven Development (SDD)',
        href: '/spec-driven-development/',
        tag: 'Frameworks + Repos',
        desc: 'Power inversion, 3 maturity levels, 8 verified GitHub frameworks, SDD metrics & 90-day roadmap.',
      },
      {
        label: 'Measurement & Engineering Integrity',
        href: '/measurement/',
        tag: 'Metrics',
        desc: 'Three-Layer & 5-Layer stacks, SPACE, DORA, Defect Escape Rate, AI Revert % & 6 SEI platforms.',
      },
      {
        label: 'FinCore Case Study & ROI Proof',
        href: '/case-studies/',
        tag: 'Field Proof',
        desc: '150-engineer controlled pilot (−22% cycle time, $2.3M value) & cohort benchmarks.',
      },
      {
        label: '10x Engineering Roadmap',
        href: '/dev-productivity/#roadmap',
        tag: 'Roadmap',
        desc: '6-month enterprise scaling timeline (1,200-dev model) & 8-phase compounding 10x playbook.',
      },
    ],
  },
  { label: 'Library', href: '/library/' },
  { label: 'About', href: '/about/' },
];

export const TOOLKIT_NAV = {
  label: 'Executive Lab',
  href: '/toolkit/',
};
