export interface BookPart {
  part: string;
  title: string;
  summary: string;
  chapters: { number: number; title: string; focus: string }[];
}

export const BOOK_PARTS: BookPart[] = [
  {
    part: 'Part I',
    title: 'Understanding Developer Productivity',
    summary:
      'Exposes why activity metrics (lines of code, commits, story points) fail and introduces engineering flow, reliability, and business impact as the true foundation.',
    chapters: [
      { number: 1, title: 'The Productivity Paradox in Modern Engineering', focus: 'Activity vs. value creation and the cognitive load crisis.' },
      { number: 2, title: 'The Evolution of Developer Productivity', focus: 'From tooling and DevOps to the fourth wave: AI-augmented engineering.' },
      { number: 3, title: 'What High-Performing Engineering Organizations Actually Measure', focus: 'Flow, reliability, DevEx signals, and organizational learning metrics.' },
    ],
  },
  {
    part: 'Part II',
    title: 'The Developer Experience System',
    summary:
      'Maps hidden friction across the software lifecycle and shows how Internal Developer Platforms and golden paths eliminate systemic drag before AI is layered on.',
    chapters: [
      { number: 4, title: 'The Hidden Cost of Developer Friction', focus: 'Developer friction mapping across search, approvals, debugging, and pipelines.' },
      { number: 5, title: 'Platform Engineering and Internal Developer Platforms', focus: 'Self-service infrastructure, standardized environments, and golden paths.' },
      { number: 6, title: 'Engineering Flow: The Core of Productivity', focus: 'Optimizing end-to-end idea-to-production flow over local coding speed.' },
    ],
  },
  {
    part: 'Part III',
    title: 'AI and the New Engineering Intelligence',
    summary:
      'Charting the progression from prompt-driven coding copilots to specialized engineering agents—and cultivating AI Power Users who orchestrate them.',
    chapters: [
      { number: 7, title: 'How AI Is Transforming Software Development', focus: 'Capabilities and realistic limits across coding, testing, debugging, and design.' },
      { number: 8, title: 'From Copilots to AI Engineering Agents', focus: 'Code review, test generation, living docs, incident analysis, and knowledge agents.' },
      { number: 9, title: 'The AI Power User Developer', focus: 'Mindset, context prompting, verification rigor, and personal workflow automation.' },
    ],
  },
  {
    part: 'Part IV',
    title: 'Measuring AI-Driven Productivity',
    summary:
      'Establishes balanced, game-resistant telemetry platforms that connect repository, pipeline, incident, and survey signals into a single view of engineering intelligence.',
    chapters: [
      { number: 10, title: 'New Metrics for the AI Engineering Era', focus: 'AI leverage, throughput, cognitive load reduction, and quality tension metrics.' },
      { number: 11, title: 'Building a Developer Productivity Data Platform', focus: 'Treating engineering effectiveness as an observable system.' },
    ],
  },
  {
    part: 'Part V',
    title: 'Driving AI Adoption in Engineering Organizations',
    summary:
      'Dissects why most rollouts stall as "adoption theater" and lays out structured change management, peer communities of practice, and phased roadmaps.',
    chapters: [
      { number: 12, title: 'Why Most AI Adoption Programs Fail', focus: 'Tool-first rollouts, misaligned incentives, and weak leadership alignment.' },
      { number: 13, title: 'Leading the Organizational Transformation', focus: 'Augmentation narrative, communities of practice, and cultural safety.' },
      { number: 14, title: 'The Future of Software Engineering & Transformation Roadmaps', focus: 'From syntax to system design, 30/90-day pilots, and ethical governance.' },
    ],
  },
  {
    part: 'Part VI',
    title: 'Building the 10x AI-Native Organization',
    summary:
      'Brings platform, agents, culture, and continuous intelligence together into an 8-phase playbook for compounding organizational advantage.',
    chapters: [
      { number: 15, title: 'The Playbook for Achieving 10x Engineering Productivity', focus: '8-phase compounding roadmap from baseline to continuous optimization.' },
      { number: 16, title: 'The AI-Native Engineering Organization', focus: 'Continuous intelligence, evolving roles, and accelerated organizational learning.' },
      { number: 17, title: 'The Future of Software Engineering in the Age of AI', focus: 'Collaborative intelligence, autonomous agents, and human creative judgment.' },
    ],
  },
];
