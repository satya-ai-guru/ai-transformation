export const SITE = {
  title: 'AI Transformation Playbook',
  subtitle: 'Satya Gunampalli · G5InfoTech',
  description:
    'Executive frameworks, the Human Advantage in the Age of AI, operating rhythms, agent architectures, and leadership overview decks for turning AI access into durable organizational advantage — by Satya Gunampalli and G5InfoTech.',
  author: 'Satya Gunampalli',
  org: 'G5InfoTech',
  email: 'Satya@G5InfoTech.com',
  githubUrl: 'https://github.com/satya-ai-guru/ai-transformation',
  liveUrl: 'https://satya-ai-guru.github.io/ai-transformation/',
};

export interface NavItem {
  label: string;
  href: string;
  shortLabel?: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Exec Deck', href: '/slides/' },
  { label: 'Framework', href: '/framework/' },
  { label: 'Human Advantage', href: '/individual/' },
  { label: 'Teams', href: '/teams/' },
  { label: 'AI Teammates', href: '/agents/' },
  { label: 'Measurement', href: '/measurement/' },
  { label: 'Cases', href: '/case-studies/' },
  { label: 'Library', href: '/library/' },
  { label: 'About', href: '/about/' },
];

export const TOOLKIT_NAV = {
  label: 'Executive Lab',
  href: '/toolkit/',
};
