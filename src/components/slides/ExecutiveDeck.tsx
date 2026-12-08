import React, { useState, useEffect, useRef } from 'react';
import { EXECUTIVE_SLIDES, type SlideMeta } from '../../data/slides';
import {
  OPERATING_SHIFT_TABLE,
  CAPABILITY_STACK_LAYERS,
} from '../../data/humanAdvantage';

interface ExecutiveDeckProps {
  baseUrl: string;
}

function withBasePath(baseUrl: string, path: string): string {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${cleanBase}${cleanPath}`;
}

function SlideCanvas({
  slide,
  total,
  baseUrl,
  compact = false,
}: {
  slide: SlideMeta;
  total: number;
  baseUrl: string;
  compact?: boolean;
}) {
  const logoSrc = withBasePath(baseUrl, '/images/g5infotech-logo.png');

  if (slide.id === 1) {
    return (
      <div className={`deck-slide deck-slide--cover ${compact ? 'deck-slide--compact' : ''}`}>
        <div className="deck-cover-accent" aria-hidden="true" />
        <div className="deck-cover-top">
          <div className="deck-cover-brand">
            <img src={logoSrc} alt="G5 InfoTech" className="deck-cover-logo" />
            <span>Satya Gunampalli · G5InfoTech Advisory</span>
          </div>
          <span className="deck-slide-num-light">01 / {String(total).padStart(2, '0')}</span>
        </div>

        <div className="deck-cover-main">
          <div className="deck-cover-kicker">{slide.kicker}</div>
          <h2 className="deck-cover-title">{slide.title}</h2>
          <p className="deck-cover-sub">{slide.subtitle}</p>
        </div>

        <div className="deck-cover-agenda">
          <div className="deck-agenda-item">
            <span className="deck-agenda-num">01</span>
            <span>The AI Productivity Paradox &amp; Mindset Shifts</span>
          </div>
          <div className="deck-agenda-item">
            <span className="deck-agenda-num">02</span>
            <span>The 3-Layer System &amp; Human Capability Stack</span>
          </div>
          <div className="deck-agenda-item">
            <span className="deck-agenda-num">03</span>
            <span>Governance, Metrics &amp; CFO Economics</span>
          </div>
          <div className="deck-agenda-item">
            <span className="deck-agenda-num">04</span>
            <span>How Leadership Builds Its 90-Day Roadmap</span>
          </div>
        </div>

        <div className="deck-cover-foot">
          <span>{slide.takeaway}</span>
          <span>Executive Briefing Deck · Board &amp; C-Suite Edition</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`deck-slide ${compact ? 'deck-slide--compact' : ''}`}>
      <div className="deck-slide-header">
        <div>
          <div className="deck-slide-kicker">
            <span className="deck-section-pill">{slide.section}</span>
            <span>{slide.kicker}</span>
          </div>
          <h2 className="deck-slide-title">{slide.title}</h2>
        </div>
        <div className="deck-slide-brand-right">
          <span className="deck-slide-num">
            {slide.code} / {String(total).padStart(2, '0')}
          </span>
        </div>
      </div>

      <div className="deck-slide-body">
        {slide.id === 2 && (
          <div className="sl-col-stack">
            <div className="sl-grid-3">
              <div className="sl-stat-box sl-border-navy">
                <div className="sl-stat-num">58–63%</div>
                <div className="sl-stat-label">Time Trapped in “Work on Work”</div>
                <p className="sl-stat-desc">
                  Status chasing, decks, and coordination consume the majority of enterprise capacity while Meta Work gets scraps.
                </p>
              </div>
              <div className="sl-stat-box sl-border-amber">
                <div className="sl-stat-num sl-text-amber">~60%</div>
                <div className="sl-stat-label">Shallow License Usage</div>
                <p className="sl-stat-desc">
                  Organizations buy frontier AI tools, yet most employees stall at episodic email drafting and search-like prompts.
                </p>
              </div>
              <div className="sl-stat-box sl-border-emerald">
                <div className="sl-stat-num sl-text-emerald">Widening</div>
                <div className="sl-stat-label">Human Performance Variance</div>
                <p className="sl-stat-desc">
                  Identical tools amplify underlying thinking quality: one leader ships category-defining systems; another scales mediocrity.
                </p>
              </div>
            </div>

            <div className="sl-quote-banner">
              <p>
                “As the cost of generating output collapses toward zero, the human advantage shifts from the ability to produce work to the ability to recognize, define, direct, evaluate, and elevate work.”
              </p>
              <span>— Satya Gunampalli, The Human Advantage in the Age of AI</span>
            </div>

            <div className="sl-grid-2">
              <div className="sl-mini-card">
                <strong>Why Tool Literacy Isn’t Enough</strong>
                <p>Prompt tricks and syntax commoditize rapidly as models improve. The durable edge is taste, judgment, and clarity of intent.</p>
              </div>
              <div className="sl-mini-card">
                <strong>The Department-of-One Threshold</strong>
                <p>One high-agency leader can now command research, code, analysis, and design—if they know what excellence looks like.</p>
              </div>
            </div>
          </div>
        )}

        {slide.id === 3 && (
          <div className="sl-col-stack">
            <table className="sl-table">
              <thead>
                <tr>
                  <th style={{ width: '22%' }}>Dimension</th>
                  <th style={{ width: '37%' }}>Legacy Production Model</th>
                  <th style={{ width: '41%' }}>AI-Era Human Advantage (Intelligence Director)</th>
                </tr>
              </thead>
              <tbody>
                {OPERATING_SHIFT_TABLE.map((row) => (
                  <tr key={row.dimension}>
                    <td><strong>{row.dimension}</strong></td>
                    <td className="sl-muted-cell">{row.legacy}</td>
                    <td className="sl-highlight-cell">{row.aiEra}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="sl-callout-strip sl-callout-amber">
              <strong>Core Executive Rule:</strong> Never equate fluent confidence with correctness—and never automate a broken workflow before questioning whether it should exist at all.
            </div>
          </div>
        )}

        {slide.id === 4 && (
          <div className="sl-col-stack">
            <div className="sl-grid-3">
              <div className="sl-card sl-top-navy">
                <div className="sl-tag sl-tag-navy">01 · Value Creation</div>
                <h3>Work</h3>
                <p>Activity customers directly pay for: engineering, customer delivery, product creation, and revenue execution.</p>
              </div>
              <div className="sl-card sl-top-amber">
                <div className="sl-tag sl-tag-amber">02 · Coordination (58–63%)</div>
                <h3>Work on Work</h3>
                <p>Status decks, ticket chasing, pre-briefs, and alignment layers. One weekly exec meeting can ripple into 300k hrs/yr of prep.</p>
              </div>
              <div className="sl-card sl-top-emerald">
                <div className="sl-tag sl-tag-emerald">03 · System Redesign</div>
                <h3>Meta Work</h3>
                <p>Stepping back to redesign workflows, subtract useless approvals, and deploy AI so the whole system compounds.</p>
              </div>
            </div>

            <div className="sl-mix-compare">
              <div className="sl-mix-row">
                <span className="sl-mix-label">Typical Enterprise Today</span>
                <div className="sl-mix-bar">
                  <div style={{ width: '32%', background: '#184070' }}>Work 32%</div>
                  <div style={{ width: '61%', background: '#b45309' }}>Work on Work 61%</div>
                  <div style={{ width: '7%', background: '#047857' }}>7%</div>
                </div>
              </div>
              <div className="sl-mix-row">
                <span className="sl-mix-label">AI-Native Target State</span>
                <div className="sl-mix-bar">
                  <div style={{ width: '50%', background: '#184070' }}>Work 50%</div>
                  <div style={{ width: '25%', background: '#b45309' }}>Coord 25%</div>
                  <div style={{ width: '25%', background: '#047857' }}>Meta Work 25% (3.5×)</div>
                </div>
              </div>
            </div>

            <div className="sl-grid-3 sl-compact-strip">
              <div className="sl-pill-note"><strong>Shopify:</strong> Purged 10k recurring meetings → 76.5k hrs freed.</div>
              <div className="sl-pill-note"><strong>Amazon:</strong> 6-page memos shifted thinking upstream of meetings.</div>
              <div className="sl-pill-note"><strong>TPM Shift:</strong> AI reporting cuts prep 10h→4h, unlocking 4× Meta Work.</div>
            </div>
          </div>
        )}

        {slide.id === 5 && (
          <div className="sl-col-stack">
            <div className="sl-arch-row">
              <div className="sl-arch-col sl-arch-navy">
                <div className="sl-arch-head">LAYER 01 · INDIVIDUAL</div>
                <h3>The Human Advantage</h3>
                <ul>
                  <li>Taste, Vision, Clarity &amp; Judgment</li>
                  <li>Systems thinking over vibe coding</li>
                  <li>Adversarial critique &amp; verification</li>
                  <li>90-Day Capability Sprint</li>
                </ul>
              </div>
              <div className="sl-arch-arrow" aria-hidden="true">→</div>
              <div className="sl-arch-col sl-arch-azure">
                <div className="sl-arch-head">LAYER 02 · TEAM</div>
                <h3>90-Day Operating Rhythm</h3>
                <ul>
                  <li>Peer Champions (1 : 15–20 ratio)</li>
                  <li>Weekly Workflow Challenges</li>
                  <li>Shared reusable workflow library</li>
                  <li>30-min Friday leadership cadence</li>
                </ul>
              </div>
              <div className="sl-arch-arrow" aria-hidden="true">→</div>
              <div className="sl-arch-col sl-arch-emerald">
                <div className="sl-arch-head">LAYER 03 · AI AGENTS</div>
                <h3>Context-Connected Teammates</h3>
                <ul>
                  <li>Wired to live systems of record</li>
                  <li>Hierarchical delegation &amp; memory</li>
                  <li>Continuously refresh docs &amp; risks</li>
                  <li>Mandatory verification gates</li>
                </ul>
              </div>
              <div className="sl-arch-arrow" aria-hidden="true">→</div>
              <div className="sl-arch-col sl-arch-outcome">
                <div className="sl-arch-head">OUTCOME</div>
                <h3>Meta-Work Dividend</h3>
                <p>Reinvest freed capacity into redesigning how value is created—not automating obsolete waste.</p>
              </div>
            </div>

            <div className="sl-foundation-bar">
              FOUNDATION: THREE-LAYER METRICS · QUALITY GUARDRAILS · ZERO-RETENTION PRIVACY · CFO CAPACITY ECONOMICS
            </div>
          </div>
        )}

        {slide.id === 6 && (
          <div className="sl-grid-split">
            <div className="sl-stack-viz">
              <div className="sl-subhead">Five-Layer Human Capability Stack</div>
              {CAPABILITY_STACK_LAYERS.map((layer) => (
                <div key={layer.level} className="sl-stack-row">
                  <div
                    className="sl-stack-bar"
                    style={{ width: `${layer.widthPct}%`, background: layer.color }}
                  >
                    <span className="sl-stack-num">{layer.level}</span>
                    <div>
                      <div className="sl-stack-name">{layer.name}</div>
                      <div className="sl-stack-desc">{layer.description}</div>
                    </div>
                  </div>
                </div>
              ))}
              <div className="sl-stack-legend">
                <span className="sl-legend-top">Layers 04–05: Strategic Differentiation (Scarcest Value)</span>
                <span className="sl-legend-bot">Layers 01–03: Execution &amp; Systemic Leverage</span>
              </div>
            </div>

            <div className="sl-cap-panel">
              <div className="sl-subhead">The 8 Foundational Capabilities</div>
              <div className="sl-cap-group">
                <div className="sl-cap-group-label">Part I · Cognitive &amp; Strategic Core</div>
                <div className="sl-cap-grid">
                  <div><strong>01 Taste</strong> — Recognize excellence among infinite options</div>
                  <div><strong>02 Vision</strong> — First-principles &amp; possibility-backward design</div>
                  <div><strong>03 Clarity</strong> — 7-element decomposition before delegating</div>
                  <div><strong>04 Judgment</strong> — Evidence-first &amp; adversarial self-critique</div>
                </div>
              </div>
              <div className="sl-cap-group">
                <div className="sl-cap-group-label">Part II · Systems, Orchestration &amp; Impact</div>
                <div className="sl-cap-grid">
                  <div><strong>05 Systems Thinking</strong> — Optimize end-to-end value chains</div>
                  <div><strong>06 Long-Running Agents</strong> — Context, hierarchy &amp; gates</div>
                  <div><strong>07 Curiosity</strong> — Socratic tutor → working prototypes</div>
                  <div><strong>08 Influence</strong> — Crisp memos &amp; stakeholder alignment</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {slide.id === 7 && (
          <div className="sl-col-stack">
            <div className="sl-grid-5">
              <div className="sl-disc-card">
                <span className="sl-disc-num">01</span>
                <h4>Adoption Scorecard</h4>
                <p>Target 90%+ weekly active &amp; 80%+ repeat usage. Aggregate by team only—zero surveillance.</p>
              </div>
              <div className="sl-disc-card">
                <span className="sl-disc-num">02</span>
                <h4>Champion Network</h4>
                <p>1 embedded peer per 15–20 staff with 2 protected hrs/wk. Mon find pain → Wed clinic → Fri publish.</p>
              </div>
              <div className="sl-disc-card">
                <span className="sl-disc-num">03</span>
                <h4>Workflow Challenge</h4>
                <p>Repeating 4-week cycle: Create → Analyze → Automate → Reuse. Share failed tests openly.</p>
              </div>
              <div className="sl-disc-card">
                <span className="sl-disc-num">04</span>
                <h4>Team Sport</h4>
                <p>Monthly 5-min live demos (incl. executives). Balanced Team Index rewards cross-team reuse.</p>
              </div>
              <div className="sl-disc-card sl-disc-emerald">
                <span className="sl-disc-num">05</span>
                <h4>Value Pipeline</h4>
                <p>5 workflows/dept: Baseline → Redesign → 2-Wk Pilot → Validate quality → Assign permanent owner.</p>
              </div>
            </div>

            <div className="sl-callout-strip sl-callout-navy">
              <strong>30-Minute Friday Leadership Review (4 Questions):</strong>{' '}
              (1) Is repeat adoption rising? (2) Which team is stalling &amp; why? (3) Which workflow proved cross-team value? (4) What <em>one</em> barrier do we remove Monday?
            </div>
          </div>
        )}

        {slide.id === 8 && (
          <div className="sl-col-stack">
            <div className="sl-hier-box sl-hier-dark">
              <strong>HUMAN DIRECTOR: VISION, OUTCOMES &amp; CONSTRAINTS</strong>
              <span>Defines problem, measurable success criteria, risk boundaries, and approval thresholds</span>
            </div>
            <div className="sl-hier-arrow">↓</div>
            <div className="sl-hier-box sl-hier-mid">
              <strong>LEAD ORCHESTRATOR AGENT · LIVING CONTEXT PLANE</strong>
              <span>Decomposes work · Maintains persistent memory, ADRs, decision logs &amp; task state · Coordinates handoffs</span>
            </div>
            <div className="sl-grid-4 sl-hier-arrow" aria-hidden="true">
              <span>↓</span>
              <span>↓</span>
              <span>↓</span>
              <span>↓</span>
            </div>
            <div className="sl-grid-4">
              <div className="sl-agent-node sl-node-emerald">
                <strong>Research Agent</strong>
                <span>Primary sources, evidence gathering, gap analysis</span>
              </div>
              <div className="sl-agent-node sl-node-azure">
                <strong>Engineering Agent</strong>
                <span>Architecture, code, prototypes &amp; integrations</span>
              </div>
              <div className="sl-agent-node sl-node-navy">
                <strong>Testing Agent</strong>
                <span>Compilation, test suites, edge cases &amp; security</span>
              </div>
              <div className="sl-agent-node sl-node-amber">
                <strong>Critic Agent</strong>
                <span>Challenges logic &amp; exposes hidden assumptions</span>
              </div>
            </div>
            <div className="sl-hier-box sl-hier-gate">
              <strong>VERIFICATION GATES &amp; HUMAN EXECUTIVE APPROVAL</strong>
              <span>Stage 1 Observer → Stage 2 Draft/Propose → Stage 3 Bounded Autonomous · Financial, security, legal &amp; high-stakes customer calls stay human</span>
            </div>
          </div>
        )}

        {slide.id === 9 && (
          <div className="sl-grid-2-uneven">
            <div className="sl-col-stack">
              <div className="sl-subhead">Three-Layer Balanced Metrics</div>
              <div className="sl-metric-tier">
                <span className="sl-tag sl-tag-azure">Layer 1 · Leading</span>
                <div><strong>Adoption Health:</strong> Weekly active, repeat usage, workflow reuse. <em>Never an individual quota.</em></div>
              </div>
              <div className="sl-metric-tier">
                <span className="sl-tag sl-tag-navy">Layer 2 · Guardrails</span>
                <div><strong>Velocity + Integrity:</strong> PR cycle time paired with Defect Escape Rate, AI Revert %, 30-day Code Survival &amp; DevEx.</div>
              </div>
              <div className="sl-metric-tier">
                <span className="sl-tag sl-tag-emerald">Layer 3 · Outcomes</span>
                <div><strong>Business Impact:</strong> Lead time to customer value, MTTR, and tracked <em>Capacity Redeployed</em>.</div>
              </div>
              <div className="sl-callout-strip sl-callout-emerald" style={{ marginTop: 'auto' }}>
                <strong>FinCore 8-Week Controlled Pilot (150 Engineers):</strong> −22% cycle time, zero defect escape regression, $2.3M productivity value unlocked.
              </div>
            </div>

            <div className="sl-col-stack">
              <div className="sl-subhead">CFO &amp; Privacy Guardrails</div>
              <div className="sl-card" style={{ padding: '14px 16px' }}>
                <div className="sl-tag sl-tag-navy" style={{ marginBottom: '6px' }}>CFO-Grade Math</div>
                <ul className="sl-tight-list">
                  <li>Never book “hours saved” as P&amp;L cost savings unless payroll drops.</li>
                  <li>Report <strong>Capacity Redeployed</strong> into roadmap, customers, or tech debt.</li>
                  <li>Budget <strong>30–40% above licenses</strong> for enablement, integration &amp; governance.</li>
                </ul>
              </div>
              <div className="sl-card" style={{ padding: '14px 16px' }}>
                <div className="sl-tag sl-tag-amber" style={{ marginBottom: '6px' }}>Eliminate Shadow AI</div>
                <ul className="sl-tight-list">
                  <li>Zero-retention enterprise sandboxes with contractual no-training terms.</li>
                  <li>Green / Amber / Red data tiers (public, internal, regulated PII/IP).</li>
                  <li>Aggregate telemetry only—protect psychological safety.</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {slide.id === 10 && (
          <div className="sl-col-stack">
            <div className="sl-roadmap-steps">
              {[
                {
                  step: 'STEP 01',
                  title: 'Diagnose Before Buying',
                  desc: 'Score Level 1–5 org maturity & map team time across Work, Work on Work, and Meta Work.',
                  out: 'Baseline + Top 2 Gaps',
                },
                {
                  step: 'STEP 02',
                  title: 'Subtract Before Automating',
                  desc: 'Run a 2-week subtraction sprint on recurring decks, status meetings, and redundant approvals.',
                  out: 'Cleaner Operating Canvas',
                },
                {
                  step: 'STEP 03',
                  title: 'Dual-Track First 90 Days',
                  desc: 'Run Leadership Capability Sprint (Taste/Judgment) in parallel with Team Cadence (Champions 1:15–20).',
                  out: '90%+ Habit + Pilots',
                },
                {
                  step: 'STEP 04',
                  title: 'Enforce Verification Gates',
                  desc: 'Match every pilot to domain gates (tests, primary sources, reproducible math) & named owners.',
                  out: 'Trusted Quality Bar',
                },
                {
                  step: 'STEP 05',
                  title: 'Compound Living Context',
                  desc: 'Graduate proven workflows into context-connected agents & reinvest freed hours into Meta Work.',
                  out: 'AI-Native Operating Model',
                },
              ].map((s) => (
                <div key={s.step} className="sl-step-card">
                  <div className="sl-step-num">{s.step}</div>
                  <h4>{s.title}</h4>
                  <p>{s.desc}</p>
                  <div className="sl-step-out">{s.out}</div>
                </div>
              ))}
            </div>

            <div className="sl-grid-3 sl-compact-strip">
              <div className="sl-pill-note"><strong>Level 1–2 Org:</strong> Prioritize privacy rules, champions &amp; workflow challenges first.</div>
              <div className="sl-pill-note"><strong>Level 3 Org:</strong> Run matched 8-week controlled pilots &amp; wire first context agents.</div>
              <div className="sl-pill-note"><strong>Level 4–5 Org:</strong> Standardize Context Plane, audit agent sprawl &amp; automate Meta Work.</div>
            </div>
          </div>
        )}

        {slide.id === 11 && (
          <div className="sl-col-stack">
            <table className="sl-table sl-roadmap-table">
              <thead>
                <tr>
                  <th style={{ width: '16%' }}>Horizon</th>
                  <th style={{ width: '42%' }}>Track A · Individual &amp; Leadership Capability Sprint</th>
                  <th style={{ width: '42%' }}>Track B · Organizational &amp; Team Operating Rollout</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <span className="sl-horizon-badge sl-bg-navy">Days 1–30</span>
                    <div className="sl-horizon-sub">Foundation</div>
                  </td>
                  <td>
                    <strong>Sharpen Thinking &amp; Taste:</strong> Daily exemplar analyses, decompose 1 ambiguous strategic problem, use AI strictly as adversarial sparring partner.
                    <div className="sl-deliv">Deliverable: 20 excellence briefs + 1 crisply framed problem.</div>
                  </td>
                  <td>
                    <strong>Baseline, Guardrails &amp; Activation:</strong> Publish zero-retention tools &amp; data tiers, recruit peer champions (1:15–20), launch aggregate scorecard &amp; subtraction sprint.
                    <div className="sl-deliv">Deliverable: Champion clinics live + first shared workflows.</div>
                  </td>
                </tr>
                <tr>
                  <td>
                    <span className="sl-horizon-badge sl-bg-azure">Days 31–60</span>
                    <div className="sl-horizon-sub">Execution</div>
                  </td>
                  <td>
                    <strong>Master AI Orchestration:</strong> Build persistent-context workflows, delegate to long-running specialist/critic agents, measure human intervention rates.
                    <div className="sl-deliv">Deliverable: 3 repeatable AI workflows with verified gains.</div>
                  </td>
                  <td>
                    <strong>Habit Formation &amp; Cross-Team Reuse:</strong> Run 4-week Workflow Challenges, coach lagging teams, showcase executive demos, enforce quality guardrails on pilots.
                    <div className="sl-deliv">Deliverable: 75%+ repeat adoption + cross-dept reuse.</div>
                  </td>
                </tr>
                <tr>
                  <td>
                    <span className="sl-horizon-badge sl-bg-emerald">Days 61–90</span>
                    <div className="sl-horizon-sub">Creation &amp; Scale</div>
                  </td>
                  <td>
                    <strong>Build &amp; Validate Impact:</strong> Target a real org bottleneck, ship an agent-built verified pilot with stakeholders, measure against baseline.
                    <div className="sl-deliv">Deliverable: 1 deployed pilot + metrics + executive case.</div>
                  </td>
                  <td>
                    <strong>Institutionalize &amp; Graduate Agents:</strong> Cross 90% weekly active usage, assign permanent workflow owners, report redeployed capacity, wire first live-context agents.
                    <div className="sl-deliv">Deliverable: Permanent operating cadence + Stage 1–2 agents.</div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {slide.id === 12 && (
          <div className="sl-col-stack">
            <div className="sl-grid-3">
              {[
                ['01', 'Baseline Without Surveillance', 'Measure team-level adoption & work-mix this week. Commit publicly to aggregate-only telemetry.'],
                ['02', 'Lock Privacy & CFO Framing', 'Publish Green/Amber/Red data rules and align finance on Capacity Redeployed vs. license TCO.'],
                ['03', 'Name Peer Champions', 'Appoint 1 respected practitioner per 15–20 staff with 2 formally protected hours every week.'],
                ['04', 'Schedule a Subtraction Sprint', 'Pause low-value recurring status meetings & decks; reinstate only those tied to named decisions.'],
                ['05', 'Launch Leadership Sprint', 'Have every VP/Director complete the 30-day Taste & Problem Decomposition sprint personally.'],
                ['06', 'Install Friday 30-Min Cadence', 'Review repeat usage, workflow reuse, quality guardrails, and remove 1 barrier every single week.'],
              ].map(([num, title, desc]) => (
                <div key={num} className="sl-action-card">
                  <div className="sl-action-num">{num}</div>
                  <h4>{title}</h4>
                  <p>{desc}</p>
                </div>
              ))}
            </div>

            <div className="sl-closing-cta">
              <div>
                <div className="sl-closing-kicker">Ready to Build Your Custom Roadmap?</div>
                <div className="sl-closing-text">
                  Run the 3-Minute Readiness Diagnostic &amp; 90-Day Program Sizer in the Executive Lab — or contact Satya Gunampalli · G5InfoTech (Satya@G5InfoTech.com).
                </div>
              </div>
              <div className="sl-closing-links no-print">
                <a href={withBasePath(baseUrl, '/toolkit/')} className="btn btn--azure" style={{ padding: '9px 15px', fontSize: '0.84rem' }}>
                  Launch Executive Lab &rarr;
                </a>
                <a href={withBasePath(baseUrl, '/individual/')} className="btn btn--ghost-light" style={{ padding: '9px 15px', fontSize: '0.84rem' }}>
                  Read Whitepaper
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="deck-slide-footer">
        <div className="deck-takeaway">
          <span className="deck-takeaway-label">KEY TAKEAWAY</span>
          <span>{slide.takeaway}</span>
        </div>
        <div className="deck-foot-brand">Satya Gunampalli · G5InfoTech</div>
      </div>
    </div>
  );
}

export default function ExecutiveDeck({ baseUrl }: ExecutiveDeckProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [showGrid, setShowGrid] = useState(false);
  const [showNotes, setShowNotes] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const total = EXECUTIVE_SLIDES.length;
  const currentSlide = EXECUTIVE_SLIDES[currentIdx];

  const goPrev = () => setCurrentIdx((i) => Math.max(0, i - 1));
  const goNext = () => setCurrentIdx((i) => Math.min(total - 1, i + 1));

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && stageRef.current) {
        await stageRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Fallback if fullscreen API is restricted in iframe/sandbox
      setIsFullscreen((prev) => !prev);
    }
  };

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || (e.key === ' ' && !showGrid)) {
        e.preventDefault();
        setCurrentIdx((i) => Math.min(total - 1, i + 1));
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        setCurrentIdx((i) => Math.max(0, i - 1));
      } else if (e.key === 'Home') {
        e.preventDefault();
        setCurrentIdx(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        setCurrentIdx(total - 1);
      } else if (e.key.toLowerCase() === 'g') {
        setShowGrid((g) => !g);
      } else if (e.key.toLowerCase() === 'n') {
        setShowNotes((n) => !n);
      } else if (e.key === 'Escape' && showGrid) {
        setShowGrid(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [total, showGrid]);

  const progressPct = ((currentIdx + 1) / total) * 100;

  return (
    <div className="deck-root">
      {/* Interactive Screen Deck */}
      <div
        ref={stageRef}
        className={`deck-shell no-print ${isFullscreen ? 'deck-shell--fs' : ''}`}
      >
        {/* Top Control Bar */}
        <div className="deck-toolbar">
          <div className="deck-toolbar-left">
            <span className="deck-counter">
              Slide <strong>{currentSlide.code}</strong> / {String(total).padStart(2, '0')}
            </span>
            <span className="deck-section-crumb">{currentSlide.section}</span>
          </div>

          <div className="deck-toolbar-actions">
            <button
              type="button"
              className={`deck-ctrl-btn ${showGrid ? 'is-active' : ''}`}
              onClick={() => setShowGrid((g) => !g)}
              title="Toggle slide grid overview (G)"
            >
              {showGrid ? 'Back to Slide' : 'All Slides (12)'}
            </button>
            <button
              type="button"
              className={`deck-ctrl-btn ${showNotes ? 'is-active' : ''}`}
              onClick={() => setShowNotes((n) => !n)}
              title="Toggle executive speaker notes (N)"
            >
              {showNotes ? 'Hide Notes' : 'Speaker Notes'}
            </button>
            <button
              type="button"
              className="deck-ctrl-btn"
              onClick={toggleFullscreen}
              title="Present fullscreen (F)"
            >
              {isFullscreen ? 'Exit Fullscreen' : 'Present'}
            </button>
            <button
              type="button"
              className="deck-ctrl-btn deck-ctrl-btn--primary"
              onClick={() => window.print()}
              title="Print or Save All 12 Slides as Landscape PDF"
            >
              Print / PDF Deck
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="deck-progress-track" aria-hidden="true">
          <div className="deck-progress-fill" style={{ width: `${progressPct}%` }} />
        </div>

        {showGrid ? (
          <div className="deck-grid-view" role="list" aria-label="All 12 Executive Slides">
            {EXECUTIVE_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                className={`deck-thumb-card ${idx === currentIdx ? 'is-current' : ''}`}
                onClick={() => {
                  setCurrentIdx(idx);
                  setShowGrid(false);
                }}
              >
                <div className="deck-thumb-top">
                  <span className="deck-thumb-num">{s.code}</span>
                  <span className="deck-thumb-sec">{s.section}</span>
                </div>
                <div className="deck-thumb-title">{s.title}</div>
                <p className="deck-thumb-sub">{s.takeaway}</p>
              </button>
            ))}
          </div>
        ) : (
          <>
            {/* Main 16:9 Stage */}
            <div className="deck-stage-wrap">
              <SlideCanvas slide={currentSlide} total={total} baseUrl={baseUrl} />
            </div>

            {/* Bottom Navigation Bar */}
            <div className="deck-nav-bar">
              <button
                type="button"
                className="deck-nav-btn"
                onClick={goPrev}
                disabled={currentIdx === 0}
              >
                &larr; Previous
              </button>

              <div className="deck-dots" role="tablist" aria-label="Jump to slide">
                {EXECUTIVE_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === currentIdx}
                    aria-label={`Slide ${s.code}: ${s.title}`}
                    title={`${s.code} · ${s.title}`}
                    className={`deck-dot ${idx === currentIdx ? 'is-active' : ''}`}
                    onClick={() => setCurrentIdx(idx)}
                  >
                    {s.code}
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="deck-nav-btn deck-nav-btn--next"
                onClick={goNext}
                disabled={currentIdx === total - 1}
              >
                Next &rarr;
              </button>
            </div>

            {/* Executive Speaker Notes & Facilitation Cue */}
            {showNotes && (
              <div className="deck-notes-drawer">
                <div className="deck-notes-col">
                  <div className="deck-notes-label">Executive Talking Points · Slide {currentSlide.code}</div>
                  <p>{currentSlide.speakerNotes}</p>
                </div>
                <div className="deck-notes-col deck-notes-prompt">
                  <div className="deck-notes-label">Leadership Team Discussion Question</div>
                  <p>“{currentSlide.discussionPrompt}”</p>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Print-Only Full 12-Slide Deck (1 Slide Per Landscape Page) */}
      <div className="deck-print-all" aria-hidden="true">
        {EXECUTIVE_SLIDES.map((slide) => (
          <div key={slide.id} className="deck-print-page">
            <SlideCanvas slide={slide} total={total} baseUrl={baseUrl} />
          </div>
        ))}
      </div>
    </div>
  );
}
