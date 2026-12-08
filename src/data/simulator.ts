export interface WorkMix {
  workPct: number;
  coordPct: number;
  metaPct: number;
}

export interface OrgProfile {
  id: 'midmarket' | 'growth' | 'enterprise';
  name: string;
  label: string;
  employees: number;
  engineers: number;
  annualPayrollM: number;
  aiBudgetM: number;
  tagline: string;
  startingChallenge: string;
  baselineMix: WorkMix;
}

export interface DecisionDelta {
  valueMFactor: number;       // multiplier of annualPayrollM unlocked as verified capacity value
  debtSavedMFactor: number;   // multiplier of annualPayrollM in tech debt / rework averted
  cycleTimeDelta: number;     // negative = faster (e.g. -8 means 8% faster)
  qualityDelta: number;       // -25 to +20
  trustDelta: number;         // -25 to +20
  adoptionDelta: number;      // percentage points
  workDelta: number;          // percentage points shift to Value Creation
  coordDelta: number;         // percentage points shift to Work on Work (negative = good)
  metaDelta: number;          // percentage points shift to Meta Work
  roiBoostPct: number;        // 3-year ROI % contribution
}

export interface DecisionOption {
  id: 'A' | 'B' | 'C';
  title: string;
  badge: string;
  summary: string;
  qualityTier: 'optimal' | 'cautious' | 'trap';
  outcomeHeadline: string;
  boardReaction: string;
  frameworkLesson: string;
  frameworkLinkLabel: string;
  frameworkLinkHref: string;
  delta: DecisionDelta;
}

export interface SimLevel {
  level: number;
  code: string;
  shortName: string;
  stageName: string;
  quarter: string;
  themeColor: string;
  stateSummary: string;
  whyTeamsStall: string;
  workMixShiftFocus: string;
  unlockGoal: string;
  headline: string;
  situation: string;
  stakeholderQuote: {
    speaker: string;
    role: string;
    quote: string;
  };
  humanRoleTitle: string;
  humanTasks: string[];
  agentRoleTitle: string;
  agentTasks: string[];
  swarmTopology: string[];
  options: DecisionOption[];
}

export const ORG_PROFILES: OrgProfile[] = [
  {
    id: 'midmarket',
    name: 'ApexFin Solutions',
    label: 'Mid-Market Innovator',
    employees: 150,
    engineers: 65,
    annualPayrollM: 28,
    aiBudgetM: 0.9,
    tagline: 'Short decision chains, high agility, zero appetite for wasted license spend.',
    startingChallenge: 'Coordination is already taking 53% of the week; one visible 90-day win can transform habits company-wide.',
    baselineMix: { workPct: 40, coordPct: 53, metaPct: 7 },
  },
  {
    id: 'growth',
    name: 'NovaCloud Systems',
    label: 'Growth-Stage Tech Enterprise',
    employees: 500,
    engineers: 220,
    annualPayrollM: 96,
    aiBudgetM: 3.4,
    tagline: 'Scaling fast—coordination overhead is exploding and architects fear AI rework.',
    startingChallenge: 'Cross-team dependencies pushed Work on Work to 59%; executive speed mandates clash with architectural integrity.',
    baselineMix: { workPct: 35, coordPct: 59, metaPct: 6 },
  },
  {
    id: 'enterprise',
    name: 'GlobalCore Financial',
    label: 'Enterprise Technology Division',
    employees: 1200,
    engineers: 650,
    annualPayrollM: 240,
    aiBudgetM: 8.5,
    tagline: 'Complex legacy systems, strict compliance, and massive $18M+ annual ROI upside.',
    startingChallenge: 'Bureaucracy and status reporting consume 63% of capacity; requires a Golden Path LLM Gateway and 10% Champion Rule.',
    baselineMix: { workPct: 31, coordPct: 63, metaPct: 6 },
  },
];

