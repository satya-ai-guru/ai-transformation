export interface SddFramework {
  id: string;
  name: string;
  org: string;
  category:
    | 'Structured Toolkit'
    | 'Living Specs'
    | 'Multi-Agent Agile'
    | 'Agentic IDE'
    | 'Skills & Context'
    | 'API Contract SDD';
  sddLevel: 'Spec-First' | 'Spec-Anchored (Living)' | 'Spec-as-Source (Contracts)';
  ceremony: 'Lightweight' | 'Moderate' | 'Structured / Enterprise';
  bestFor: string;
  githubUrl: string;
  githubLabel: string;
  websiteUrl?: string;
  compatibleWith: string;
  coreArtifacts: string[];
  summary: string;
  strength: string;
  watchout: string;
}

export interface SddBenefitRow {
  dimension: string;
  vibeCoding: string;
  specDriven: string;
}

export interface SddMetricRow {
  category: 'Upstream Spec Clarity' | 'Code Integrity & Anti-Waste' | 'Delivery Flow & DevEx';
  metric: string;
  definition: string;
  target: string;
}

export const SDD_FRAMEWORKS: SddFramework[] = [
  {
    id: 'github-spec-kit',
    name: 'GitHub Spec Kit',
    org: 'GitHub',
    category: 'Structured Toolkit',
    sddLevel: 'Spec-Anchored (Living)',
    ceremony: 'Moderate',
    bestFor: 'Teams adopting a vendor-neutral, Git-native 4-phase SDD workflow across multiple coding agents.',
    githubUrl: 'https://github.com/github/spec-kit',
    githubLabel: 'github/spec-kit',
    websiteUrl: 'https://speckit.org/',
    compatibleWith: 'GitHub Copilot, Claude Code, Gemini CLI, Cursor, Windsurf, Codex',
    coreArtifacts: ['constitution.md', 'spec.md', 'plan.md', 'tasks.md'],
    summary:
      'Open-source CLI and slash-command toolkit from GitHub that operationalizes Specification-Driven Development through a project constitution, feature specifications, technical plans, and atomic task lists.',
    strength:
      'Strong community momentum, clean separation between "what/why" (spec) and "how" (plan), and first-class multi-agent compatibility.',
    watchout:
      'Can feel ceremony-heavy for small bug fixes or brownfield tweaks unless teams trim templates to match change size.',
  },
  {
    id: 'openspec',
    name: 'OpenSpec',
    org: 'Fission-AI',
    category: 'Living Specs',
    sddLevel: 'Spec-Anchored (Living)',
    ceremony: 'Lightweight',
    bestFor: 'Existing brownfield codebases that need living specs, delta proposals, and low-friction iteration.',
    githubUrl: 'https://github.com/Fission-AI/openspec',
    githubLabel: 'Fission-AI/openspec',
    websiteUrl: 'https://openspec.dev/',
    compatibleWith: 'Claude Code, Cursor, GitHub Copilot, Codex, Windsurf & 20+ AI assistants',
    coreArtifacts: ['openspec/specs/', 'changes/<id>/proposal.md', 'design.md', 'tasks.md'],
    summary:
      'Lightweight, configurable living-specification framework designed for iterative changes in real production repositories. Separates canonical source-of-truth specs from per-feature change proposals that archive cleanly back into living specs on merge.',
    strength:
      'Purpose-built for brownfield reality—prevents spec rot by merging spec deltas cleanly after every shipped feature.',
    watchout:
      'Requires team discipline to archive and reconcile spec deltas on PR merge so living docs remain canonical.',
  },
  {
    id: 'bmad-method',
    name: 'BMAD-METHOD',
    org: 'BMad Code Org',
    category: 'Multi-Agent Agile',
    sddLevel: 'Spec-Anchored (Living)',
    ceremony: 'Structured / Enterprise',
    bestFor: 'Complex multi-epic products and enterprises wanting full role-based AI Agile orchestration.',
    githubUrl: 'https://github.com/bmad-code-org/bmad-method',
    githubLabel: 'bmad-code-org/bmad-method',
    compatibleWith: 'Claude Code, Cursor, Windsurf, GitHub Copilot, Gemini CLI',
    coreArtifacts: ['PRD.md', 'architecture.md', 'epics & stories', 'sharded context docs'],
    summary:
      'Breakthrough Method for Agile AI-Driven Development—an open-source agentic framework organizing the full SDLC into specialized personas (Analyst, PM, Architect, Scrum Master, Dev, QA) that collaborate through versioned specs and context-sharded stories.',
    strength:
      'Mirrors real enterprise software delivery governance; excels on greenfield platforms and cross-functional planning.',
    watchout:
      'Higher onboarding curve and token overhead; overkill for solo prototypes or simple one-day enhancements.',
  },
  {
    id: 'aws-kiro',
    name: 'Kiro',
    org: 'AWS',
    category: 'Agentic IDE',
    sddLevel: 'Spec-Anchored (Living)',
    ceremony: 'Moderate',
    bestFor: 'Teams wanting an integrated, turnkey agentic IDE with native EARS-format specs and event hooks.',
    githubUrl: 'https://github.com/kirodotdev/Kiro',
    githubLabel: 'kirodotdev/Kiro',
    websiteUrl: 'https://kiro.dev/',
    compatibleWith: 'Standalone Agentic IDE (VS Code fork) + Kiro CLI / Headless CI',
    coreArtifacts: ['requirements.md (EARS)', 'design.md', 'tasks.md', 'agent hooks'],
    summary:
      'AWS’s agentic IDE built from the ground up for spec-driven development. Converts natural-language prompts into structured EARS (Easy Approach to Requirements Syntax) user stories, system design docs, task checklists, and automated event-triggered hooks.',
    strength:
      'Zero-setup visual spec experience inside the editor, plus automated hooks that keep tests and docs synced on file save.',
    watchout:
      'Ties spec workflow closely to the Kiro IDE/CLI ecosystem compared to editor-agnostic Git-based toolkits.',
  },
  {
    id: 'superpowers',
    name: 'Superpowers',
    org: 'Jesse Vincent (obra)',
    category: 'Skills & Context',
    sddLevel: 'Spec-Anchored (Living)',
    ceremony: 'Lightweight',
    bestFor: 'High-rigor engineering teams combining spec-first planning with strict TDD and subagent verification.',
    githubUrl: 'https://github.com/obra/superpowers',
    githubLabel: 'obra/superpowers',
    compatibleWith: 'Claude Code, Codex CLI, Cursor, Pi & Agent Skills-compatible tools',
    coreArtifacts: ['design spec', 'implementation plan', 'TDD red-green-refactor skills', 'verification gate'],
    summary:
      'Composable agentic skills framework and software development methodology that forces coding agents through structured brainstorming, design specs, micro-step plans, strict test-driven development, subagent execution, and verification-before-completion.',
    strength:
      'Eliminates "accept-all" shortcuts by turning engineering discipline (TDD, systematic debugging, verification) into enforceable agent skills.',
    watchout:
      'Focuses on developer execution discipline rather than long-term enterprise portfolio/epic management—often paired with OpenSpec.',
  },
  {
    id: 'gsd',
    name: 'GSD (Get Shit Done)',
    org: 'gsd-build',
    category: 'Skills & Context',
    sddLevel: 'Spec-First',
    ceremony: 'Lightweight',
    bestFor: 'Builders and small squads battling LLM context rot on long, multi-phase implementation runs.',
    githubUrl: 'https://github.com/gsd-build/get-shit-done',
    githubLabel: 'gsd-build/get-shit-done',
    compatibleWith: 'Claude Code, Codex & CLI coding agents',
    coreArtifacts: ['PROJECT.md', 'ROADMAP.md', 'STATE.md', 'atomic phase plans'],
    summary:
      'Lightweight meta-prompting, context engineering, and spec-driven system built explicitly to solve context rot—spawning fresh, clean subagent contexts per atomic task while persisting project truth in concise markdown state files.',
    strength:
      'Pragmatic, fast, and laser-focused on keeping agent reasoning sharp across multi-hour autonomous builds.',
    watchout:
      'Less formal compliance/governance scaffolding out of the box; teams should layer explicit QA and security gates on top.',
  },
  {
    id: 'agent-os',
    name: 'Agent OS',
    org: 'Builder Methods',
    category: 'Skills & Context',
    sddLevel: 'Spec-Anchored (Living)',
    ceremony: 'Lightweight',
    bestFor: 'Product engineering teams wanting reusable codebase standards injected consistently into every spec.',
    githubUrl: 'https://github.com/buildermethods/agent-os',
    githubLabel: 'buildermethods/agent-os',
    websiteUrl: 'https://buildermethods.com/agent-os',
    compatibleWith: 'Claude Code, Cursor, Windsurf, GitHub Copilot & any markdown-aware agent',
    coreArtifacts: ['standards/', 'product/mission.md', 'product/roadmap.md', 'specs/<feature>/'],
    summary:
      'Modular system for codifying your team’s architectural standards, tech stack conventions, and feature specs so every AI coding agent writes code aligned with your codebase patterns from prompt one.',
    strength:
      'Dead-simple markdown files versioned right in the repo; minimizes repetitive prompting of team conventions.',
    watchout:
      'Relies on human curation of standards files as architectural patterns evolve.',
  },
  {
    id: 'specmatic',
    name: 'Specmatic',
    org: 'Specmatic',
    category: 'API Contract SDD',
    sddLevel: 'Spec-as-Source (Contracts)',
    ceremony: 'Moderate',
    bestFor: 'Microservices and enterprise API teams requiring executable contract testing and zero-drift integration.',
    githubUrl: 'https://github.com/specmatic/specmatic',
    githubLabel: 'specmatic/specmatic',
    websiteUrl: 'https://specmatic.io/',
    compatibleWith: 'OpenAPI, AsyncAPI, GraphQL, gRPC, CI/CD pipelines & MCP servers (pairs with Spec Kit)',
    coreArtifacts: ['OpenAPI / AsyncAPI specs', 'contract tests', 'intelligent service stubs'],
    summary:
      'Open-source Spec-Driven API Development engine that turns API specifications directly into executable contract tests and realistic mock servers—guaranteeing AI-generated producers and consumers never break integration contracts.',
    strength:
      'Provides deterministic, machine-enforced proof that implementation matches specification at API boundaries.',
    watchout:
      'Specialized for API and service contract boundaries; pair with Spec Kit or OpenSpec for UI/domain product specs.',
  },
];

