export interface OperatingShiftRow {
  dimension: string;
  legacy: string;
  aiEra: string;
}

export interface CapabilityItem {
  number: string;
  part: 'Part I · Cognitive & Strategic Core' | 'Part II · Systems, Orchestration & Impact';
  title: string;
  subtitle: string;
  summary: string;
  highlights: { label: string; detail: string }[];
  callout?: {
    kicker: string;
    title: string;
    body: string;
    variant: 'navy' | 'amber' | 'emerald';
  };
}

export interface StackLayer {
  level: string;
  name: string;
  description: string;
  tier: 'Strategic Differentiation (Scarcest Value)' | 'Execution & Systemic Leverage';
  color: string;
  widthPct: number;
}

export interface VerificationGateRow {
  domain: string;
  gates: string;
}

export interface SprintPhase {
  phase: string;
  days: string;
  title: string;
  accent: string;
  bgTint: string;
  actions: string[];
  deliverable: string;
}

export const HUMAN_ADVANTAGE_META = {
  title: 'The Human Advantage in the Age of AI',
  subtitle:
    'Developing Taste, Vision, Judgment, and Clarity of Thought When Intelligence Becomes Abundant',
  date: 'December 2026',
  author: 'Satya Gunampalli',
  signatureQuote:
    'As the cost of generating output collapses toward zero, the human advantage shifts from the ability to produce work to the ability to recognize, define, direct, evaluate, and elevate work.',
  concludingQuote:
    'History rarely rewards those who merely adopt new tools faster than their peers; it rewards those who rethink what becomes possible once those tools exist.',
};

export const OPERATING_SHIFT_TABLE: OperatingShiftRow[] = [
  {
    dimension: 'Primary Bottleneck',
    legacy: 'Speed and capacity of manual execution',
    aiEra: 'Clarity of problem framing and quality of selection',
  },
  {
    dimension: 'Core Differentiation',
    legacy: 'Domain recall, tool proficiency, output volume',
    aiEra: 'Taste, first-principles vision, and rigorous judgment',
  },
  {
    dimension: 'Nature of Work',
    legacy: 'Performing discrete, sequential tasks',
    aiEra: 'Orchestrating interconnected systems and autonomous agents',
  },
  {
    dimension: 'Quality Control',
    legacy: 'Inspecting personal craft at completion',
    aiEra: 'Designing independent verification gates and challenging logic',
  },
  {
    dimension: 'Leadership Value',
    legacy: 'Managing headcount and activity metrics',
    aiEra: 'Directing abundant intelligence toward validated business outcomes',
  },
];