export const SIM_LEVELS: SimLevel[] = [
  {
    level: 1,
    code: 'STATE 01',
    shortName: 'Individual Advantage',
    stageName: 'Individual Productivity → The Human Advantage',
    quarter: 'Quarter 1 · Days 1–30',
    themeColor: '#184070',
    stateSummary:
      'In State 01, the company has issued AI seats, yet most staff use AI like an occasional search engine while a handful of enthusiasts experiment informally. Output volume rises, but without shared standards, quality variance widens and shadow AI creeps in.',
    whyTeamsStall:
      'Leaders mistake tool access or prompt quotas for transformation—rewarding raw activity instead of taste, problem clarity, and verification.',
    workMixShiftFocus:
      'Clear shadow-AI friction and sharpen problem framing so individuals reclaim the first ~6–8% of wasted coordination overhead into value creation and early Meta Work.',
    unlockGoal:
      'Establish safe zero-retention sandboxes, psychological safety (aggregate telemetry only), and higher human thinking standards.',
    headline: 'The AI Productivity Paradox Hits Your Floor',
    situation:
      'You rolled out enterprise AI licenses 60 days ago. Usage stalled at 58% shallow prompting, manual coordination consumes over half the week, and two engineers just shipped unreviewed “vibe-coded” features that broke staging. Meanwhile, 10% of staff are quietly pasting proprietary docs into personal consumer accounts.',
    stakeholderQuote: {
      speaker: 'Marcus Vance',
      role: 'VP of Engineering',
      quote:
        '“We’re paying for seats across the org—why not mandate 50% AI-generated code and put weekly prompt counts on every manager’s dashboard?”',
    },
    humanRoleTitle: 'What Humans Do (State 01)',
    humanTasks: [
      'Shift from task producer to Intelligence Director',
      'Decompose ambiguous problems clearly before prompting',
      'Practice Taste & Adversarial Self-Critique on AI drafts',
      'Verify truth independently—never equate polish with correctness',
    ],
    agentRoleTitle: 'What AI Agents Do (State 01)',
    agentTasks: [
      'Stateless chat & IDE autocomplete inside single files',
      'Draft boilerplate code, test stubs & first-pass memos',
      'Act as on-demand Socratic sparring partner for leaders',
      'Zero persistent org memory—humans copy-paste context',
    ],
    swarmTopology: ['Human Individual', 'Stateless Copilot', 'Single-Task Drafts'],
    options: [
      {
        id: 'A',
        title: 'Mandate 50% AI Code Quotas & Individual Prompt Leaderboards',
        badge: 'Command & Control',
        summary:
          'Tie quarterly reviews to AI usage rates and lines of AI-generated code to force rapid tool adoption across every squad.',
        qualityTier: 'trap',
        outcomeHeadline: 'Adoption Theater & The Rework Trap Erupt!',
        boardReaction:
          'Prompt counts soar to 94%, but engineers flood repos with bloated boilerplate to hit quotas. Senior architects drown in review queues, 38% of AI code gets deleted within 14 days, and psychological safety plummets.',
        frameworkLesson:
          'Never incentivize AI usage as a performance KPI. Track adoption strictly as an aggregate leading indicator—never an individual quota.',
        frameworkLinkLabel: 'See Three-Layer Metrics',
        frameworkLinkHref: '/measurement/',
        delta: {
          valueMFactor: 0.004,
          debtSavedMFactor: -0.015,
          cycleTimeDelta: 4,
          qualityDelta: -18,
          trustDelta: -22,
          adoptionDelta: 22,
          workDelta: -4,
          coordDelta: 6,
          metaDelta: -2,
          roiBoostPct: -25,
        },
      },
      {
        id: 'B',
        title: 'Freeze All AI Tools for 6 Months Pending a Legal Policy Overhaul',
        badge: 'Risk-Averse Pause',
        summary:
          'Suspend enterprise licenses until Legal and InfoSec finalize a 120-page governance manual covering every conceivable edge case.',
        qualityTier: 'cautious',
        outcomeHeadline: 'Shadow AI Moves Underground While Competitors Pull Ahead',
        boardReaction:
          'Zero official incidents are logged—because top performers switch to personal phones and shadow consumer tools. Delivery velocity stays flat while board members question your urgency.',
        frameworkLesson:
          'Blanket bans fail. Replace fear with Zero-Retention Enterprise Sandboxes and crisp Green / Amber / Red data tiers.',
        frameworkLinkLabel: 'Read Privacy Guardrails',
        frameworkLinkHref: '/framework/',
        delta: {
          valueMFactor: 0.002,
          debtSavedMFactor: 0.003,
          cycleTimeDelta: 0,
          qualityDelta: 3,
          trustDelta: -6,
          adoptionDelta: -14,
          workDelta: -1,
          coordDelta: 3,
          metaDelta: -2,
          roiBoostPct: -10,
        },
      },
      {
        id: 'C',
        title: 'Zero-Retention Sandbox + Leadership Taste Sprint + Aggregate Baseline',
        badge: 'Human Advantage Move',
        summary:
          'Publish Green/Amber/Red data rules, commit publicly to aggregate-only telemetry, and launch a 30-day Problem Decomposition & Adversarial Critique sprint.',
        qualityTier: 'optimal',
        outcomeHeadline: 'Shadow AI Collapses & Thinking Standards Rise',
        boardReaction:
          'Engineers trust the sandbox, shadow AI drops by 80%, and leaders start using AI as an adversarial sparring partner instead of an autocomplete crutch. Baseline telemetry earns instant architect buy-in.',
        frameworkLesson:
          'As output cost falls to zero, advantage belongs to leaders who raise human taste, clarity, and judgment before scaling automation.',
        frameworkLinkLabel: 'Explore The Human Advantage',
        frameworkLinkHref: '/individual/',
        delta: {
          valueMFactor: 0.022,
          debtSavedMFactor: 0.008,
          cycleTimeDelta: -6,
          qualityDelta: 9,
          trustDelta: 14,
          adoptionDelta: 14,
          workDelta: 5,
          coordDelta: -8,
          metaDelta: 3,
          roiBoostPct: 55,
        },
      },
    ],
  },
  {
    level: 2,
    code: 'STATE 02',
    shortName: 'AI-Powered Teams',
    stageName: 'Isolated Power Users → AI-Powered Teams',
    quarter: 'Quarter 2 · Days 31–90',
    themeColor: '#006c99',
    stateSummary:
      'In State 02, individual breakthroughs must become repeatable team operating habits. Instead of isolated power users, squads share reusable workflows, peer champions coach colleagues live, and unnecessary coordination meetings are subtracted before automation.',
    whyTeamsStall:
      'Organizations run passive training webinars instead of operating-model change, leaving adoption stuck near ~60% while executives and architects argue over metrics.',
    workMixShiftFocus:
      'A Shopify-style Subtraction Sprint plus peer-shared AI workflows slashes recurring status overhead (−11% Coord), shifting meaningful capacity into Value Creation (+6%) and Meta Work (+5%).',
    unlockGoal:
      'Reach 85–90%+ repeat team adoption backed by matched controlled pilot data and embedded Peer Champions (1 per 15–20 staff).',
    headline: 'Resolve the Executive-vs-Architect Standoff & Scale Team Habits',
    situation:
      'Your top 15% power users are saving 3.5+ hours/week, yet 60% of teams remain stuck in old habits and spend most of their week in recurring status meetings and manual decks. Your Principal Architect warns that blind scaling will corrupt core systems.',
    stakeholderQuote: {
      speaker: 'Dr. Elena Rostova',
      role: 'Principal Systems Architect',
      quote:
        '“Show me empirical proof that AI accelerates real team delivery without raising our defect escape rate—otherwise we’re just scaling technical debt.”',
    },
    humanRoleTitle: 'What Humans Do (State 02)',
    humanTasks: [
      'Peer Champions (1:15–20) host 30-min Wednesday workflow clinics',
      'Teams run a 2-week Subtraction Sprint to purge useless meetings',
      'Managers run a disciplined 30-minute Friday scorecard review',
      'Cross-functional squads publish winning workflows to shared library',
    ],
    agentRoleTitle: 'What AI Agents Do (State 02)',
    agentTasks: [
      'Execute standardized team workflow templates across squads',
      'Draft automated PR pre-reviews, unit test suites & meeting actions',
      'Synthesize distributed weekly updates into clean risk summaries',
      'Accelerate debugging, log correlation & codebase onboarding',
    ],
    swarmTopology: ['Peer Champions (10%)', 'Shared Workflow Library', 'Team AI Assistants'],
    options: [
      {
        id: 'A',
        title: 'Run Mandatory All-Hands Prompt Webinars & Hire External Trainers',
        badge: 'Training Campaign',
        summary:
          'Schedule four mandatory classroom workshops for every department so everyone receives a completion certificate.',
        qualityTier: 'cautious',
        outcomeHeadline: 'High Attendance, Flat Habit Change',
        boardReaction:
          '96% complete the webinar, but two weeks later teams revert to legacy spreadsheets and manual status decks. Repeat weekly usage plateaus at 61%.',
        frameworkLesson:
          'Training creates awareness; habits only form when embedded peers solve real desk-level workflows inside a weekly cadence.',
        frameworkLinkLabel: 'Open 90-Day Team Playbook',
        frameworkLinkHref: '/teams/',
        delta: {
          valueMFactor: 0.008,
          debtSavedMFactor: 0.002,
          cycleTimeDelta: -2,
          qualityDelta: 0,
          trustDelta: -2,
          adoptionDelta: 6,
          workDelta: 2,
          coordDelta: -2,
          metaDelta: 0,
          roiBoostPct: 18,
        },
      },
      {
        id: 'B',
        title: '8-Week Controlled Pilot + 10% Peer Champions + Subtraction Sprint',
        badge: 'FinCore + 5 Disciplines',
        summary:
          'Pair 3 AI squads vs. 3 matched control squads with hard defect guardrails, give 1 champion per 15–20 staff 2 protected hrs/wk, and pause redundant status meetings.',
        qualityTier: 'optimal',
        outcomeHeadline: '−22% Cycle Time Verified! Architects & Execs Align Completely',
        boardReaction:
          'Controlled pilot data settles the debate with facts: cycle time drops 22% with zero defect escape regression. Subtraction frees thousands of coordination hours, and organic repeat adoption jumps above 88%!',
        frameworkLesson:
          'Replace opinion battles with matched controlled pilots, ratio-scaled peer champions (1:15–20), and subtraction before automation.',
        frameworkLinkLabel: 'Read FinCore Case Study',
        frameworkLinkHref: '/case-studies/',
        delta: {
          valueMFactor: 0.032,
          debtSavedMFactor: 0.014,
          cycleTimeDelta: -11,
          qualityDelta: 10,
          trustDelta: 15,
          adoptionDelta: 20,
          workDelta: 6,
          coordDelta: -11,
          metaDelta: 5,
          roiBoostPct: 95,
        },
      },
      {
        id: 'C',
        title: 'Buy 4 Competing AI Tools & Let Every Team Self-Organize',
        badge: 'Unbounded Sprawl',
        summary:
          'Approve every tool request immediately with zero shared workflow library or quality baseline to maximize speed.',
        qualityTier: 'trap',
        outcomeHeadline: 'Tool Sprawl Explodes TCO Without Cross-Team Reuse',
        boardReaction:
          'Software spend jumps 45% over budget. Teams reinvent the same brittle scripts in silos, security loses visibility into data flows, and CFO flags rising cost per feature.',
        frameworkLesson:
          'Durable scale requires shared golden paths and reusable workflow libraries—not fragmented departmental tool sprawl.',
        frameworkLinkLabel: 'See 5 Team Disciplines',
        frameworkLinkHref: '/teams/',
        delta: {
          valueMFactor: 0.011,
          debtSavedMFactor: -0.012,
          cycleTimeDelta: -3,
          qualityDelta: -11,
          trustDelta: -4,
          adoptionDelta: 10,
          workDelta: -1,
          coordDelta: 3,
          metaDelta: -2,
          roiBoostPct: -18,
        },
      },
    ],
  },
  {
    level: 3,
    code: 'STATE 03',
    shortName: 'SDD & Living Context',
    stageName: 'Vibe Coding → Spec-Driven Development & Living Context',
    quarter: 'Quarter 3 · Scaling Engineering',
    themeColor: '#047857',
    stateSummary:
      'In State 03, AI coding velocity exposes the downstream Speed-Review Bottleneck and institutional context rot. Winning teams invert the workflow: living specifications, API contracts, and a governed Context Plane become the durable source of truth before agents write code.',
    whyTeamsStall:
      'Coding is only ~16% of developer work—accelerating code generation without specs, living docs, and automated verification gates simply clogs PR review and creates 40% "fast waste."',
    workMixShiftFocus:
      'Moving alignment upstream into Living Specs and automated verification gates cuts review/rework drag (−10% Coord), elevating Value Creation (+5%) and platform Meta Work (+5%).',
    unlockGoal:
      'Embed Spec-Driven Development (OpenSpec / Spec Kit), 80–90% automated test & contract gates, and a Centralized LLM Gateway.',
    headline: 'Break the Speed-Review Bottleneck & Eliminate Context Rot',
    situation:
      'Engineering PR volume jumped 35%, creating a massive Speed-Review Bottleneck: senior engineers spend half their day deciphering 1,200-line AI diffs with missing context, while wikis and ADRs drift months behind production.',
    stakeholderQuote: {
      speaker: 'Priya Nair',
      role: 'Head of Platform & DevEx',
      quote:
        '“Coding is only 16% of our engineers’ week! If we don’t fix specs, verification gates, and living context, faster coding just clogs our review funnel.”',
    },
    humanRoleTitle: 'What Humans Do (State 03)',
    humanTasks: [
      'PM, TPM, Security & Architects align upfront on 2-page Living Specs',
      'Author repository constitution, API contracts & architectural invariants',
      'Review spec conformance & high-level trade-offs instead of boilerplate',
      'Own Golden Path IDP & Centralized LLM Gateway governance',
    ],
    agentRoleTitle: 'What AI Agents Do (State 03)',
    agentTasks: [
      'Read live GitHub, Jira, ADRs & telemetry via governed Context Plane',
      'Decompose specs into atomic tasks executed in fresh subagent contexts',
      'Run 80–90% automated tests, TDD loops & Specmatic API contract checks',
      'Auto-sync OpenAPI docs, runbooks & spec deltas on every PR merge',
    ],
    swarmTopology: ['Living Specs (Git)', 'Centralized LLM Gateway', 'Context-Connected Agents', 'Automated Test & Contract Gates'],
    options: [
      {
        id: 'A',
        title: 'Loosen PR Approval Rules & Auto-Merge Green Builds Faster',
        badge: 'Speed Over Integrity',
        summary:
          'Remove senior architect sign-off on AI-generated pull requests so code reaches production without waiting in review queues.',
        qualityTier: 'trap',
        outcomeHeadline: 'Change Failure Rate Spikes +30% — Major Checkout Outage!',
        boardReaction:
          'A subtle hallucinated concurrency bug slips past thin unit tests into production. Emergency rollback costs $650K in downtime and forces an immediate engineering freeze.',
        frameworkLesson:
          'DORA research confirms AI speed without small batches and strong verification gates spikes Change Failure Rates by up to 30%.',
        frameworkLinkLabel: 'Explore SDD Verification Gates',
        frameworkLinkHref: '/spec-driven-development/',
        delta: {
          valueMFactor: -0.01,
          debtSavedMFactor: -0.024,
          cycleTimeDelta: 5,
          qualityDelta: -24,
          trustDelta: -16,
          adoptionDelta: -6,
          workDelta: -5,
          coordDelta: 9,
          metaDelta: -4,
          roiBoostPct: -45,
        },
      },
      {
        id: 'B',
        title: 'Adopt Spec-Driven Development + 85% Test/Contract Gates + LLM Gateway',
        badge: 'Golden Path SDD',
        summary:
          'Standardize living specs (OpenSpec / GitHub Spec Kit), enforce 80–90% test & API contract gates, deploy a Centralized LLM Gateway, and connect Living Documentation Agents.',
        qualityTier: 'optimal',
        outcomeHeadline: 'PR Review Drag Plunges 32% & 30-Day Code Survival Hits 86%!',
        boardReaction:
          'Alignment shifts upstream to crisp specs before coding starts. Fresh-context subagents eliminate context rot, docs stay perpetually current, and the Speed-Review Bottleneck disappears.',
        frameworkLesson:
          'Spec-Driven Development turns human clarity into executable engineering truth—solving fast waste and context rot simultaneously.',
        frameworkLinkLabel: 'Explore 8 SDD Frameworks',
        frameworkLinkHref: '/spec-driven-development/',
        delta: {
          valueMFactor: 0.036,
          debtSavedMFactor: 0.022,
          cycleTimeDelta: -10,
          qualityDelta: 16,
          trustDelta: 10,
          adoptionDelta: 10,
          workDelta: 5,
          coordDelta: -10,
          metaDelta: 5,
          roiBoostPct: 105,
        },
      },
      {
        id: 'C',
        title: 'Hire a 15-Person Manual QA & Technical Writing Contractor Pod',
        badge: 'Throw Headcount at Toil',
        summary:
          'Keep unstructured prompting intact and add manual reviewers and tech writers to clean up diffs and update wikis after the fact.',
        qualityTier: 'cautious',
        outcomeHeadline: 'Margins Compress While Bottleneck Persists',
        boardReaction:
          'Manual QA catches some regressions, but operating costs swell by $1.8M/yr and wiki documentation still lags two sprints behind code changes.',
        frameworkLesson:
          'Never solve an upstream specification problem with downstream manual inspection—automate verification and living docs into the pipeline.',
        frameworkLinkLabel: 'See Dev Productivity Playbook',
        frameworkLinkHref: '/dev-productivity/',
        delta: {
          valueMFactor: 0.005,
          debtSavedMFactor: 0.004,
          cycleTimeDelta: 1,
          qualityDelta: 4,
          trustDelta: 0,
          adoptionDelta: 2,
          workDelta: -1,
          coordDelta: 2,
          metaDelta: -1,
          roiBoostPct: -12,
        },
      },
    ],
  },
  {
    level: 4,
    code: 'STATE 04',
    shortName: 'Agent Swarms',
    stageName: 'Single Agents → Orchestrating Swarms of Specialized Agents',
    quarter: 'Quarter 4 · Agentic Scale',
    themeColor: '#102b4d',
    stateSummary:
      'In State 04, teams move beyond one-human-one-assistant prompts to directing persistent, multi-agent swarms. A Lead Orchestrator coordinates specialized Research, Engineering, Testing, Critic, and Program agents while humans govern scope, risk, and final approvals.',
    whyTeamsStall:
      'Leaders either unleash unsupervised "lights-out" bots on high-stakes decisions (triggering customer/security blowups) OR lock agents in read-only mode forever.',
    workMixShiftFocus:
      'Program & Ops Agent Swarms absorb cross-team dependency tracking and status synthesis (−12% Coord), propelling direct Value Creation (+5%) and doubling system-design Meta Work (+7%).',
    unlockGoal:
      'Operate hierarchical swarms across a Stage 1→3 Autonomy Ladder with adversarial Critic Agents and explicit human accountability floors.',
    headline: 'Deploy Persistent, Long-Running Multi-Agent Swarms Across the Enterprise',
    situation:
      'Your teams are ready for the leap from single copilots to persistent, multi-agent swarms that research, architect, code, test, monitor incidents, and coordinate dependencies across 40+ concurrent initiatives. How do you govern autonomy?',
    stakeholderQuote: {
      speaker: 'David Chen',
      role: 'Chief Operating Officer',
      quote:
        '“Competitors are bragging about replacing entire customer and program teams with fully unsupervised autonomous bots. Should we go full lights-out automation?”',
    },
    humanRoleTitle: 'What Humans Do (State 04)',
    humanTasks: [
      'Act as Human Directors setting vision, constraints & stop conditions',
      'Own accountable sign-off on financial, security, legal & complex customer calls',
      'Review Critic-Agent challenges and cross-verified primary evidence',
      'Reinvest freed coordination hours into customer & system breakthroughs',
    ],
    agentRoleTitle: 'What Agent Swarms Do (State 04)',
    agentTasks: [
      'Lead Orchestrator decomposes work & maintains persistent decision logs',
      'Research, Engineering & Testing Agents execute specialized slices in parallel',
      'Critic Agents adversarially stress-test logic & expose hidden assumptions',
      'Program & Ops Agents maintain live risk/dependency registers & RCA packets',
    ],
    swarmTopology: [
      'Human Director',
      'Lead Orchestrator Agent',
      'Research + Eng + Test + Critic Swarm',
      'Verification Gates & Approval',
    ],
    options: [
      {
        id: 'A',
        title: 'Launch Fully Unsupervised “Lights-Out” Swarms Across Support & Deploys',
        badge: 'The Klarna Trap',
        summary:
          'Maximize immediate headcount savings by letting autonomous agent swarms resolve all customer escalations and deploy changes without human checkpoints.',
        qualityTier: 'trap',
        outcomeHeadline: 'Brand Backlash! Complex Edge Cases Fail Quietly at Scale',
        boardReaction:
          'Routine tickets close fast, but autonomous agents mishandle high-value enterprise escalations and approve an unvetted billing change. Churn ticks up and you must re-hire human specialists.',
        frameworkLesson:
          'The Klarna Lesson: financial commitments, security boundaries, regulatory obligations, and stressed customer relationships must stay in human hands.',
        frameworkLinkLabel: 'See Autonomy Ladder & Klarna Lesson',
        frameworkLinkHref: '/agents/',
        delta: {
          valueMFactor: 0.012,
          debtSavedMFactor: -0.02,
          cycleTimeDelta: -4,
          qualityDelta: -20,
          trustDelta: -18,
          adoptionDelta: -5,
          workDelta: -2,
          coordDelta: 5,
          metaDelta: -3,
          roiBoostPct: -35,
        },
      },
      {
        id: 'B',
        title: 'Hierarchical Swarms + Critic Agents + Stage 1→3 Autonomy Ladder',
        badge: 'Disciplined Autonomy',
        summary:
          'Deploy Lead Orchestrator → Research / Engineering / Testing / Critic swarms wired to live org memory, graduating each agent from Observer → Draft/Propose → Bounded Autonomous with named human owners.',
        qualityTier: 'optimal',
        outcomeHeadline: 'Department-of-One Leverage! Coordination Plunges & Quality Holds!',
        boardReaction:
          'Program agents eliminate 60% of manual status decks, Critic agents catch logic flaws pre-human review, and TPM/Manager Meta Work surges—while zero unsupervised compliance incidents occur!',
        frameworkLesson:
          'Never assign a monolithic problem to one agent. Combine hierarchical delegation, adversarial Critic agents, and explicit escalation checkpoints.',
        frameworkLinkLabel: 'Inspect Long-Running Agent Model',
        frameworkLinkHref: '/agents/#long-running-agents',
        delta: {
          valueMFactor: 0.044,
          debtSavedMFactor: 0.024,
          cycleTimeDelta: -10,
          qualityDelta: 12,
          trustDelta: 12,
          adoptionDelta: 8,
          workDelta: 5,
          coordDelta: -12,
          metaDelta: 7,
          roiBoostPct: 125,
        },
      },
      {
        id: 'C',
        title: 'Restrict All Agents Permanently to Read-Only Summaries',
        badge: 'Permanent Stage 1',
        summary:
          'Allow agents to summarize tickets and docs, but prohibit draft PRs, automated tests, or multi-agent execution indefinitely.',
        qualityTier: 'cautious',
        outcomeHeadline: 'Safe, Predictable—and Leaving Half the ROI on the Table',
        boardReaction:
          'Zero agent failures occur, yet competitors orchestrating verified engineering and ops swarms are shipping features twice as fast with leaner teams.',
        frameworkLesson:
          'Graduate proven workflows deliberately from Stage 1 Observer to Stage 2 Advisory and Stage 3 Bounded Autonomous as verification evidence accumulates.',
        frameworkLinkLabel: 'See 10 AI Teammate Blueprints',
        frameworkLinkHref: '/agents/',
        delta: {
          valueMFactor: 0.012,
          debtSavedMFactor: 0.004,
          cycleTimeDelta: -2,
          qualityDelta: 4,
          trustDelta: 2,
          adoptionDelta: 2,
          workDelta: 2,
          coordDelta: -3,
          metaDelta: 1,
          roiBoostPct: 22,
        },
      },
    ],
  },
  {
    level: 5,
    code: 'STATE 05',
    shortName: 'AI-Native Org',
    stageName: 'AI-Powered Teams → The AI-Native Enterprise',
    quarter: 'Year 2 · Boardroom Compounding',
    themeColor: '#047857',
    stateSummary:
      'In State 05, AI is no longer a bolt-on initiative—it is the operating fabric of the company. Three Observability Layers (System, Engineering Intelligence, AI Observability) power Workflow-Improvement Swarms that continuously surface Meta Work while finance tracks hard capacity redeployment.',
    whyTeamsStall:
      'Executives pitch flimsy "hours saved × salary" ROI math that CFOs distrust, or disband the operating cadence once licenses are rolled out—allowing bureaucracy to creep right back.',
    workMixShiftFocus:
      'Institutionalizing Workflow-Improvement Swarms and quarterly subtraction sprints compresses residual coordination (−10% Coord), driving Value Creation (+4%) and locking Meta Work near 30% (+6%).',
    unlockGoal:
      'Prove CFO-grade Capacity Redeployed & 3-Year Net ROI while institutionalizing continuous Meta-Work compounding.',
    headline: 'The Boardroom CFO Review: Turn Freed Capacity into Compounding Advantage',
    situation:
      'You enter the annual Board Strategy Review. Teams have reclaimed thousands of hours, agent swarms absorb routine reporting, and engineering flow is surging. Your CFO leans forward and asks how you will prove hard ROI and sustain compounding advantage.',
    stakeholderQuote: {
      speaker: 'Sarah Jenkins',
      role: 'Chief Financial Officer',
      quote:
        '“Please don’t show me ‘estimated hours saved multiplied by salary.’ Show me verified capacity redeployed to revenue, true TCO, and how this doesn’t decay next year.”',
    },
    humanRoleTitle: 'What Humans Do (State 05 · AI-Native)',
    humanTasks: [
      'Executives invest 25–35% of time in Meta Work & new value creation',
      'Engineers operate as AI Workflow Designers, Architects & Product Builders',
      'Leadership continuously subtracts obsolete bureaucracy every quarter',
      'Finance tracks Capacity Redeployed, TrueThroughput & 3-Year Net ROI',
    ],
    agentRoleTitle: 'What Agent Swarms Do (State 05 · AI-Native)',
    agentTasks: [
      'Workflow-Improvement Swarms mine wait states & propose Meta-Work redesigns',
      '3 Observability Layers unify System, Engineering Intelligence & AI telemetry',
      'Self-healing living memory keeps specs, ADRs, runbooks & risks synced 24/7',
      'Continuous agent evals & DevFinOps auto-route models for peak ROI',
    ],
    swarmTopology: [
      'Strategic Human Leadership (Meta Work)',
      '3 Observability Layers',
      'Autonomous Workflow & Eng Swarms',
      'Compounding Business Outcomes',
    ],
    options: [
      {
        id: 'A',
        title: 'Pitch “Hours Saved × Salary” as Instant Cost Savings & Disband Champions',
        badge: 'Vanity ROI Pitch',
        summary:
          'Claim immediate P&L payroll reductions from self-reported time savings, declare the transformation “complete,” and end the Friday review cadence.',
        qualityTier: 'trap',
        outcomeHeadline: 'CFO Rejects the Math & Organizational Drift Sets In',
        boardReaction:
          'The CFO notes payroll didn’t fall, undermining credibility. Without the Friday cadence and Champion Network, teams drift back toward old bureaucracy within two quarters.',
        frameworkLesson:
          'Never conflate released capacity with P&L cost reduction—and never treat AI transformation as a one-time project that stops once tools are deployed.',
        frameworkLinkLabel: 'Review CFO Capacity Economics',
        frameworkLinkHref: '/framework/#cfo-privacy',
        delta: {
          valueMFactor: -0.008,
          debtSavedMFactor: -0.01,
          cycleTimeDelta: 4,
          qualityDelta: -8,
          trustDelta: -14,
          adoptionDelta: -15,
          workDelta: -4,
          coordDelta: 8,
          metaDelta: -4,
          roiBoostPct: -40,
        },
      },
      {
        id: 'B',
        title: 'Report Verified Capacity Redeployed + Fund Continuous Meta-Work & 3 Observability Layers',
        badge: 'AI-Native Compounding',
        summary:
          'Present full TCO (+35% enablement), prove where reclaimed hours shipped new revenue & eliminated debt, unify System + Engineering Intelligence + AI Observability, and lock Meta Work into every team’s weekly rhythm.',
        qualityTier: 'optimal',
        outcomeHeadline: 'Board Approves Full AI-Native Charter — Compounding 300%+ 3-Year ROI!',
        boardReaction:
          'The CFO applauds the financial rigor. Freed capacity visibly accelerates two flagship product launches, Workflow-Improvement Swarms continuously surface new subtractions, and your company operates as a true AI-Native Enterprise.',
        frameworkLesson:
          'History rewards organizations that rethink what becomes possible once intelligence is abundant—reinvesting freed capacity into Meta Work every single week.',
        frameworkLinkLabel: 'View Executive Overview Deck',
        frameworkLinkHref: '/slides/',
        delta: {
          valueMFactor: 0.048,
          debtSavedMFactor: 0.02,
          cycleTimeDelta: -8,
          qualityDelta: 8,
          trustDelta: 10,
          adoptionDelta: 5,
          workDelta: 4,
          coordDelta: -10,
          metaDelta: 6,
          roiBoostPct: 115,
        },
      },
      {
        id: 'C',
        title: 'Keep Current Tools Running Quietly Without Expanding Meta Work',
        badge: 'Steady-State Plateau',
        summary:
          'Maintain existing dashboards and developer licenses, but stop investing in platform golden paths, agent evals, or operating-model redesign.',
        qualityTier: 'cautious',
        outcomeHeadline: 'Solid Gains Hold, But Competitive Edge Slowly Normalizes',
        boardReaction:
          'You retain solid 15% efficiency gains, but as baseline AI models commoditize, faster-adapting AI-native rivals begin out-innovating your product cadence.',
        frameworkLesson:
          'In an AI-native market, static mastery decays quickly—continuous Engineering Intelligence and Meta Work turn one-time gains into compounding moats.',
        frameworkLinkLabel: 'Explore 8-Phase 10x Playbook',
        frameworkLinkHref: '/dev-productivity/#roadmap',
        delta: {
          valueMFactor: 0.014,
          debtSavedMFactor: 0.004,
          cycleTimeDelta: -1,
          qualityDelta: 1,
          trustDelta: 1,
          adoptionDelta: 0,
          workDelta: 1,
          coordDelta: -2,
          metaDelta: 1,
          roiBoostPct: 25,
        },
      },
    ],
  },
];