export const SDD_VS_VIBE_TABLE: SddBenefitRow[] = [
  {
    dimension: 'Source of Truth',
    vibeCoding: 'Ephemeral chat transcripts lost when the IDE window closes.',
    specDriven: 'Version-controlled specs, ADRs, and contracts living alongside code in Git.',
  },
  {
    dimension: 'Context Window Drift',
    vibeCoding: 'Agents lose constraints over long threads, introducing contradictions and context rot.',
    specDriven: 'Atomic task plans feed fresh subagents crisp invariants and bounded scope.',
  },
  {
    dimension: 'Code Review Burden',
    vibeCoding: 'Reviewers face massive 1,500-line diffs with unclear intent—creating the Speed-Review Bottleneck.',
    specDriven: 'Design alignment happens upfront on a 2-page spec; PR reviews verify conformance to agreed contracts.',
  },
  {
    dimension: 'Rework & Code Survival',
    vibeCoding: 'Up to 40% of AI code rewritten within 14 days; 2.5× rework tax on complex features.',
    specDriven: 'Higher 30-day Code Survival Rate and lower AI Revert % because edge cases are specified before coding.',
  },
  {
    dimension: 'Cross-Functional Alignment',
    vibeCoding: 'PMs, TPMs, security, and architects discover misaligned assumptions after code is written.',
    specDriven: 'PM, TPM, Security, and Engineering sign off on intent and acceptance tests before agents generate a line.',
  },
  {
    dimension: 'Regulated & Enterprise Governance',
    vibeCoding: 'Hard to audit why an AI-generated behavior exists or which requirement authorized it.',
    specDriven: 'Full spec-to-task-to-PR-to-test traceability built naturally into every merge.',
  },
];