export const EIGHT_CAPABILITIES: CapabilityItem[] = [
  {
    number: '01',
    part: 'Part I · Cognitive & Strategic Core',
    title: 'Develop Taste',
    subtitle: 'The scarce ability to recognize excellence when options are infinite',
    summary:
      'In an executive context, taste is not aesthetic whim; it is the sharpened faculty to distinguish what is truly exceptional from what is merely competent, and what is subtly flawed from what is structurally sound. When generating ten strategic options or fifty interface concepts costs virtually nothing, discernment becomes the enterprise’s scarcest asset.',
    highlights: [
      {
        label: 'Study Exceptional Exemplars',
        detail:
          'Dissect the finest architectures, business models, and transformations in your domain. Ask: Why does this endure? What did the creator deliberately omit?',
      },
      {
        label: 'Contrast Mastery Against Mediocrity',
        detail:
          'Instruct AI to generate three tiers of a solution—mediocre, good, and exceptional—and explicitly analyze the structural gaps between them.',
      },
      {
        label: 'Build & Invite Rigorous Critique',
        detail:
          'Ship real artifacts and expose them to candid critique from domain experts to raise your internal quality bar decisively above AI defaults.',
      },
    ],
  },
  {
    number: '02',
    part: 'Part I · Cognitive & Strategic Core',
    title: 'Develop Vision',
    subtitle: 'Seeing non-obvious possibilities before they become consensus',
    summary:
      'AI excels at optimizing within a bounded problem space; humans must own the higher-order work of choosing which problem spaces deserve to exist. Visionary leaders stop asking how to trim 15% from a legacy workflow and ask what becomes viable when cognitive labor approaches zero marginal cost.',
    highlights: [
      {
        label: 'First-Principles Inquiry',
        detail:
          'Interrogate institutional dogma—reimagining entire operating models when autonomous agents continuously track execution, dependencies, and delivery risk.',
      },
      {
        label: 'Cross-Disciplinary Synthesis',
        detail:
          'Generate breakthrough value at the intersection of fields: AI agents + org psychology, software engineering + behavioral economics, observability + autonomous ops.',
      },
      {
        label: 'Possibility-Backward Design',
        detail:
          'Envision what next-generation intelligence unlocks and work backward to define the concrete architecture you can start building today.',
      },
    ],
  },
  {
    number: '03',
    part: 'Part I · Cognitive & Strategic Core',
    title: 'Develop Clarity of Thought',
    subtitle: 'Precision of intent turns AI into an execution engine',
    summary:
      'The most common bottleneck in enterprise AI adoption is not model capability—it is muddled human thinking. Amorphous mandates produce fluent, authoritative prose that fails to solve the actual problem. Clarity requires defining seven elements before delegating: exact problem, economic/strategic stakes, who feels the pain, measurable success, hard constraints, assumptions, and proof criteria.',
    highlights: [
      {
        label: 'Weak Mandate',
        detail: '“Design an AI-powered enterprise decision intelligence platform.”',
      },
      {
        label: 'Structured Decomposition',
        detail:
          'What consequential decisions do leaders actually make? Where are they documented? Which inputs shaped each call, what assumptions went unchallenged, and what outcomes materialized?',
      },
      {
        label: 'Strategic Payoff',
        detail:
          'Once decomposed, AI shifts from a conversational sounding board into a precision engine for market sizing, architecture design, rapid prototyping, and evaluation.',
      },
    ],
  },
  {
    number: '04',
    part: 'Part I · Cognitive & Strategic Core',
    title: 'Develop Judgment',
    subtitle: 'Knowing what to trust, what to interrogate, and what to reject',
    summary:
      'AI systems can be extraordinarily articulate and fundamentally wrong—weaving fabricated citations, unexamined premises, or incomplete data into executive-ready prose. Polish creates a powerful illusion of correctness. Never equate confidence with competence; accountability for high-impact decisions must remain squarely human.',
    highlights: [
      {
        label: 'Evidence-First Interrogation',
        detail:
          'Demand primary sources, surface hidden assumptions, probe omitted counter-evidence, and test what conditions would invalidate the recommendation.',
      },
      {
        label: 'Outcome vs. Activity Skepticism',
        detail:
          'An autonomous workflow that closes 100 tickets is not necessarily delivering 100 valuable outcomes—verify real-world impact independently.',
      },
    ],
    callout: {
      kicker: 'Executive Technique · Adversarial Self-Critique',
      title: 'Stress-Test AI Recommendations Before Acting',
      body: '“Assume your recommendation is fundamentally wrong. Construct the strongest possible counter-argument against it. Surface the hidden assumptions that would invalidate your conclusion, and specify exactly what additional evidence would force you to reverse course.”',
      variant: 'amber',
    },
  },
  {
    number: '05',
    part: 'Part II · Systems, Orchestration & Impact',
    title: 'Develop Systems Thinking',
    subtitle: 'Optimizing the entire enterprise value chain, not isolated tasks',
    summary:
      'AI makes discrete tasks dramatically cheaper, yet without systems thinking, local acceleration frequently degrades global performance. Map dependencies, bottlenecks, feedback loops, failure modes, incentives, and second-order consequences across the entire delivery value chain.',
    highlights: [
      {
        label: 'Software Delivery Trap',
        detail:
          'Automating code generation without elevating specification quality simply accelerates the production of defective code.',
      },
      {
        label: 'Customer Experience Trap',
        detail:
          'Automating customer support without redesigning the experience merely delivers unhelpful answers at higher velocity.',
      },
      {
        label: 'Executive Reporting Trap',
        detail:
          'Automating leadership reporting without validating underlying data integrity enables organizations to make flawed decisions faster.',
      },
    ],
  },
  {
    number: '06',
    part: 'Part II · Systems, Orchestration & Impact',
    title: 'Master Long-Running AI Agents',
    subtitle: 'Transitioning from interactive prompting to continuous execution management',
    summary:
      'Enterprise AI is moving rapidly beyond short Q&A loops toward persistent, long-running agents that research, code, run test suites, analyze datasets, and coordinate peer agents over extended horizons. Managing this workforce shifts the human role from task executor to execution architect across six disciplines.',
    highlights: [
      {
        label: 'Outcome Directives & Persistent Context',
        detail:
          'Specify primary-source standards and maintain structured project briefs, architectural constraints, decision logs, risk registers, and live task state.',
      },
      {
        label: 'Hierarchical Delegation',
        detail:
          'Human Director sets vision and constraints → Lead Orchestrator plans and tracks state → specialized Research, Engineering, Testing, and Critic agents execute.',
      },
      {
        label: 'Verification Gates & Disciplined Governance',
        detail:
          'Embed objective domain validation gates alongside explicit scope boundaries, stop conditions, approval checkpoints, and escalation triggers.',
      },
    ],
  },
  {
    number: '07',
    part: 'Part II · Systems, Orchestration & Impact',
    title: 'Cultivate Intellectual Curiosity',
    subtitle: 'Converting rapid learning into tangible execution capability',
    summary:
      'As models and workflows evolve at breakneck speed, the half-life of static expertise shrinks. Continuous learning does not mean passively scrolling through daily AI news—it means mastering unfamiliar domains rapidly and converting comprehension directly into working creation.',
    highlights: [
      {
        label: 'AI as On-Demand Socratic Tutor',
        detail:
          'Demand multi-level explanations, run simulated expert debates, and invite structured critiques of your own mental models.',
      },
      {
        label: 'Build to Compound Knowledge',
        detail:
          'If you study autonomous agents, build one. If you explore distributed systems or financial modeling, implement a working prototype.',
      },
    ],
  },
  {
    number: '08',
    part: 'Part II · Systems, Orchestration & Impact',
    title: 'Communicate with Influence',
    subtitle: 'Translating clarity of thought into organizational alignment',
    summary:
      'As individual execution leverage expands, communication becomes a force multiplier rather than a soft skill. Building an extraordinary solution is only half the equation; driving adoption requires aligning stakeholders around why it matters, why the chosen path wins, and what decision comes next.',
    highlights: [
      {
        label: 'Crisp Executive Artifacts',
        detail:
          'Distill intricate technical and strategic realities into structured memos, visual models, and evidence-backed arguments.',
      },
      {
        label: 'Unmistakably Human Conviction',
        detail:
          'AI can sharpen prose and polish formatting—but the structure, strategic accountability, and conviction of the argument must remain human.',
      },
    ],
  },
];

