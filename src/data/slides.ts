export interface SlideMeta {
  id: number;
  code: string;
  section: 'Context & Thesis' | 'The 3-Layer System' | 'Governance & Proof' | 'Leadership Roadmap';
  kicker: string;
  title: string;
  subtitle: string;
  takeaway: string;
  speakerNotes: string;
  discussionPrompt: string;
}

export const EXECUTIVE_SLIDES: SlideMeta[] = [
  {
    id: 1,
    code: '01',
    section: 'Context & Thesis',
    kicker: 'Executive Overview · AI Transformation & Human Leadership',
    title: 'The Human Advantage & AI-Native Operating Models',
    subtitle:
      'Turning abundant machine intelligence into durable organizational advantage — and a practical blueprint for leadership teams to design their own transformation roadmap.',
    takeaway: 'Satya Gunampalli · G5InfoTech · December 2026',
    speakerNotes:
      'Set the framing for the executive team: this is not a vendor demo or a software training update. It is an operating-model briefing on why identical AI access produces diverging outcomes—and how leadership can sequence a pragmatic 90-day transformation.',
    discussionPrompt:
      'Before we start: if our competitors buy the exact same AI models next quarter, what will make our execution meaningfully better than theirs?',
  },
  {
    id: 2,
    code: '02',
    section: 'Context & Thesis',
    kicker: 'The Strategic Context · The Emerging Paradox',
    title: 'Identical AI Access Is Widening—Not Narrowing—the Performance Gap',
    subtitle:
      'One professional delivers category-defining strategy and elegant systems; another produces polished mediocrity at industrial speed.',
    takeaway:
      'As output cost collapses toward zero, advantage shifts from producing work to recognizing, framing, directing, evaluating, and elevating work.',
    speakerNotes:
      'Anchor the room in empirical reality: buying licenses leaves ~60% of users stuck in shallow search-like habits while 58–63% of enterprise capacity remains trapped in "work on work." Tool fluency commoditizes fast; human thinking quality does not.',
    discussionPrompt:
      'Where in our organization are we seeing genuine breakthroughs versus high-speed average output?',
  },
  {
    id: 3,
    code: '03',
    section: 'Context & Thesis',
    kicker: 'Leadership Mindset · Five Operating Shifts',
    title: 'How Leaders Must Rethink Work: From Task Producer to Intelligence Director',
    subtitle:
      'Thriving in the AI era requires migrating from legacy manual production to cognitive direction, verification, and system design.',
    takeaway:
      'Automating an unnecessary process only lets you do the wrong thing faster. Redesign precedes acceleration.',
    speakerNotes:
      'Walk down the five dimensions. Emphasize that leaders cannot delegate problem framing, quality standards, or outcome accountability to probabilistic models. The executive job shifts from managing activity to directing abundant intelligence.',
    discussionPrompt:
      'Which of these five shifts represents the biggest cultural gap for our senior managers today?',
  },
  {
    id: 4,
    code: '04',
    section: 'Context & Thesis',
    kicker: 'Organizational Design · The Three Kinds of Work',
    title: 'Break the Coordination Trap to Unlock the Meta-Work Dividend',
    subtitle:
      'Most enterprises spend 58–63% of effort on "work on work." AI’s structural prize is absorbing coordination so leaders can redesign the system itself.',
    takeaway:
      'Work creates value. Work on work coordinates it. Meta work improves how value is created.',
    speakerNotes:
      'Contrast incremental optimization (writing status decks faster) with Meta Work (asking whether the status deck or recurring meeting should exist at all—citing Shopify’s calendar purge and Amazon’s six-page memo).',
    discussionPrompt:
      'If we froze all recurring status meetings and reports for two weeks, which ones would genuinely be reinstated to protect a named decision?',
  },
  {
    id: 5,
    code: '05',
    section: 'The 3-Layer System',
    kicker: 'Unifying Architecture · How Capabilities Compound',
    title: 'Why Tools Alone Fail: Three Compounding Layers of Transformation',
    subtitle:
      'Durable advantage connects Individual Human Advantage, a Disciplined Team Operating System, and Context-Connected AI Teammates on a governed foundation.',
    takeaway:
      'Licenses without team cadence create isolated enthusiasts; agents without living context and quality guardrails create faster technical debt.',
    speakerNotes:
      'Explain why sequence matters. Organizations frequently jump straight to autonomous agents before establishing individual judgment, verification habits, and team-level workflow discipline.',
    discussionPrompt:
      'Which of the three layers is currently our weakest link—and what breaks if we skip ahead?',
  },
  {
    id: 6,
    code: '06',
    section: 'The 3-Layer System',
    kicker: 'Layer 01 · The Human Advantage in the Age of AI',
    title: 'The 5-Layer Human Capability Stack & Eight Foundational Competencies',
    subtitle:
      'Hands-on AI tooling occupies only one layer of the stack. Strategic differentiation sits at the top: Vision, Judgment, and Taste.',
    takeaway:
      'Cultivate Taste, Vision, Clarity of Thought, and Judgment alongside Systems Thinking, Agent Orchestration, Curiosity, and Executive Influence.',
    speakerNotes:
      'Highlight the two top tiers (Vision & Direction; Judgment & Taste) as the scarcest enterprise assets. Mention the Adversarial Self-Critique technique: never equate fluent confidence with correctness.',
    discussionPrompt:
      'How do we raise our organization’s internal quality bar above what frontier AI produces by default?',
  },
  {
    id: 7,
    code: '07',
    section: 'The 3-Layer System',
    kicker: 'Layer 02 · Team Operating System',
    title: 'Scale Adoption from 60% to 90%+ Through Five Ratio-Scaled Disciplines',
    subtitle:
      'Stop running AI as a training campaign. Build weekly operating habits anchored by peer champions, real workflow challenges, and a 30-minute Friday review.',
    takeaway:
      '1 embedded peer champion per 15–20 employees (with 2 protected hrs/wk) outperforms centralized IT workshops every time.',
    speakerNotes:
      'Walk through the 5 disciplines and stress the trust guardrail: publish adoption scores strictly in team aggregate—never inspect raw prompts or rank individuals by usage counts.',
    discussionPrompt:
      'Who are the respected domain practitioners across each function who could serve as peer champions next month?',
  },
  {
    id: 8,
    code: '08',
    section: 'The 3-Layer System',
    kicker: 'Layer 03 · Long-Running & Context-Connected AI Teammates',
    title: 'Operating Model for Persistent, Verified Autonomous Agents',
    subtitle:
      'Move beyond stateless chat tabs to hierarchical agent teams wired into live systems of record—with mandatory verification gates and human sign-off.',
    takeaway:
      'Never assign an unstructured monolithic problem to a single agent. Separate orchestration, execution, testing, and adversarial critique.',
    speakerNotes:
      'Explain the four-tier model (Human Director → Lead Orchestrator → Research / Engineering / Testing / Critic Agents → Verification Gates) and the Klarna lesson: financial, security, regulatory, and high-stakes customer decisions stay firmly in human hands.',
    discussionPrompt:
      'Which single high-volume coordination workflow (status synthesis, doc updates, incident RCA) is safest to pilot as our first context-connected agent?',
  },
  {
    id: 9,
    code: '09',
    section: 'Governance & Proof',
    kicker: 'Measurement, Privacy & CFO Economics',
    title: 'Eliminate Adoption Theater, Shadow AI, and Unverifiable ROI',
    subtitle:
      'Pair velocity with non-negotiable quality guardrails, zero-retention sandboxes, and CFO-grade capacity redeployment math.',
    takeaway:
      'FinCore field proof (150 engineers, 8-week controlled pilot): −22% cycle time, zero defect escape regression, and $2.3M productivity value.',
    speakerNotes:
      'Stress two CFO rules: never call "hours saved" direct P&L savings unless payroll falls—track Capacity Redeployed instead—and budget 30–40% above license fees for integration, enablement, and governance.',
    discussionPrompt:
      'Are our current AI metrics rewarding activity volume (prompts/lines of code) or verified delivery and quality outcomes?',
  },
  {
    id: 10,
    code: '10',
    section: 'Leadership Roadmap',
    kicker: 'How Leadership Designs Its Own Roadmap',
    title: 'Five Sequencing Principles for Building an Org-Specific AI Roadmap',
    subtitle:
      'Every company starts from a different maturity level. Use a diagnostic-first sequence instead of copying a generic vendor checklist.',
    takeaway:
      'Diagnose maturity → Subtract waste → Run dual-track 90-day sprints → Enforce verification gates → Compound into living context.',
    speakerNotes:
      'Guide executives on how to tailor their own roadmap: first score Level 1–5 readiness and map work-mix; then pick 3–5 concrete workflows per department rather than boiling the ocean.',
    discussionPrompt:
      'Where do we honestly sit on the Level 1–5 maturity ladder today—and what single bottleneck must we remove before scaling?',
  },
  {
    id: 11,
    code: '11',
    section: 'Leadership Roadmap',
    kicker: 'Executable Blueprint · Dual-Track 90-Day Plan',
    title: 'The Dual-Track 90-Day Transformation Roadmap',
    subtitle:
      'Synchronize Individual Capability Acceleration (Track A) with the Team Operating System Rollout (Track B) across three 30-day horizons.',
    takeaway:
      'By Day 90: leaders ship validated pilot solutions, teams cross 90% meaningful weekly adoption, and top workflows graduate to governed agents.',
    speakerNotes:
      'Show how the whitepaper’s 90-Day Capability Sprint (Thinking & Taste → Orchestration → Pilot Impact) locks directly into the 90-Day Organizational Rollout (Baseline & Champions → Weekly Challenges → Institutionalized Ownership).',
    discussionPrompt:
      'Who owns Track A (leadership capability bar) and Track B (weekly team operating cadence) across our first 90 days?',
  },
  {
    id: 12,
    code: '12',
    section: 'Leadership Roadmap',
    kicker: 'Executive Action Plan · Starting Monday',
    title: 'Six Decisions for Your Next Leadership Offsite',
    subtitle:
      'Turn this framework into measurable organizational momentum in the next 14 days—without waiting for a multi-quarter reorganization.',
    takeaway:
      'The leaders who prevail will not run the most prompts—they will raise the standard of human thinking high enough to direct machine intelligence toward work that endures.',
    speakerNotes:
      'Close with concrete next steps. Invite the executive team to run the 3-Minute Readiness Diagnostic and 90-Day Program Sizer live in the Executive Lab right after the session to lock in headcount ratios and Day-14 milestones.',
    discussionPrompt:
      'Which two decisions on this slide can we assign named executive owners to before we leave the room today?',
  },
];