export const SDD_METRICS_SCORECARD: SddMetricRow[] = [
  {
    category: 'Upstream Spec Clarity',
    metric: 'Spec-to-PR Traceability %',
    definition: '% of production features linked to a reviewed spec and explicit acceptance criteria.',
    target: '≥ 85% for non-trivial features',
  },
  {
    category: 'Upstream Spec Clarity',
    metric: 'PR Review Cycles & Time',
    definition: 'Average review rounds and hours from PR open to merge after upfront spec sign-off.',
    target: '−25% to −35% review drag',
  },
  {
    category: 'Code Integrity & Anti-Waste',
    metric: '30-Day Code Survival Rate',
    definition: '% of AI-generated lines remaining intact 30 days post-merge (catching "fast waste").',
    target: '≥ 75%–85% survival',
  },
  {
    category: 'Code Integrity & Anti-Waste',
    metric: 'Defect Escape Rate & AI Revert %',
    definition: 'Production bugs vs. internal catches, and hard Git reverts on AI-authored commits.',
    target: '≥ 90% caught pre-prod; ≤ 5% revert',
  },
  {
    category: 'Code Integrity & Anti-Waste',
    metric: 'First-Pass Verification Gate Rate',
    definition: '% of agent-implemented tasks passing unit, integration, and API contract tests on first CI run.',
    target: 'Rising steadily sprint-over-sprint',
  },
  {
    category: 'Delivery Flow & DevEx',
    metric: 'Idea-to-Production Lead Time & TrueThroughput',
    definition: 'End-to-end delivery speed weighted by complexity (filtering out boilerplate inflation).',
    target: '−20% to −30% lead time',
  },
  {
    category: 'Delivery Flow & DevEx',
    metric: 'Spec-to-Code Drift & Onboarding Speed',
    definition: 'Living-doc accuracy checks in CI and days until new engineers ship verified features.',
    target: '< 5% stale specs; −40% ramp time',
  },
];

