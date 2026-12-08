import React, { useState } from 'react';
import AgentExplorer from './AgentExplorer';

type TabKey = 'diagnostic' | 'sizer' | 'workmix' | 'agents';

interface DiagnosticQuestion {
  id: string;
  dimension: 'Strategy & Governance' | 'Individual Mastery' | 'Team Cadence' | 'Org Context & Agents' | 'Measurement & Integrity';
  prompt: string;
}

const QUESTIONS: DiagnosticQuestion[] = [
  {
    id: 'q1',
    dimension: 'Strategy & Governance',
    prompt: 'Leadership treats AI adoption as an operating-model change with clear executive ownership, not a one-off training rollout.',
  },
  {
    id: 'q2',
    dimension: 'Strategy & Governance',
    prompt: 'Employees have approved, zero-retention enterprise AI tools and clear data-privacy rules—eliminating shadow AI workarounds.',
  },
  {
    id: 'q3',
    dimension: 'Strategy & Governance',
    prompt: 'Finance and leadership separate released capacity from cost reduction and track where freed hours are redeployed.',
  },
  {
    id: 'q4',
    dimension: 'Individual Mastery',
    prompt: 'Leaders and teams decompose ambiguous problems clearly and cultivate taste, first-principles vision, and adversarial self-critique—rather than accepting default AI output.',
  },
  {
    id: 'q5',
    dimension: 'Individual Mastery',
    prompt: 'Teams pair AI orchestration with independent domain verification gates (tests, primary sources, reproducible math) and protected deep-focus windows to prevent rework.',
  },
  {
    id: 'q6',
    dimension: 'Team Cadence',
    prompt: 'We have embedded peer AI Champions (~1 per 15–20 employees) with protected weekly time to solve real colleague workflows.',
  },
  {
    id: 'q7',
    dimension: 'Team Cadence',
    prompt: 'Teams run a recurring weekly cadence (e.g., workflow challenges, live demos, and a shared library of reusable templates/skills).',
  },
  {
    id: 'q8',
    dimension: 'Team Cadence',
    prompt: 'Before automating recurring meetings or status reports, we actively run "subtraction sprints" to eliminate unnecessary coordination.',
  },
  {
    id: 'q9',
    dimension: 'Org Context & Agents',
    prompt: 'Our AI assistants connect directly to live approved systems (code, tickets, docs, incidents) rather than relying on manual copy-paste.',
  },
  {
    id: 'q10',
    dimension: 'Org Context & Agents',
    prompt: 'AI workflows continuously refresh institutional memory (docs, ADRs, risk registers, runbooks) so organizational context does not rot.',
  },
  {
    id: 'q11',
    dimension: 'Org Context & Agents',
    prompt: 'We enforce explicit autonomy stages and human accountability boundaries for financial, security, regulatory, and customer decisions.',
  },
  {
    id: 'q12',
    dimension: 'Measurement & Integrity',
    prompt: 'AI usage is tracked only as a leading indicator—never incentivized in individual performance reviews—while success is judged on cycle time, quality, and DevEx.',
  },
];

const SCALE_LABELS = [
  { val: 1, label: '1 · Not yet' },
  { val: 2, label: '2 · Ad hoc' },
  { val: 3, label: '3 · Emerging' },
  { val: 4, label: '4 · Systematic' },
];

interface RoleTarget {
  role: string;
  work: [number, number];
  coord: [number, number];
  meta: [number, number];
  defaultCurrent: { work: number; coord: number; meta: number };
  metaExample: string;
  recommendedAgents: string[];
}

