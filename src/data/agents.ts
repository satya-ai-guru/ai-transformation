export type AgentCategory = 'coordination' | 'delivery' | 'meta';
export type AutonomyStage = 'Stage 1 · Observer' | 'Stage 2 · Advisory Teammate' | 'Stage 3 · Bounded Autonomous';

export interface AgentArchetype {
  id: string;
  name: string;
  category: AgentCategory;
  categoryLabel: string;
  workKind: string;
  autonomy: AutonomyStage;
  tagline: string;
  connectedSystems: string[];
  contextUpdated: string[];
  humanBoundary: string;
  failureMode: string;
  targetKpi: string;
}

export const AGENT_ARCHETYPES: AgentArchetype[] = [
  {
    id: 'status-reporting',
    name: 'Status-Reporting Agent',
    category: 'coordination',
    categoryLabel: 'Coordination · Work on Work',
    workKind: 'Absorbs Work on Work',
    autonomy: 'Stage 2 · Advisory Teammate',
    tagline:
      'Continuously synthesizes progress from live delivery systems into verified executive summaries—eliminating manual weekly deck assembly.',
    connectedSystems: ['Jira / Linear', 'GitHub PRs & Releases', 'Confluence / Docs', 'Milestone Trackers'],
    contextUpdated: [
      'Weekly executive status briefs with linked source citations',
      'Flagged stale tickets and conflicting milestone dates',
      'Decision-needed queue surfaced before leadership reviews',
    ],
    humanBoundary: 'Program lead verifies narrative judgment, stakeholder sensitivity, and executive commitments before publication.',
    failureMode: 'Summarizing stale or uncurated tickets creates false executive confidence ("garbage in, polished prose out").',
    targetKpi: 'Report preparation time (e.g., 4 hrs -> 1.5 hrs per manager/week) & zero conflicting status figures',
  },
  {
    id: 'dependency-risk',
    name: 'Dependency & Risk Agent',
    category: 'coordination',
    categoryLabel: 'Coordination · Work on Work',
    workKind: 'Absorbs Work on Work',
    autonomy: 'Stage 2 · Advisory Teammate',
    tagline:
      'Monitors cross-team milestones, API contract changes, and schedule drift to surface systemic delivery risk days before a review meeting.',
    connectedSystems: ['Multi-team Roadmaps', 'GitHub Cross-Repo PRs', 'Incident Logs', 'Resource Plans'],
    contextUpdated: [
      'Living cross-team dependency graph with critical-path alerts',
      'Continuously scored program risk register',
      'Early-warning mitigation proposals routed to TPMs',
    ],
    humanBoundary: 'TPMs and engineering directors own trade-off negotiations, scope cuts, and inter-department priority calls.',
    failureMode: 'Alert fatigue if low-severity schedule noise is not filtered against critical-path impact.',
    targetKpi: 'Lead time to risk detection & reduction in late-stage cross-team integration surprises',
  },
  {
    id: 'meeting-commitment',
    name: 'Meeting & Commitment Agent',
    category: 'coordination',
    categoryLabel: 'Coordination · Work on Work',
    workKind: 'Absorbs Work on Work',
    autonomy: 'Stage 2 · Advisory Teammate',
    tagline:
      'Captures architectural and program decisions in real time, extracts named commitments, and nudges owners before deadlines slip.',
    connectedSystems: ['Calendar & Transcripts', 'Slack / Teams', 'Decision Logs (ADRs)', 'Issue Trackers'],
    contextUpdated: [
      'Canonical decision log linked to rationale and approving owners',
      'Action-item ledger synced directly into team backlogs',
      'Unresolved open questions carried forward into the next agenda',
    ],
    humanBoundary: 'Explicit human sign-off required before any commitment becomes a contractual, financial, or personnel record.',
    failureMode: 'Capturing tentative brainstorming as binding decisions without owner confirmation.',
    targetKpi: 'Decision velocity & action-item follow-through rate without follow-up meetings',
  },
  {
    id: 'program-intelligence',
    name: 'Program-Intelligence Agent',
    category: 'coordination',
    categoryLabel: 'Coordination · Work on Work',
    workKind: 'Absorbs Work on Work',
    autonomy: 'Stage 1 · Observer',
    tagline:
      'Connects portfolio-wide delivery, reliability, and capacity telemetry so executives get grounded answers on demand instead of commissioning slide decks.',
    connectedSystems: ['DORA / SEI Platforms', 'Portfolio Backlogs', 'Cloud Cost & Capacity', 'Support Escalations'],
    contextUpdated: [
      'Live portfolio health briefings by product line',
      'Real-time delivery confidence and bottleneck profiles',
      'On-demand scenario answers backed by verifiable telemetry',
    ],
    humanBoundary: 'Executives own strategic capital allocation, headcount decisions, and trade-offs between speed and risk.',
    failureMode: 'Treating proxy activity metrics (commits, PR volume) as business outcomes without quality guardrails.',
    targetKpi: 'Executive decision latency & hours eliminated from ad-hoc data pulls',
  },
  {
    id: 'code-review',
    name: 'Code Review & Guardrail Agent',
    category: 'delivery',
    categoryLabel: 'Delivery · Engineering Lifecycle',
    workKind: 'Protects Value Creation',
    autonomy: 'Stage 2 · Advisory Teammate',
    tagline:
      'Performs deterministic and contextual pre-review checks for security flaws, architectural drift, and test gaps before human reviewers spend cognitive energy.',
    connectedSystems: ['Git Repositories', 'Architecture Decision Records', 'SAST / Security Scanners', 'Style & Policy Rules'],
    contextUpdated: [
      'Structured PR risk annotations and blast-radius summaries',
      'Recurring anti-pattern digest fed back into team standards',
      'Updated repository-level coding rules from accepted review feedback',
    ],
    humanBoundary: 'Senior engineers retain final merge authority on complex business logic, security boundaries, and architecture.',
    failureMode: 'Rubber-stamping subtle domain logic bugs or flooding PRs with pedantic nitpicks that erode senior dev trust.',
    targetKpi: 'PR review cycle time (-25–30%), review rework %, and Defect Escape Rate',
  },
  {
    id: 'test-verification',
    name: 'Test & Verification Agent',
    category: 'delivery',
    categoryLabel: 'Delivery · Engineering Lifecycle',
    workKind: 'Protects Value Creation',
    autonomy: 'Stage 3 · Bounded Autonomous',
    tagline:
      'Generates edge-case unit and integration tests grounded in system invariants and recent production regressions whenever code changes.',
    connectedSystems: ['Git Diffs', 'CI/CD Test Suites', 'Coverage Telemetry', 'Bug & Incident History'],
    contextUpdated: [
      'Living regression suite tied directly to past production incidents',
      'Coverage-gap heatmap across high-criticality services',
      'Automated test fixtures kept in sync with schema evolutions',
    ],
    humanBoundary: 'Engineers validate test assertions against real business specifications so tests verify intent, not buggy code.',
    failureMode: 'Writing tautological tests that mirror broken AI-generated logic and create an illusion of coverage.',
    targetKpi: 'Change Failure Rate, Defect Escape Rate, and 30-day Code Survival Rate',
  },
  {
    id: 'living-docs',
    name: 'Living Documentation Agent',
    category: 'delivery',
    categoryLabel: 'Delivery · Engineering Lifecycle',
    workKind: 'Eliminates Context Rot',
    autonomy: 'Stage 3 · Bounded Autonomous',
    tagline:
      'Treats documentation as a continuously synchronized twin of production—updating API specs, service maps, and onboarding guides on every merge.',
    connectedSystems: ['Code Repositories', 'OpenAPI / Schema Registries', 'Infrastructure-as-Code', 'Internal Wiki / IDP'],
    contextUpdated: [
      'Always-current service catalogs and dependency maps',
      'Synchronized API references and architectural summaries',
      'Role-tailored onboarding pathways for new engineers',
    ],
    humanBoundary: 'Tech leads review updates to core architectural principles, external customer docs, and compliance artifacts.',
    failureMode: 'Documenting low-level implementation trivia instead of "why" decisions and system boundaries.',
    targetKpi: 'Developer onboarding time, doc-search friction, and zero stale runbook incidents',
  },
  {
    id: 'incident-reliability',
    name: 'Incident & Reliability Agent',
    category: 'delivery',
    categoryLabel: 'Delivery · Engineering Lifecycle',
    workKind: 'Protects Value Creation',
    autonomy: 'Stage 2 · Advisory Teammate',
    tagline:
      'Correlates production logs, metrics, recent deployments, and historical post-mortems within minutes of an alert to draft root-cause hypotheses.',
    connectedSystems: ['Observability (Logs/Traces)', 'Deployment Pipelines', 'PagerDuty / Incident Tools', 'Runbook Library'],
    contextUpdated: [
      'Automated incident timelines and evidence packets',
      'Updated operational runbooks enriched after every outage',
      'Cross-team reliability pattern catalog preventing repeat failures',
    ],
    humanBoundary: 'On-call SREs and incident commanders approve all production rollbacks, failover actions, and customer communications.',
    failureMode: 'Confident but wrong root-cause attribution during novel cascading failures if unverified against raw telemetry.',
    targetKpi: 'Mean Time to Restore (MTTR), post-mortem quality, and repeat-incident rate',
  },
  {
    id: 'org-knowledge',
    name: 'Organizational Knowledge Agent',
    category: 'delivery',
    categoryLabel: 'Delivery · Institutional Memory',
    workKind: 'Accelerates Org Learning',
    autonomy: 'Stage 1 · Observer',
    tagline:
      'Turns fragmented wikis, repositories, ADRs, and incident histories into a permission-scoped conversational memory any teammate can query.',
    connectedSystems: ['Docs & Wikis', 'Codebases', 'ADR Archives', 'Support & Post-Mortem Libraries'],
    contextUpdated: [
      'Knowledge-gap tracker highlighting frequently asked unanswered questions',
      'Source-freshness alerts flagging contradictory or deprecated policies',
      'Cross-functional glossaries linking business and technical terms',
    ],
    humanBoundary: 'Respects strict role-based access control (RBAC); never surfaces restricted HR, legal, or financial data across boundaries.',
    failureMode: 'Retrieving outdated deprecated docs with equal weight to canonical current policies.',
    targetKpi: 'Time to locate institutional context & reduction in cross-team interruption pings',
  },
  {
    id: 'workflow-improvement',
    name: 'Workflow-Improvement Agent',
    category: 'meta',
    categoryLabel: 'Meta Work · System Redesign',
    workKind: 'Generates Meta Work',
    autonomy: 'Stage 2 · Advisory Teammate',
    tagline:
      'The most overlooked agent archetype: mines operational telemetry for recurring wait states, approval bottlenecks, and redundant handoffs to propose process subtraction.',
    connectedSystems: ['Flow & Cycle-Time Telemetry', 'Approval & Ticket Logs', 'Calendar Analytics (Aggregated)', 'DevEx Surveys'],
    contextUpdated: [
      'Monthly Friction & Wait-State Atlas across the value stream',
      'Prioritized Subtraction Candidates (meetings, approvals, reports to delete)',
      'Before/after validation briefs for redesigned workflows',
    ],
    humanBoundary: 'Leaders and teams decide which processes to eliminate, redesign, or retain based on risk, culture, and customer impact.',
    failureMode: 'Proposing naive cuts that remove necessary compliance, security, or cross-team alignment controls.',
    targetKpi: 'Flow efficiency, hours of recurring coordination permanently subtracted, and validated system improvements/quarter',
  },
];
