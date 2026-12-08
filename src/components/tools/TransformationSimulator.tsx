import React, { useState } from 'react';
import {
  ORG_PROFILES,
  SIM_LEVELS,
  evaluateArchetype,
  type OrgProfile,
  type DecisionOption,
} from '../../data/simulator';

interface TransformationSimulatorProps {
  baseUrl: string;
}

interface GameStats {
  valueM: number;
  debtSavedM: number;
  cycleTimePct: number; // negative = faster
  quality: number;      // 0-100
  trust: number;        // 0-100
  adoption: number;     // 0-100
  workPct: number;
  coordPct: number;
  metaPct: number;
  roiPct: number;
}

interface DecisionRecord {
  level: number;
  stageName: string;
  chosen: DecisionOption;
}

const INITIAL_STATS: GameStats = {
  valueM: 0,
  debtSavedM: 0,
  cycleTimePct: 0,
  quality: 74,
  trust: 68,
  adoption: 58,
  workPct: 33,
  coordPct: 61,
  metaPct: 6,
  roiPct: 0,
};

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function normalizeWorkMix(work: number, coord: number, meta: number) {
  let w = clamp(work, 15, 70);
  let c = clamp(coord, 14, 72);
  let m = clamp(meta, 3, 40);
  const sum = w + c + m;
  w = Math.round((w / sum) * 100);
  m = Math.round((m / sum) * 100);
  c = 100 - w - m;
  return { workPct: w, coordPct: c, metaPct: m };
}