const ROLE_TARGETS: RoleTarget[] = [
  {
    role: 'Software Engineer',
    work: [65, 75],
    coord: [15, 25],
    meta: [5, 15],
    defaultCurrent: { work: 20, coord: 18, meta: 2 },
    metaExample: 'Improving dev workflows, golden paths, CI/CD, and AI verification harnesses.',
    recommendedAgents: ['Code Review & Guardrail Agent', 'Test & Verification Agent', 'Living Documentation Agent'],
  },
  {
    role: 'Technical Program Manager (TPM)',
    work: [40, 55],
    coord: [30, 45],
    meta: [10, 20],
    defaultCurrent: { work: 16, coord: 22, meta: 2 },
    metaExample: 'Redesigning program operating models, eliminating status theater, and aligning cross-team delivery.',
    recommendedAgents: ['Status-Reporting Agent', 'Dependency & Risk Agent', 'Workflow-Improvement Agent'],
  },
  {
    role: 'Product Manager',
    work: [45, 60],
    coord: [25, 35],
    meta: [10, 20],
    defaultCurrent: { work: 16, coord: 21, meta: 3 },
    metaExample: 'Rethinking discovery, rapid AI prototyping with customers, and decision velocity.',
    recommendedAgents: ['Meeting & Commitment Agent', 'Organizational Knowledge Agent', 'Program-Intelligence Agent'],
  },
  {
    role: 'Engineering Manager',
    work: [35, 50],
    coord: [30, 45],
    meta: [15, 20],
    defaultCurrent: { work: 14, coord: 23, meta: 3 },
    metaExample: 'Coaching AI power users, improving team topologies, and establishing balanced quality guardrails.',
    recommendedAgents: ['Status-Reporting Agent', 'Program-Intelligence Agent', 'Workflow-Improvement Agent'],
  },
  {
    role: 'Director / VP',
    work: [25, 40],
    coord: [30, 45],
    meta: [20, 30],
    defaultCurrent: { work: 10, coord: 25, meta: 5 },
    metaExample: 'Redesigning cross-org operating models, platform strategy, and incentive architecture.',
    recommendedAgents: ['Program-Intelligence Agent', 'Dependency & Risk Agent', 'Workflow-Improvement Agent'],
  },
  {
    role: 'CEO / Managing Partner',
    work: [20, 35],
    coord: [25, 40],
    meta: [30, 40],
    defaultCurrent: { work: 12, coord: 22, meta: 6 },
    metaExample: 'Transforming how the enterprise creates value, reallocating freed capacity to growth, and setting AI-native standards.',
    recommendedAgents: ['Program-Intelligence Agent', 'Status-Reporting Agent', 'Workflow-Improvement Agent'],
  },
];

function getMaturityBand(pct: number) {
  if (pct < 38) {
    return {
      level: 'Level 1 · Ad-Hoc Access & Shadow AI',
      summary:
        'Tools may be purchased, but usage is unmeasured, episodic, and vulnerable to shadow AI risk. Start with governance clarity, baseline metrics, and a visible 90-day rhythm.',
      firstMonday: [
        'Publish approved zero-retention AI tools and clear data-classification guardrails.',
        'Baseline weekly active adoption by team (aggregate only—no surveillance).',
        'Name cross-functional AI Champions (1 per 15–20 employees) with 2 protected hours/week.',
      ],
    };
  }
  if (pct < 58) {
    return {
      level: 'Level 2 · Pocket Experimentation',
      summary:
        'Enthusiasts are finding local wins, but teams lack shared reusable workflows, quality guardrails, or systematic measurement.',
      firstMonday: [
        'Launch the 4-week "AI Workflow of the Week" challenge (Create -> Analyze -> Automate -> Reuse).',
        'Run a Shopify-style subtraction sprint on recurring status meetings and manual decks.',
        'Adopt the Three-Layer Metrics Framework so adoption stays a leading indicator, never a quota.',
      ],
    };
  }
  if (pct < 78) {
    return {
      level: 'Level 3 · Disciplined Team Adoption',
      summary:
        'Strong team habits are emerging. Your highest-leverage next leap is connecting agents to live organizational context and protecting quality at scale.',
      firstMonday: [
        'Connect your first Status-Reporting or Living Documentation agent to live GitHub/Jira/Wiki context.',
        'Run an 8-week controlled pilot (AI vs. matched control cohorts) with explicit defect & rework guardrails.',
        'Shift CFO reporting from "hours saved" to tracked capacity redeployment.',
      ],
    };
  }
  return {
    level: 'Level 4–5 · AI-Native Operating System',
    summary:
      'Your organization treats AI as an operating fabric—combining power users, team cadence, living organizational context, and balanced guardrails.',
    firstMonday: [
      'Deploy Workflow-Improvement Agents to mine value-stream wait states and continuously generate Meta Work.',
      'Audit agent sprawl, context freshness, and human accountability sign-offs quarterly.',
      'Codify reusable workflows into your Internal Developer & Agent Platform as golden paths.',
    ],
  };
}