export const CAPABILITY_STACK_LAYERS: StackLayer[] = [
  {
    level: '05',
    name: 'Vision & Direction',
    description: 'Seeing non-obvious possibilities and defining meaningful outcomes',
    tier: 'Strategic Differentiation (Scarcest Value)',
    color: '#102b4d',
    widthPct: 68,
  },
  {
    level: '04',
    name: 'Judgment & Taste',
    description: 'Recognizing excellence, verifying truth, assessing risk and opportunity',
    tier: 'Strategic Differentiation (Scarcest Value)',
    color: '#184070',
    widthPct: 76,
  },
  {
    level: '03',
    name: 'Systems & Problem Thinking',
    description: 'Decomposing ambiguity, managing dependencies, designing coherent systems',
    tier: 'Execution & Systemic Leverage',
    color: '#006c99',
    widthPct: 84,
  },
  {
    level: '02',
    name: 'AI Orchestration',
    description: 'Directing tools, long-running agents, persistent context, and verification gates',
    tier: 'Execution & Systemic Leverage',
    color: '#047857',
    widthPct: 92,
  },
  {
    level: '01',
    name: 'Learning & Execution',
    description: 'Continuous experimentation, rapid prototyping, testing, and iteration',
    tier: 'Execution & Systemic Leverage',
    color: '#334155',
    widthPct: 100,
  },
];

export const VERIFICATION_GATES: VerificationGateRow[] = [
  {
    domain: 'Software Engineering',
    gates:
      'Clean compilation; automated unit/integration test pass rates; edge-case coverage; security review; strict requirements traceability.',
  },
  {
    domain: 'Strategic Research',
    gates:
      'Authoritative primary sources; explicit claim-to-evidence mapping; acknowledgment of conflicting findings; verified dates and statistics.',
  },
  {
    domain: 'Business Analysis',
    gates:
      'Reproducible calculations; transparent, explicit assumptions; multi-scenario sensitivity testing; evidence-backed executive recommendations.',
  },
];

export const CAPABILITY_SPRINT_90: SprintPhase[] = [
  {
    phase: 'Phase 1 · Foundation',
    days: 'Days 1–30',
    title: 'Sharpen Thinking & Taste',
    accent: 'var(--brand-navy)',
    bgTint: 'var(--bg-tint-navy)',
    actions: [
      'Study one exemplary product, business model, or technical architecture every day and write a concise brief explaining why it excels.',
      'Select one complex, ambiguous problem in your domain and decompose it into clear sub-problems, constraints, and success metrics.',
      'Use AI strictly as an intellectual sparring partner—instructing it to critique your reasoning and surface opposing viewpoints before finalizing conclusions.',
    ],
    deliverable: '20 written excellence analyses + 1 rigorously defined, high-value problem statement.',
  },
  {
    phase: 'Phase 2 · Execution',
    days: 'Days 31–60',
    title: 'Master AI Orchestration',
    accent: 'var(--brand-azure-ink)',
    bgTint: 'var(--bg-tint-azure)',
    actions: [
      'Design and deploy multi-tool workflows backed by persistent project instructions, architectural context, and structured decision logs.',
      'Experiment with long-running autonomous agents—delegating research, implementation, testing, and adversarial critique to specialized roles.',
      'Embed independent quality gates and measure how much human intervention each workflow requires to reach production-grade reliability.',
    ],
    deliverable: '3 working, repeatable AI-powered workflows delivering measurable productivity or quality gains.',
  },
  {
    phase: 'Phase 3 · Creation',
    days: 'Days 61–90',
    title: 'Build & Validate Meaningful Impact',
    accent: 'var(--meta-color)',
    bgTint: 'var(--bg-tint-emerald)',
    actions: [
      'Target a tangible business or organizational bottleneck and validate its root causes using multiple independent primary sources.',
      'Architect and build a working prototype or pilot solution using orchestrated AI agents, enforcing end-to-end verification standards.',
      'Deploy with real stakeholders, measure actual outcomes against baseline metrics, iterate on candid feedback, and present an executive business case.',
    ],
    deliverable: '1 deployed, user-validated pilot solution + documented outcome metrics + executive adoption brief.',
  },
];