function withBasePath(baseUrl: string, path: string): string {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${cleanBase}${cleanPath}`;
}

function fmtMoney(val: number): string {
  const abs = Math.abs(val);
  const sign = val < 0 ? '−' : '';
  return `${sign}$${abs.toFixed(1)}M`;
}

export default function TransformationSimulator({ baseUrl }: TransformationSimulatorProps) {
  const [phase, setPhase] = useState<'intro' | 'playing' | 'summary'>('intro');
  const [selectedProfile, setSelectedProfile] = useState<OrgProfile>(ORG_PROFILES[1]);
  const [levelIdx, setLevelIdx] = useState(0);
  const [stats, setStats] = useState<GameStats>(INITIAL_STATS);
  const [activeDecision, setActiveDecision] = useState<DecisionOption | null>(null);
  const [history, setHistory] = useState<DecisionRecord[]>([]);
  const [copied, setCopied] = useState(false);

  const currentLevel = SIM_LEVELS[levelIdx];

  const startGame = (profile: OrgProfile) => {
    setSelectedProfile(profile);
    setStats(INITIAL_STATS);
    setLevelIdx(0);
    setActiveDecision(null);
    setHistory([]);
    setCopied(false);
    setPhase('playing');
  };

  const handleChoose = (opt: DecisionOption) => {
    const d = opt.delta;
    const rawValue = stats.valueM + selectedProfile.annualPayrollM * d.valueMFactor;
    const rawDebt = stats.debtSavedM + selectedProfile.annualPayrollM * d.debtSavedMFactor;
    const mix = normalizeWorkMix(
      stats.workPct + d.workDelta,
      stats.coordPct + d.coordDelta,
      stats.metaPct + d.metaDelta
    );

    const nextStats: GameStats = {
      valueM: Math.max(-selectedProfile.aiBudgetM, Number(rawValue.toFixed(2))),
      debtSavedM: Number(rawDebt.toFixed(2)),
      cycleTimePct: clamp(stats.cycleTimePct + d.cycleTimeDelta, -45, 25),
      quality: clamp(stats.quality + d.qualityDelta, 15, 100),
      trust: clamp(stats.trust + d.trustDelta, 15, 100),
      adoption: clamp(stats.adoption + d.adoptionDelta, 20, 97),
      workPct: mix.workPct,
      coordPct: mix.coordPct,
      metaPct: mix.metaPct,
      roiPct: clamp(stats.roiPct + d.roiBoostPct, -90, 460),
    };

    setStats(nextStats);
    setActiveDecision(opt);
    setHistory((prev) => [
      ...prev,
      {
        level: currentLevel.level,
        stageName: currentLevel.stageName,
        chosen: opt,
      },
    ]);
  };

  const handleNextLevel = () => {
    setActiveDecision(null);
    if (levelIdx + 1 < SIM_LEVELS.length) {
      setLevelIdx((i) => i + 1);
    } else {
      setPhase('summary');
    }
  };

  const optimalCount = history.filter((h) => h.chosen.qualityTier === 'optimal').length;
  const archetype = evaluateArchetype(optimalCount, stats.quality, stats.trust, stats.roiPct);
  const fullTcoM = Number((selectedProfile.aiBudgetM * 1.35).toFixed(2));
  const netAnnualImpactM = Number((stats.valueM + Math.max(0, stats.debtSavedM)).toFixed(1));
  const paybackMonths =
    stats.valueM > 0.2 ? Math.max(5, Math.min(36, Math.round((fullTcoM / stats.valueM) * 12))) : null;
  const metaMultiplier = Number((stats.metaPct / INITIAL_STATS.metaPct).toFixed(1));

  const copySummary = () => {
    const lines = [
      `AI-Native Enterprise Simulation Scorecard — Satya Gunampalli | G5InfoTech`,
      `Organization: ${selectedProfile.name} (${selectedProfile.employees} employees | $${selectedProfile.annualPayrollM}M payroll)`,
      `Executive Archetype: ${archetype.title} (${archetype.maturityLevel})`,
      ``,
      `Boardroom Business Outcomes:`,
      `- Verified Annual Capacity Unlocked: ${fmtMoney(stats.valueM)} / yr`,
      `- Tech Debt & Rework Impact: ${fmtMoney(stats.debtSavedM)}`,
      `- 3-Year Net ROI: ${stats.roiPct > 0 ? '+' : ''}${stats.roiPct}%${paybackMonths ? ` (~${paybackMonths} mo payback)` : ''}`,
      `- Delivery Cycle Time Change: ${stats.cycleTimePct > 0 ? '+' : ''}${stats.cycleTimePct}%`,
      `- Codebase & Quality Integrity: ${stats.quality}/100 | Org Trust: ${stats.trust}/100`,
      `- Work Mix Transformation: Work ${stats.workPct}% · Coordination ${stats.coordPct}% (from 61%) · Meta Work ${stats.metaPct}% (${metaMultiplier}x)`,
      ``,
      `Play the simulation: https://satya-ai-guru.github.io/ai-transformation/simulator/`,
    ];
    navigator.clipboard?.writeText(lines.join('\n')).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    });
  };

  return (
    <div className="sim-shell">
      {/* Persistent Top Executive ROI HUD */}
      <div className="sim-hud">
        <div className="sim-hud-top">
          <div className="sim-hud-org">
            <span className="sim-hud-badge">
              {phase === 'intro'
                ? 'Executive Simulation'
                : phase === 'summary'
                  ? 'Final Boardroom Review'
                  : `${currentLevel.code} · ${currentLevel.quarter}`}
            </span>
            <span className="sim-hud-title">
              {selectedProfile.name} ({selectedProfile.employees.toLocaleString()} Staff)
            </span>
          </div>
          <div className="sim-hud-sub">
            Payroll: ${selectedProfile.annualPayrollM}M · AI TCO (incl. +35% enablement): ${fullTcoM}M
            {phase !== 'intro' && (
              <button
                type="button"
                onClick={() => setPhase('intro')}
                style={{
                  marginLeft: '14px',
                  background: 'rgba(255,255,255,0.12)',
                  color: '#fff',
                  border: '1px solid rgba(255,255,255,0.28)',
                  borderRadius: '4px',
                  padding: '3px 9px',
                  fontSize: '0.72rem',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-mono)',
                }}
              >
                Restart
              </button>
            )}
          </div>
        </div>

        <div className="sim-hud-metrics">
          <div className="sim-kpi">
            <div className="sim-kpi-label">Verified Value / Yr</div>
            <div
              className={`sim-kpi-val ${
                stats.valueM >= selectedProfile.annualPayrollM * 0.06
                  ? 'sim-kpi-val--good'
                  : stats.valueM < 0
                    ? 'sim-kpi-val--bad'
                    : ''
              }`}
            >
              {fmtMoney(stats.valueM)}
            </div>
            <div className="sim-kpi-sub">Capacity redeployed</div>
          </div>

          <div className="sim-kpi">
            <div className="sim-kpi-label">3-Year Net ROI</div>
            <div
              className={`sim-kpi-val ${
                stats.roiPct >= 180
                  ? 'sim-kpi-val--good'
                  : stats.roiPct < 0
                    ? 'sim-kpi-val--bad'
                    : 'sim-kpi-val--warn'
              }`}
            >
              {stats.roiPct > 0 ? `+${stats.roiPct}%` : `${stats.roiPct}%`}
            </div>
            <div className="sim-kpi-sub">
              {paybackMonths ? `~${paybackMonths} mo payback` : 'Baseline stage'}
            </div>
          </div>

          <div className="sim-kpi">
            <div className="sim-kpi-label">Delivery Cycle Time</div>
            <div
              className={`sim-kpi-val ${
                stats.cycleTimePct <= -15
                  ? 'sim-kpi-val--good'
                  : stats.cycleTimePct > 0
                    ? 'sim-kpi-val--bad'
                    : ''
              }`}
            >
              {stats.cycleTimePct > 0 ? `+${stats.cycleTimePct}%` : `${stats.cycleTimePct}%`}
            </div>
            <div className="sim-kpi-sub">
              {stats.cycleTimePct < 0 ? 'Faster time-to-market' : stats.cycleTimePct > 0 ? 'Slower (rework drag)' : 'Current baseline'}
            </div>
          </div>

          <div className="sim-kpi">
            <div className="sim-kpi-label">Quality &amp; Integrity</div>
            <div
              className={`sim-kpi-val ${
                stats.quality >= 82
                  ? 'sim-kpi-val--good'
                  : stats.quality < 60
                    ? 'sim-kpi-val--bad'
                    : 'sim-kpi-val--warn'
              }`}
            >
              {stats.quality}/100
            </div>
            <div className="sim-kpi-sub">Defect &amp; survival floor</div>
          </div>

          <div className="sim-kpi">
            <div className="sim-kpi-label">Org Trust &amp; Habit</div>
            <div
              className={`sim-kpi-val ${
                stats.trust >= 80
                  ? 'sim-kpi-val--good'
                  : stats.trust < 55
                    ? 'sim-kpi-val--bad'
                    : 'sim-kpi-val--warn'
              }`}
            >
              {stats.trust}/100
            </div>
            <div className="sim-kpi-sub">{stats.adoption}% repeat adoption</div>
          </div>
        </div>

        {/* Live Animated Three Kinds of Work Bar */}
        <div className="sim-workmix-wrap">
          <div className="sim-workmix-legend">
            <span>LIVE ORGANIZATIONAL WORK MIX (THREE KINDS OF WORK)</span>
            <span>
              Work (Value): <strong>{stats.workPct}%</strong> · Work on Work (Coord):{' '}
              <strong>{stats.coordPct}%</strong> · Meta Work (Redesign):{' '}
              <strong style={{ color: '#6ee7b7' }}>{stats.metaPct}% ({metaMultiplier}×)</strong>
            </span>
          </div>
          <div className="sim-workmix-bar" role="img" aria-label={`Work ${stats.workPct}%, Coordination ${stats.coordPct}%, Meta Work ${stats.metaPct}%`}>
            <div style={{ width: `${stats.workPct}%`, background: '#00a0e0' }}>
              Work {stats.workPct}%
            </div>
            <div style={{ width: `${stats.coordPct}%`, background: '#d97706' }}>
              Coord {stats.coordPct}%
            </div>
            <div style={{ width: `${stats.metaPct}%`, background: '#059669' }}>
              Meta {stats.metaPct}%
            </div>
          </div>
        </div>
      </div>

      {/* 5-Stage Progress Rail */}
      <div className="sim-rail">
        {SIM_LEVELS.map((lv, idx) => {
          const isDone = phase === 'summary' || (phase === 'playing' && idx < levelIdx);
          const isActive = phase === 'playing' && idx === levelIdx;
          return (
            <div
              key={lv.level}
              className={`sim-rail-step ${isActive ? 'is-active' : ''} ${isDone ? 'is-done' : ''}`}
            >
              <span className="sim-rail-num">
                {isDone ? '✓ ' : ''}
                {lv.code}
              </span>
              <span className="sim-rail-name">
                {lv.level === 1 && 'Individual Advantage'}
                {lv.level === 2 && 'AI-Powered Teams'}
                {lv.level === 3 && 'SDD & Living Context'}
                {lv.level === 4 && 'Agent Swarms'}
                {lv.level === 5 && 'AI-Native Org'}
              </span>
            </div>
          );
        })}
      </div>

      {/* Main Game Stage Body */}
      <div className="sim-body">
        {phase === 'intro' && (
          <div>
            <div className="sim-intro-head">
              <span className="kicker">Interactive C-Suite Strategy Game · 5 Stages · 4 Minutes</span>
              <h2 style={{ marginBottom: '10px' }}>
                Step Into the CTO / CEO Seat: Transform Your Organization Into an AI-Native Enterprise
              </h2>
              <p style={{ fontSize: '0.96rem' }}>
                Guide your company across five realistic transformation stages—from chaotic individual
                tool access to AI-powered teams orchestrating governed swarms of specialized agents.
                At every level, inspect <strong>what humans do vs. what agents do</strong>, make a
                high-stakes boardroom decision, and watch your live CFO ROI, delivery velocity, code
                integrity, and organizational work mix respond in real time.
              </p>
            </div>

            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--brand-navy)' }}>
              Step 1 · Choose Your Organization Scale (Calibrates Live CFO Financial Math)
            </div>

            <div className="sim-profile-grid">
              {ORG_PROFILES.map((prof) => {
                const isSel = selectedProfile.id === prof.id;
                return (
                  <button
                    key={prof.id}
                    type="button"
                    className={`sim-profile-card ${isSel ? 'is-selected' : ''}`}
                    onClick={() => setSelectedProfile(prof)}
                  >
                    <span className="tag tag--azure">{prof.label}</span>
                    <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem', fontWeight: 600, color: 'var(--ink-primary)' }}>
                      {prof.name}
                    </div>
                    <div className="sim-profile-stats">
                      <div><strong>{prof.employees.toLocaleString()}</strong> Staff</div>
                      <div><strong>{prof.engineers}</strong> Engineers</div>
                      <div><strong>${prof.annualPayrollM}M</strong> Payroll</div>
                      <div><strong>${prof.aiBudgetM}M</strong> AI Budget</div>
                    </div>
                    <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', margin: 0 }}>
                      {prof.tagline}
                    </p>
                  </button>
                );
              })}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px', paddingTop: '8px' }}>
              <div style={{ fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
                <strong>Starting Baseline:</strong> 58% shallow AI usage · 61% time lost to coordination · 6% Meta Work · $0 verified ROI.
              </div>
              <button
                type="button"
                className="btn btn--primary"
                style={{ padding: '14px 26px', fontSize: '0.98rem' }}
                onClick={() => startGame(selectedProfile)}
              >
                Launch Stage 01 as {selectedProfile.name} CEO &rarr;
              </button>
            </div>
          </div>
        )}

        {phase === 'playing' && (
          <div>
            {/* Human vs Agent Swarm Split Theater */}
            <div className="sim-theater">
              <div className="sim-theater-top">
                <div>
                  <span className="kicker" style={{ marginBottom: '2px' }}>
                    Operating Model Blueprint · {currentLevel.code}
                  </span>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', fontWeight: 600 }}>
                    {currentLevel.stageName}
                  </h3>
                </div>
                <span className="tag tag--work">Human–Agent Division of Labor</span>
              </div>

              <div className="sim-topology-flow" aria-label="Operating Topology">
                {currentLevel.swarmTopology.map((node, i) => (
                  <React.Fragment key={node}>
                    <span
                      className={`sim-topo-node ${
                        node.toLowerCase().includes('agent') ||
                        node.toLowerCase().includes('swarm') ||
                        node.toLowerCase().includes('copilot') ||
                        node.toLowerCase().includes('gateway')
                          ? 'sim-topo-node--agent'
                          : ''
                      }`}
                    >
                      {node}
                    </span>
                    {i < currentLevel.swarmTopology.length - 1 && (
                      <span className="sim-topo-arrow" aria-hidden="true">&rarr;</span>
                    )}
                  </React.Fragment>
                ))}
              </div>

              <div className="sim-split-grid">
                <div className="sim-role-box sim-role-box--human">
                  <h4>{currentLevel.humanRoleTitle}</h4>
                  <ul>
                    {currentLevel.humanTasks.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>

                <div className="sim-role-box sim-role-box--agent">
                  <h4>{currentLevel.agentRoleTitle}</h4>
                  <ul>
                    {currentLevel.agentTasks.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Executive Dilemma */}
            <div className="sim-scenario-box">
              <span className="kicker" style={{ marginBottom: '4px' }}>
                Boardroom Decision {currentLevel.level} of {SIM_LEVELS.length} · {currentLevel.quarter}
              </span>
              <h2 style={{ fontSize: 'clamp(1.4rem, 2.3vw, 1.85rem)', marginBottom: '10px' }}>
                {currentLevel.headline}
              </h2>
              <p style={{ fontSize: '0.96rem', marginBottom: 0 }}>{currentLevel.situation}</p>

              <div className="sim-quote-box">
                <div className="sim-quote-text">{currentLevel.stakeholderQuote.quote}</div>
                <div className="sim-quote-author">
                  — {currentLevel.stakeholderQuote.speaker}, {currentLevel.stakeholderQuote.role}
                </div>
              </div>
            </div>

            {/* Choice Cards OR Immediate Consequence Debrief */}
            {!activeDecision ? (
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.73rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: 'var(--brand-navy)',
                    marginBottom: '12px',
                  }}
                >
                  Make Your Executive Call (Impacts Live CFO ROI, Integrity &amp; Work Mix)
                </div>

                <div className="sim-options-grid">
                  {currentLevel.options.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className="sim-option-card"
                      onClick={() => handleChoose(opt)}
                    >
                      <div className="sim-opt-top">
                        <span className="sim-opt-letter">{opt.id}</span>
                        <span className="sim-opt-badge">{opt.badge}</span>
                      </div>
                      <div className="sim-opt-title">{opt.title}</div>
                      <p className="sim-opt-desc">{opt.summary}</p>
                      <span className="sim-opt-cta">Execute This Strategy &rarr;</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className={`sim-debrief sim-debrief--${activeDecision.qualityTier}`}>
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                  <span
                    className={`tag ${
                      activeDecision.qualityTier === 'optimal'
                        ? 'tag--meta'
                        : activeDecision.qualityTier === 'cautious'
                          ? 'tag--coord'
                          : 'tag--work'
                    }`}
                  >
                    {activeDecision.qualityTier === 'optimal'
                      ? 'High-Leverage Transformation Move'
                      : activeDecision.qualityTier === 'cautious'
                        ? 'Incremental / Defensive Move'
                        : 'Executive Trap Triggered'}
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
                    Choice {activeDecision.id} · {activeDecision.badge}
                  </span>
                </div>

                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.45rem', marginBottom: '8px' }}>
                  {activeDecision.outcomeHeadline}
                </h3>
                <p style={{ fontSize: '0.94rem', color: 'var(--ink-primary)', marginBottom: 0 }}>
                  {activeDecision.boardReaction}
                </p>

                <div className="sim-deltas-row">
                  <span
                    className={`sim-delta-pill ${
                      activeDecision.delta.valueMFactor >= 0 ? 'sim-delta-pill--pos' : 'sim-delta-pill--neg'
                    }`}
                  >
                    Value: {activeDecision.delta.valueMFactor >= 0 ? '+' : ''}
                    {fmtMoney(selectedProfile.annualPayrollM * activeDecision.delta.valueMFactor)}/yr
                  </span>
                  <span
                    className={`sim-delta-pill ${
                      activeDecision.delta.roiBoostPct >= 0 ? 'sim-delta-pill--pos' : 'sim-delta-pill--neg'
                    }`}
                  >
                    3-Yr ROI: {activeDecision.delta.roiBoostPct >= 0 ? '+' : ''}
                    {activeDecision.delta.roiBoostPct}%
                  </span>
                  <span
                    className={`sim-delta-pill ${
                      activeDecision.delta.cycleTimeDelta <= 0 ? 'sim-delta-pill--pos' : 'sim-delta-pill--neg'
                    }`}
                  >
                    Cycle Time: {activeDecision.delta.cycleTimeDelta > 0 ? '+' : ''}
                    {activeDecision.delta.cycleTimeDelta}%
                  </span>
                  <span
                    className={`sim-delta-pill ${
                      activeDecision.delta.qualityDelta >= 0 ? 'sim-delta-pill--pos' : 'sim-delta-pill--neg'
                    }`}
                  >
                    Quality: {activeDecision.delta.qualityDelta >= 0 ? '+' : ''}
                    {activeDecision.delta.qualityDelta}
                  </span>
                  <span
                    className={`sim-delta-pill ${
                      activeDecision.delta.trustDelta >= 0 ? 'sim-delta-pill--pos' : 'sim-delta-pill--neg'
                    }`}
                  >
                    Trust: {activeDecision.delta.trustDelta >= 0 ? '+' : ''}
                    {activeDecision.delta.trustDelta}
                  </span>
                  <span
                    className={`sim-delta-pill ${
                      activeDecision.delta.coordDelta <= 0 ? 'sim-delta-pill--pos' : 'sim-delta-pill--neg'
                    }`}
                  >
                    Coord Overhead: {activeDecision.delta.coordDelta > 0 ? '+' : ''}
                    {activeDecision.delta.coordDelta}%
                  </span>
                </div>

                <div className="sim-lesson-box">
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--brand-navy)', marginBottom: '4px' }}>
                    Strategic Playbook Insight
                  </div>
                  <p style={{ margin: '0 0 8px' }}>{activeDecision.frameworkLesson}</p>
                  <a
                    href={withBasePath(baseUrl, activeDecision.frameworkLinkHref)}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ fontSize: '0.84rem', fontWeight: 700 }}
                  >
                    {activeDecision.frameworkLinkLabel} &#8599;
                  </a>
                </div>

                <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'flex-end' }}>
                  <button type="button" className="btn btn--primary" onClick={handleNextLevel}>
                    {levelIdx + 1 < SIM_LEVELS.length
                      ? `Advance to Stage 0${levelIdx + 2} →`
                      : 'View Final Boardroom ROI Scorecard →'}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {phase === 'summary' && (
          <div>
            <div className="sim-final-banner">
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px' }}>
                <div style={{ maxWidth: '68ch' }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#7dd3fc', marginBottom: '6px' }}>
                    Final Boardroom Outcome · {archetype.maturityLevel}
                  </div>
                  <h2 style={{ color: '#ffffff', fontSize: 'clamp(1.75rem, 3vw, 2.35rem)', marginBottom: '10px' }}>
                    {archetype.title}
                  </h2>
                  <p style={{ color: 'rgba(248,250,252,0.88)', fontSize: '0.96rem', marginBottom: '10px' }}>
                    {archetype.diagnosis}
                  </p>
                  <p style={{ color: '#bae6fd', fontSize: '0.9rem', margin: 0, fontWeight: 600 }}>
                    Board Verdict: {archetype.boardVerdict}
                  </p>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '10px', padding: '16px 20px', textAlign: 'center', minWidth: '170px' }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: '#7dd3fc', textTransform: 'uppercase' }}>
                    Optimal Calls
                  </div>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2.4rem', fontWeight: 600, color: '#ffffff', lineHeight: 1.1 }}>
                    {optimalCount} / 5
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.75)' }}>
                    {selectedProfile.name}
                  </div>
                </div>
              </div>
            </div>

            {/* CFO Business Outcomes Grid */}
            <div className="sim-final-grid">
              <div className="stat-card" style={{ borderTop: '3px solid var(--meta-color)' }}>
                <div className="stat-value" style={{ color: 'var(--meta-color)' }}>
                  {fmtMoney(netAnnualImpactM)}
                </div>
                <div className="stat-label">Annual Business Impact</div>
                <div className="stat-sub">
                  {fmtMoney(stats.valueM)} redeployed capacity + {fmtMoney(Math.max(0, stats.debtSavedM))} debt averted
                </div>
              </div>

              <div className="stat-card" style={{ borderTop: '3px solid var(--brand-navy)' }}>
                <div className="stat-value">
                  {stats.roiPct > 0 ? `+${stats.roiPct}%` : `${stats.roiPct}%`}
                </div>
                <div className="stat-label">3-Year Net ROI</div>
                <div className="stat-sub">
                  Against ${fullTcoM}M full Year-1 TCO {paybackMonths ? `(~${paybackMonths} mo payback)` : ''}
                </div>
              </div>

              <div className="stat-card" style={{ borderTop: '3px solid var(--brand-azure-ink)' }}>
                <div className="stat-value" style={{ color: 'var(--brand-azure-ink)' }}>
                  {stats.cycleTimePct > 0 ? `+${stats.cycleTimePct}%` : `${stats.cycleTimePct}%`}
                </div>
                <div className="stat-label">Delivery Cycle Time</div>
                <div className="stat-sub">
                  Quality Integrity: {stats.quality}/100 · Trust: {stats.trust}/100
                </div>
              </div>

              <div className="stat-card" style={{ borderTop: '3px solid var(--meta-color)', background: 'var(--bg-tint-emerald)' }}>
                <div className="stat-value" style={{ color: 'var(--meta-color)' }}>
                  {metaMultiplier}&times;
                </div>
                <div className="stat-label">Meta-Work Dividend</div>
                <div className="stat-sub">
                  Coordination cut from 61% &rarr; {stats.coordPct}%; Meta Work up 6% &rarr; {stats.metaPct}%
                </div>
              </div>
            </div>

            {/* Decision Log + Next Actions */}
            <div className="grid-2" style={{ gap: '22px', marginBottom: '26px' }}>
              <div className="card" style={{ padding: '20px' }}>
                <div className="card-meta">5-Stage Decision Audit Trail</div>
                <h3 style={{ marginBottom: '12px' }}>How Your Transformation Unfolded</h3>
                <div style={{ border: '1px solid var(--border-hairline)', borderRadius: '6px' }}>
                  {history.map((item) => (
                    <div key={item.level} className="sim-history-row">
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 700, color: 'var(--brand-navy)' }}>
                        STAGE 0{item.level}
                      </span>
                      <div>
                        <div style={{ fontWeight: 700, color: 'var(--ink-primary)' }}>{item.chosen.title}</div>
                        <div style={{ fontSize: '0.77rem', color: 'var(--ink-muted)' }}>{item.chosen.outcomeHeadline}</div>
                      </div>
                      <span
                        className={`tag ${
                          item.chosen.qualityTier === 'optimal'
                            ? 'tag--meta'
                            : item.chosen.qualityTier === 'cautious'
                              ? 'tag--coord'
                              : 'tag--work'
                        }`}
                        style={{ textAlign: 'center' }}
                      >
                        {item.chosen.qualityTier === 'optimal'
                          ? 'Optimal'
                          : item.chosen.qualityTier === 'cautious'
                            ? 'Cautious'
                            : 'Trap'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card" style={{ padding: '20px', background: 'var(--bg-canvas)' }}>
                <div className="card-meta" style={{ color: 'var(--meta-color)' }}>Turn Simulation Into Real Action</div>
                <h3 style={{ marginBottom: '12px' }}>Your Recommended Monday Morning Moves</h3>
                <ol style={{ margin: '0 0 20px', paddingLeft: '20px', fontSize: '0.9rem', lineHeight: 1.55 }}>
                  {archetype.topActions.map((act) => (
                    <li key={act} style={{ marginBottom: '8px' }}>{act}</li>
                  ))}
                </ol>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', paddingTop: '12px', borderTop: '1px solid var(--border-hairline)' }}>
                  <a href={withBasePath(baseUrl, '/toolkit/')} className="btn btn--primary" style={{ padding: '10px 15px', fontSize: '0.85rem' }}>
                    Run Real 3-Min Readiness Diagnostic &rarr;
                  </a>
                  <a href={withBasePath(baseUrl, '/slides/')} className="btn btn--secondary" style={{ padding: '10px 15px', fontSize: '0.85rem' }}>
                    Present 12-Slide Exec Deck
                  </a>
                </div>
              </div>
            </div>

            {/* Bottom Controls */}
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px', paddingTop: '16px', borderTop: '1px solid var(--border-hairline)' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                <button
                  type="button"
                  className="btn btn--secondary"
                  onClick={copySummary}
                >
                  {copied ? '✓ Executive Scorecard Copied!' : 'Copy Boardroom Scorecard'}
                </button>
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={() => setPhase('intro')}
                >
                  Play Again / Try Another Org Size
                </button>
              </div>
              <a href={withBasePath(baseUrl, '/about/')} style={{ fontSize: '0.88rem', fontWeight: 700 }}>
                Book a Live Executive Workshop with Satya Gunampalli &rarr;
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