export default function ExecutiveLab() {
  const [activeTab, setActiveTab] = useState<TabKey>('diagnostic');

  // Tool 1: Diagnostic State
  const [answers, setAnswers] = useState<Record<string, number>>(() =>
    Object.fromEntries(QUESTIONS.map((q) => [q.id, 2]))
  );
  const [copied, setCopied] = useState(false);

  // Tool 2: SME Program Sizer State
  const [headcount, setHeadcount] = useState(150);
  const [currentAdoption, setCurrentAdoption] = useState(55);
  const [targetAdoption, setTargetAdoption] = useState(90);
  const [managersCount, setManagersCount] = useState(18);
  const [reportHrsSavedPerWeek, setReportHrsSavedPerWeek] = useState(2.5);

  // Tool 3: Work-Mix Simulator State
  const [roleIdx, setRoleIdx] = useState(1); // Default TPM
  const [workHrs, setWorkHrs] = useState(ROLE_TARGETS[1].defaultCurrent.work);
  const [coordHrs, setCoordHrs] = useState(ROLE_TARGETS[1].defaultCurrent.coord);
  const [metaHrs, setMetaHrs] = useState(ROLE_TARGETS[1].defaultCurrent.meta);

  // Diagnostic calculations
  const totalScore = Object.values(answers).reduce((acc, v) => acc + v, 0);
  const maxScore = QUESTIONS.length * 4;
  const overallPct = Math.round((totalScore / maxScore) * 100);
  const band = getMaturityBand(overallPct);

  const dimensions = Array.from(new Set(QUESTIONS.map((q) => q.dimension))).map((dim) => {
    const qs = QUESTIONS.filter((q) => q.dimension === dim);
    const sum = qs.reduce((acc, q) => acc + (answers[q.id] ?? 2), 0);
    const pct = Math.round((sum / (qs.length * 4)) * 100);
    return { dimension: dim, pct };
  });
  const weakest = [...dimensions].sort((a, b) => a.pct - b.pct).slice(0, 2);

  const handleCopySummary = () => {
    const lines = [
      `AI Transformation Readiness Diagnostic — Satya Gunampalli | G5InfoTech`,
      `Overall Readiness: ${overallPct}% (${band.level})`,
      ``,
      `Dimension Breakdown:`,
      ...dimensions.map((d) => `- ${d.dimension}: ${d.pct}%`),
      ``,
      `Top Priorities:`,
      ...band.firstMonday.map((m, i) => `${i + 1}. ${m}`),
    ];
    navigator.clipboard?.writeText(lines.join('\n')).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  // Program Sizer calculations (faithful to Satya's SME ratio playbook)
  const championsMin = Math.max(2, Math.round(headcount / 20));
  const championsMax = Math.max(3, Math.round(headcount / 15));
  const activeToday = Math.round((headcount * currentAdoption) / 100);
  const targetUsers = Math.round((headcount * targetAdoption) / 100);
  const additionalUsers = Math.max(0, targetUsers - activeToday);
  const weeklyPaceUsers = Math.max(1, Math.ceil(additionalUsers / 13));
  const targetWorkflows = Math.max(5, Math.round((headcount / 100) * 16));
  const validatedWorkflows = Math.max(2, Math.round((headcount / 100) * 3));
  const annualReleasedHours = Math.round(managersCount * reportHrsSavedPerWeek * 48);

  // Work-Mix calculations
  const activeRole = ROLE_TARGETS[roleIdx];
  const totalHrs = Math.max(1, workHrs + coordHrs + metaHrs);
  const workPct = Math.round((workHrs / totalHrs) * 100);
  const coordPct = Math.round((coordHrs / totalHrs) * 100);
  const metaPct = Math.max(0, 100 - workPct - coordPct);

  const handleRoleChange = (idx: number) => {
    setRoleIdx(idx);
    const d = ROLE_TARGETS[idx].defaultCurrent;
    setWorkHrs(d.work);
    setCoordHrs(d.coord);
    setMetaHrs(d.meta);
  };

  return (
    <div>
      <div className="tool-tabs no-print" role="tablist" aria-label="Executive Lab Tools">
        <button
          id="tab-diagnostic"
          type="button"
          role="tab"
          aria-selected={activeTab === 'diagnostic'}
          className={`tool-tab ${activeTab === 'diagnostic' ? 'is-active' : ''}`}
          onClick={() => setActiveTab('diagnostic')}
        >
          1. AI Readiness Diagnostic
        </button>
        <button
          id="tab-sizer"
          type="button"
          role="tab"
          aria-selected={activeTab === 'sizer'}
          className={`tool-tab ${activeTab === 'sizer' ? 'is-active' : ''}`}
          onClick={() => setActiveTab('sizer')}
        >
          2. SME 90-Day Program Sizer
        </button>
        <button
          id="tab-workmix"
          type="button"
          role="tab"
          aria-selected={activeTab === 'workmix'}
          className={`tool-tab ${activeTab === 'workmix' ? 'is-active' : ''}`}
          onClick={() => setActiveTab('workmix')}
        >
          3. Three Kinds of Work Simulator
        </button>
        <button
          id="tab-agents"
          type="button"
          role="tab"
          aria-selected={activeTab === 'agents'}
          className={`tool-tab ${activeTab === 'agents' ? 'is-active' : ''}`}
          onClick={() => setActiveTab('agents')}
        >
          4. Agent Blueprint Explorer
        </button>
      </div>

      {/* TAB 1: AI READINESS DIAGNOSTIC */}
      {activeTab === 'diagnostic' && (
        <div className="tool-panel" id="panel-diagnostic">
          <div style={{ marginBottom: 24 }}>
            <div className="exhibit-label">3-Minute Executive Self-Assessment</div>
            <h2 style={{ fontSize: '1.8rem', marginBottom: 8 }}>
              AI Transformation Readiness Scorecard
            </h2>
            <p style={{ color: 'var(--ink-muted)', marginBottom: 0 }}>
              Rate your organization honestly from 1 (Not yet) to 4 (Systematic) across 12
              operating disciplines. Everything calculates privately in your browser.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1.35fr) minmax(290px, 0.9fr)',
              gap: 32,
              alignItems: 'start',
            }}
            className="lab-split"
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {QUESTIONS.map((q, i) => (
                <div
                  key={q.id}
                  style={{
                    background: 'var(--bg-canvas)',
                    border: '1px solid var(--border-hairline)',
                    borderRadius: 'var(--radius-sm)',
                    padding: '16px 18px',
                  }}
                >
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', fontWeight: 700, color: 'var(--brand-azure-ink)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>
                    {String(i + 1).padStart(2, '0')} · {q.dimension}
                  </div>
                  <p style={{ fontSize: '0.93rem', color: 'var(--ink-primary)', fontWeight: 500, marginBottom: 12 }}>
                    {q.prompt}
                  </p>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 6 }}>
                    {SCALE_LABELS.map((opt) => {
                      const active = answers[q.id] === opt.val;
                      return (
                        <button
                          key={opt.val}
                          type="button"
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.val }))}
                          style={{
                            padding: '7px 6px',
                            fontSize: '0.76rem',
                            fontWeight: active ? 700 : 500,
                            borderRadius: 4,
                            border: active ? '1.5px solid var(--brand-navy)' : '1px solid var(--border-strong)',
                            background: active ? 'var(--brand-navy)' : '#ffffff',
                            color: active ? '#ffffff' : 'var(--ink-secondary)',
                            cursor: 'pointer',
                          }}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                position: 'sticky',
                top: 96,
                background: 'var(--brand-navy-deep)',
                color: '#ffffff',
                borderRadius: 'var(--radius-md)',
                padding: 26,
              }}
            >
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#7dd3fc', marginBottom: 6 }}>
                Live Readiness Profile
              </div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: '3rem', lineHeight: 1, fontWeight: 600, marginBottom: 6 }}>
                {overallPct}%
              </div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#7dd3fc', marginBottom: 12 }}>
                {band.level}
              </div>
              <p style={{ fontSize: '0.88rem', color: 'rgba(248,250,252,0.85)', marginBottom: 20 }}>
                {band.summary}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 11, marginBottom: 22 }}>
                {dimensions.map((d) => (
                  <div key={d.dimension}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: 4 }}>
                      <span style={{ color: '#e2e8f0' }}>{d.dimension}</span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: '#7dd3fc' }}>{d.pct}%</span>
                    </div>
                    <div style={{ height: 7, background: 'rgba(255,255,255,0.14)', borderRadius: 999, overflow: 'hidden' }}>
                      <div
                        style={{
                          width: `${d.pct}%`,
                          height: '100%',
                          background: d.pct >= 70 ? '#34d399' : d.pct >= 45 ? '#38bdf8' : '#fbbf24',
                          borderRadius: 999,
                          transition: 'width 0.25s ease',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ background: 'rgba(255,255,255,0.08)', borderRadius: 'var(--radius-sm)', padding: 14, marginBottom: 18 }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', textTransform: 'uppercase', color: '#fbbf24', marginBottom: 6 }}>
                  Primary Bottlenecks Detected
                </div>
                <div style={{ fontSize: '0.86rem', fontWeight: 600 }}>
                  {weakest.map((w) => `${w.dimension} (${w.pct}%)`).join(' · ')}
                </div>
              </div>

              <div style={{ marginBottom: 20 }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', textTransform: 'uppercase', color: '#7dd3fc', marginBottom: 8 }}>
                  Your First-Monday Moves
                </div>
                <ol style={{ margin: 0, paddingLeft: 18, fontSize: '0.85rem', color: 'rgba(248,250,252,0.9)' }}>
                  {band.firstMonday.map((move) => (
                    <li key={move} style={{ marginBottom: 6 }}>
                      {move}
                    </li>
                  ))}
                </ol>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }} className="no-print">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="btn btn--azure"
                  style={{ flex: 1, padding: '10px 14px', fontSize: '0.84rem' }}
                >
                  {copied ? 'Summary Copied!' : 'Copy Executive Brief'}
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="btn btn--ghost-light"
                  style={{ padding: '10px 14px', fontSize: '0.84rem' }}
                >
                  Print / PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: SME 90-DAY PROGRAM SIZER */}
      {activeTab === 'sizer' && (
        <div className="tool-panel" id="panel-sizer">
          <div style={{ marginBottom: 24 }}>
            <div className="exhibit-label">Ratio-Based Operating Planner</div>
            <h2 style={{ fontSize: '1.8rem', marginBottom: 8 }}>
              90-Day SME Adoption Program Sizer &amp; Capacity Model
            </h2>
            <p style={{ color: 'var(--ink-muted)', marginBottom: 0 }}>
              Based on the ratio-scaled methodology from <em>How SMEs Can Turn AI Access into AI Advantage</em> (1 champion per 15–20 employees; 13-week activation cadence).
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.15fr)',
              gap: 32,
              alignItems: 'start',
            }}
            className="lab-split"
          >
            <div style={{ background: 'var(--bg-canvas)', padding: 24, borderRadius: 'var(--radius-md)', border: '1px solid var(--border-hairline)' }}>
              <div className="range-group">
                <div className="range-label-row">
                  <label htmlFor="headcount-slider" className="range-label">Total Eligible Employees</label>
                  <span className="range-value">{headcount}</span>
                </div>
                <input
                  id="headcount-slider"
                  type="range"
                  min={25}
                  max={1000}
                  step={25}
                  value={headcount}
                  onChange={(e) => {
                    const next = Number(e.target.value);
                    setHeadcount(next);
                    setManagersCount(Math.max(3, Math.round(next / 8)));
                  }}
                />
              </div>

              <div className="range-group">
                <div className="range-label-row">
                  <label htmlFor="current-adoption-slider" className="range-label">Current Meaningful Weekly Adoption</label>
                  <span className="range-value">{currentAdoption}%</span>
                </div>
                <input
                  id="current-adoption-slider"
                  type="range"
                  min={10}
                  max={85}
                  step={5}
                  value={currentAdoption}
                  onChange={(e) => setCurrentAdoption(Number(e.target.value))}
                />
              </div>

              <div className="range-group">
                <div className="range-label-row">
                  <label htmlFor="target-adoption-slider" className="range-label">90-Day Target Weekly Adoption</label>
                  <span className="range-value">{targetAdoption}%</span>
                </div>
                <input
                  id="target-adoption-slider"
                  type="range"
                  min={60}
                  max={95}
                  step={5}
                  value={targetAdoption}
                  onChange={(e) => setTargetAdoption(Number(e.target.value))}
                />
              </div>

              <div className="range-group">
                <div className="range-label-row">
                  <label htmlFor="managers-slider" className="range-label">Managers / Leads Producing Weekly Reports</label>
                  <span className="range-value">{managersCount}</span>
                </div>
                <input
                  id="managers-slider"
                  type="range"
                  min={2}
                  max={150}
                  step={1}
                  value={managersCount}
                  onChange={(e) => setManagersCount(Number(e.target.value))}
                />
              </div>

              <div className="range-group" style={{ marginBottom: 0 }}>
                <div className="range-label-row">
                  <label htmlFor="hours-saved-slider" className="range-label">Verified Hours Released / Manager / Week</label>
                  <span className="range-value">{reportHrsSavedPerWeek.toFixed(1)} hrs</span>
                </div>
                <input
                  id="hours-saved-slider"
                  type="range"
                  min={1}
                  max={6}
                  step={0.5}
                  value={reportHrsSavedPerWeek}
                  onChange={(e) => setReportHrsSavedPerWeek(Number(e.target.value))}
                />
              </div>
            </div>

            <div>
              <div className="grid-2" style={{ gap: 16, marginBottom: 18 }}>
                <div className="stat-card">
                  <div className="stat-value">{championsMin}–{championsMax}</div>
                  <div className="stat-label">Embedded AI Champions</div>
                  <div className="stat-sub">1 per 15–20 employees · 2 protected hrs/week each</div>
                </div>
                <div className="stat-card">
                  <div className="stat-value">+{additionalUsers}</div>
                  <div className="stat-label">New Weekly Active Users</div>
                  <div className="stat-sub">~{weeklyPaceUsers} colleagues activated per week over 13 weeks</div>
                </div>
                <div className="stat-card">
                  <div className="stat-value">{targetWorkflows}</div>
                  <div className="stat-label">Published Reusable Workflows</div>
                  <div className="stat-sub">~{validatedWorkflows} workflows with validated time/quality gains</div>
                </div>
                <div className="stat-card" style={{ borderColor: 'var(--meta-color)', background: 'var(--bg-tint-emerald)' }}>
                  <div className="stat-value" style={{ color: 'var(--meta-color)' }}>
                    {annualReleasedHours.toLocaleString()} hrs
                  </div>
                  <div className="stat-label">Annual Released Coordination Capacity</div>
                  <div className="stat-sub">Across {managersCount} managers (~{Math.round(reportHrsSavedPerWeek * 48)} hrs/manager/year)</div>
                </div>
              </div>

              <div className="callout callout--amber" style={{ margin: 0 }}>
                <div className="callout-title">CFO Guardrail: Capacity Is Not Automatic Cost Reduction</div>
                <p style={{ fontSize: '0.88rem', margin: 0 }}>
                  Do not multiply {annualReleasedHours.toLocaleString()} released hours by a blended
                  salary rate and call it P&amp;L savings. Track separately where those hours are
                  redeployed—customer delivery, faster sales response, or Meta Work system redesign.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: THREE KINDS OF WORK SIMULATOR */}
      {activeTab === 'workmix' && (
        <div className="tool-panel" id="panel-workmix">
          <div style={{ marginBottom: 24 }}>
            <div className="exhibit-label">Role-Level Time Diagnostic</div>
            <h2 style={{ fontSize: '1.8rem', marginBottom: 8 }}>
              Three Kinds of Work Time-Mix Simulator
            </h2>
            <p style={{ color: 'var(--ink-muted)', marginBottom: 0 }}>
              Select a leadership or engineering role, dial in a realistic 40-hour week, and
              compare your current allocation against the AI-enabled planning framework.
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
            {ROLE_TARGETS.map((r, idx) => (
              <button
                key={r.role}
                type="button"
                className={`tool-tab ${roleIdx === idx ? 'is-active' : ''}`}
                onClick={() => handleRoleChange(idx)}
              >
                {r.role}
              </button>
            ))}
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.15fr)',
              gap: 32,
              alignItems: 'start',
            }}
            className="lab-split"
          >
            <div style={{ background: 'var(--bg-canvas)', padding: 24, borderRadius: 'var(--radius-md)', border: '1px solid var(--border-hairline)' }}>
              <div className="range-group">
                <div className="range-label-row">
                  <label htmlFor="work-hrs" className="range-label" style={{ color: 'var(--work-color)' }}>
                    Work (Creating Value)
                  </label>
                  <span className="range-value">{workHrs} hrs ({workPct}%)</span>
                </div>
                <input id="work-hrs" type="range" min={2} max={36} value={workHrs} onChange={(e) => setWorkHrs(Number(e.target.value))} />
              </div>

              <div className="range-group">
                <div className="range-label-row">
                  <label htmlFor="coord-hrs" className="range-label" style={{ color: 'var(--coord-color)' }}>
                    Work on Work (Coordination &amp; Reporting)
                  </label>
                  <span className="range-value" style={{ color: 'var(--coord-color)' }}>{coordHrs} hrs ({coordPct}%)</span>
                </div>
                <input id="coord-hrs" type="range" min={2} max={36} value={coordHrs} onChange={(e) => setCoordHrs(Number(e.target.value))} />
              </div>

              <div className="range-group" style={{ marginBottom: 0 }}>
                <div className="range-label-row">
                  <label htmlFor="meta-hrs" className="range-label" style={{ color: 'var(--meta-color)' }}>
                    Meta Work (Redesigning the System)
                  </label>
                  <span className="range-value" style={{ color: 'var(--meta-color)' }}>{metaHrs} hrs ({metaPct}%)</span>
                </div>
                <input id="meta-hrs" type="range" min={0} max={24} value={metaHrs} onChange={(e) => setMetaHrs(Number(e.target.value))} />
              </div>
            </div>

            <div>
              <div style={{ marginBottom: 20 }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: 8 }}>
                  Your Current Weekly Mix ({totalHrs} hrs modeled)
                </div>
                <div style={{ display: 'flex', height: 34, borderRadius: 6, overflow: 'hidden', fontFamily: 'var(--font-mono)', fontSize: '0.78rem', fontWeight: 700, color: '#fff' }}>
                  <div style={{ width: `${workPct}%`, background: 'var(--work-color)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {workPct >= 14 ? `${workPct}%` : ''}
                  </div>
                  <div style={{ width: `${coordPct}%`, background: 'var(--coord-color)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {coordPct >= 14 ? `${coordPct}%` : ''}
                  </div>
                  <div style={{ width: `${metaPct}%`, background: 'var(--meta-color)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {metaPct >= 10 ? `${metaPct}%` : ''}
                  </div>
                </div>
              </div>

              <div className="grid-3" style={{ gap: 12, marginBottom: 18 }}>
                <div className="stat-card" style={{ padding: 14 }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--work-color)', fontWeight: 700 }}>TARGET WORK</div>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', fontWeight: 600, color: 'var(--ink-primary)' }}>
                    {activeRole.work[0]}–{activeRole.work[1]}%
                  </div>
                  <div style={{ fontSize: '0.76rem', color: workPct < activeRole.work[0] ? 'var(--coord-color)' : 'var(--meta-color)', fontWeight: 600 }}>
                    You: {workPct}%
                  </div>
                </div>
                <div className="stat-card" style={{ padding: 14 }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--coord-color)', fontWeight: 700 }}>TARGET COORD</div>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', fontWeight: 600, color: 'var(--ink-primary)' }}>
                    {activeRole.coord[0]}–{activeRole.coord[1]}%
                  </div>
                  <div style={{ fontSize: '0.76rem', color: coordPct > activeRole.coord[1] ? 'var(--danger-color)' : 'var(--meta-color)', fontWeight: 600 }}>
                    You: {coordPct}% {coordPct > activeRole.coord[1] ? '(Trap)' : ''}
                  </div>
                </div>
                <div className="stat-card" style={{ padding: 14 }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--meta-color)', fontWeight: 700 }}>TARGET META</div>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', fontWeight: 600, color: 'var(--ink-primary)' }}>
                    {activeRole.meta[0]}–{activeRole.meta[1]}%
                  </div>
                  <div style={{ fontSize: '0.76rem', color: metaPct < activeRole.meta[0] ? 'var(--coord-color)' : 'var(--meta-color)', fontWeight: 600 }}>
                    You: {metaPct}% {metaPct < activeRole.meta[0] ? '(Starved)' : ''}
                  </div>
                </div>
              </div>

              <div className="callout callout--emerald" style={{ margin: '0 0 14px' }}>
                <div className="callout-title">What High-Leverage Meta Work Looks Like for a {activeRole.role}</div>
                <p style={{ fontSize: '0.88rem', margin: 0 }}>{activeRole.metaExample}</p>
              </div>

              <div style={{ background: 'var(--bg-canvas)', padding: 16, borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-hairline)' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--brand-navy)', marginBottom: 8 }}>
                  Highest-Leverage AI Agent Teammates to Rebalance This Role
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {activeRole.recommendedAgents.map((a) => (
                    <span key={a} className="tag tag--azure">
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: AGENT BLUEPRINT EXPLORER */}
      {activeTab === 'agents' && <AgentExplorer />}

      <style>{`
        @media (max-width: 900px) {
          .lab-split {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