export const SDD_ROADMAP_90 = [
  {
    phase: 'Phase 1 · Days 1–30',
    title: 'Establish Constitution & Brownfield Pilot',
    accent: 'var(--brand-navy)',
    bgTint: 'var(--bg-tint-navy)',
    items: [
      'Author a concise repository constitution (architecture invariants, security rules, coding standards, non-negotiables).',
      'Select 1 lightweight SDD framework matching your codebase (e.g., OpenSpec for brownfield repos or GitHub Spec Kit for multi-agent standardization).',
      'Pilot SDD on 2–3 medium-complexity features while baselining PR cycle time, review rounds, and 14/30-day code survival.',
      'Set the Ceremony Rule: tiny bug fixes stay lightweight; multi-file features, APIs, and cross-team work require specs.',
    ],
    deliverable: 'Repo constitution + 3 spec-shipped pilot features with before/after review & quality telemetry.',
  },
  {
    phase: 'Phase 2 · Days 31–60',
    title: 'Embed Verification Gates & Cross-Functional Reviews',
    accent: 'var(--brand-azure-ink)',
    bgTint: 'var(--bg-tint-azure)',
    items: [
      'Shift PM, TPM, Security, and Architect review upstream—approving specs and acceptance criteria before coding agents execute.',
      'Enforce deterministic verification gates: 80–90% unit test floor, TDD/Superpowers verification skills, and Specmatic API contract tests.',
      'Introduce fresh-context subagent execution per atomic task (Lead Orchestrator → Engineering → Testing → Critic Agent) to eliminate context rot.',
      'Train 10% peer AI Champions to run live 30-minute spec-writing clinics across squads.',
    ],
    deliverable: 'Automated CI verification gates + shared spec templates + champion-led clinics across pilot org.',
  },
  {
    phase: 'Phase 3 · Days 61–90',
    title: 'Scale Living Specs Into the Golden Path Platform',
    accent: 'var(--meta-color)',
    bgTint: 'var(--bg-tint-emerald)',
    items: [
      'Bake SDD templates, constitution rules, and Centralized LLM Gateway routing directly into your Internal Developer Platform golden paths.',
      'Automate spec-delta archiving on PR merge so living specs continuously update institutional memory instead of decaying.',
      'Connect SDD telemetry into your Engineering Intelligence platform (DX, Jellyfish, LinearB, or Exceeds AI) alongside DORA and SPACE.',
      'Conduct a Day-90 AI-Technical Debt & Spec Drift Audit and graduate high-maturity services to bounded autonomous agents.',
    ],
    deliverable: 'Platform-embedded living specs, unified Engineering Intelligence dashboard & repeatable 10x delivery rhythm.',
  },
];