export interface ExecutiveArchetype {
  title: string;
  maturityLevel: string;
  badgeColor: string;
  diagnosis: string;
  boardVerdict: string;
  topActions: string[];
}

export function evaluateArchetype(
  optimalCount: number,
  quality: number,
  trust: number,
  roiPct: number
): ExecutiveArchetype {
  if (optimalCount >= 4 && quality >= 80 && trust >= 78) {
    return {
      title: 'AI-Native Enterprise Architect',
      maturityLevel: 'Level 5 · AI-Native Operating System',
      badgeColor: 'var(--meta-color)',
      diagnosis:
        'You resisted adoption theater, paired every velocity leap with verification gates, scaled peer champions, and graduated from individual copilots to governed multi-agent swarms—turning freed capacity into a compounding Meta-Work dividend.',
      boardVerdict:
        'Unanimous Board confidence. CFO validates your capacity-redeployment math, engineering integrity is rock-solid, and competitors are scrambling to match your delivery cadence.',
      topActions: [
        'Run the real 3-Minute AI Readiness Diagnostic on your actual leadership team to pinpoint your true starting stage.',
        'Use the 12-Slide Executive Overview Deck in your next offsite to align CEO, CFO, CTO, and VPs on a Dual-Track 90-Day Roadmap.',
        'Pilot Spec-Driven Development (OpenSpec or GitHub Spec Kit) on 2 high-value services this month.',
      ],
    };
  }

  if (optimalCount >= 2 && quality >= 65 && roiPct >= 120) {
    return {
      title: 'Disciplined Transformation Builder',
      maturityLevel: 'Level 3–4 · Scaling Toward AI-Native',
      badgeColor: 'var(--brand-azure-ink)',
      diagnosis:
        'You built genuine momentum and avoided catastrophic quality blowups, yet cautious pauses or under-invested governance left significant agent-swarm leverage and Meta-Work upside on the table.',
      boardVerdict:
        'Positive ROI with credible metrics, though the Board sees clear headroom to accelerate from individual/team workflows into living specs and hierarchical agent swarms.',
      topActions: [
        'Eliminate the Speed-Review Bottleneck by introducing Spec-Driven Development and 80–90% automated verification gates.',
        'Stand up a ratio-scaled Peer Champion Network (1 per 15–20 staff with 2 protected hours/week).',
        'Graduate 1 high-volume coordination workflow (status synthesis or living docs) to a Stage 2 Advisory Agent.',
      ],
    };
  }

  if (quality < 55 || trust < 50) {
    return {
      title: 'Adoption Theater & Rework Casualty',
      maturityLevel: 'Level 1–2 · High-Speed Fragility',
      badgeColor: 'var(--danger-color)',
      diagnosis:
        'Chasing top-down usage quotas, skipping verification gates, or unleashing unsupervised autonomy triggered the classic AI Productivity Paradox: high activity volume paired with rising rework, outages, and eroded trust.',
      boardVerdict:
        'Emergency intervention required. Architects and CFO are pushing back—reset the program around aggregate telemetry, quality guardrails, and controlled pilots before spending another dollar on seats.',
      topActions: [
        'Immediately remove AI usage rates from individual performance reviews and publish a Psychological Safety Charter.',
        'Launch an 8-week matched controlled pilot (FinCore model) anchored on cycle time + Defect Escape Rate + AI Revert %.',
        'Implement Zero-Retention Sandboxes and a 30-day Taste, Clarity & Adversarial Critique sprint for leaders.',
      ],
    };
  }

  return {
    title: 'Cautious Tool Adopter',
    maturityLevel: 'Level 2 · Pocket Experimentation',
    badgeColor: 'var(--coord-color)',
    diagnosis:
      'You kept risk low, but treating AI as passive training or read-only assistance left most of your organization trapped in manual coordination while AI-native competitors pulled ahead.',
    boardVerdict:
      'Stable operations, weak strategic ROI. The Board wants a bolder, structured 90-day operating shift that converts safe access into measurable capacity redeployment.',
    topActions: [
      'Run a 2-week Subtraction Sprint to clear redundant status meetings and decks before automating them.',
      'Calculate your exact 90-Day Champion Network and CFO capacity model in the Executive Lab.',
      'Walk your executive team through Slides 10–12 of the Executive Overview Deck to assign Day-14 owners.',
    ],
  };
}
