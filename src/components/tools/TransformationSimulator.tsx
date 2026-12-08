import React, { useState, useEffect } from 'react';
import {
  ORG_PROFILES,
  SIM_LEVELS,
  evaluateArchetype,
  type OrgProfile,
  type DecisionOption,
  type WorkMix,
} from '../../data/simulator';

interface TransformationSimulatorProps {
  baseUrl: string;
}

interface GameStats {
  valueM: number;
  debtSavedM: number;
  cycleTimePct: number;
  quality: number;
  trust: number;
  adoption: number;
  workPct: number;
  coordPct: number;
  metaPct: number;
  roiPct: number;
}

interface DecisionRecord {
  level: number;
  code: string;
  stageName: string;
  chosen: DecisionOption;
  beforeMix: WorkMix;
  afterMix: WorkMix;
}

function makeInitialStats(profile: OrgProfile): GameStats {
  return {
    valueM: 0,
    debtSavedM: 0,
    cycleTimePct: 0,
    quality: 74,
    trust: 68,
    adoption: 58,
    workPct: profile.baselineMix.workPct,
    coordPct: profile.baselineMix.coordPct,
    metaPct: profile.baselineMix.metaPct,
    roiPct: 0,
  };
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function applyWorkMixDelta(current: WorkMix, workDelta: number, coordDelta: number, metaDelta: number): WorkMix {
  let w = clamp(current.workPct + workDelta, 15, 68);
  let c = clamp(current.coordPct + coordDelta, 8, 72);
  let m = clamp(current.metaPct + metaDelta, 3, 42);
  const sum = w + c + m;
  w = Math.round((w / sum) * 100);
  m = Math.round((m / sum) * 100);
  c = Math.max(6, 100 - w - m);
  if (w + c + m !== 100) {
    w = 100 - c - m;
  }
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

function fmtSigned(val: number, suffix = '%'): string {
  if (val > 0) return `+${val}${suffix}`;
  if (val < 0) return `−${Math.abs(val)}${suffix}`;
  return `0${suffix}`;
}

export default function TransformationSimulator({ baseUrl }: TransformationSimulatorProps) {
  const [phase, setPhase] = useState<'intro' | 'playing' | 'summary'>('intro');
  const [selectedProfile, setSelectedProfile] = useState<OrgProfile>(ORG_PROFILES[1]);
  const [levelIdx, setLevelIdx] = useState(0);
  const [stats, setStats] = useState<GameStats>(() => makeInitialStats(ORG_PROFILES[1]));
  const [activeDecision, setActiveDecision] = useState<DecisionOption | null>(null);
  const [lastMixShift, setLastMixShift] = useState<{ before: WorkMix; after: WorkMix } | null>(null);
  const [history, setHistory] = useState<DecisionRecord[]>([]);
  const [copied, setCopied] = useState(false);

  // Sync with ?org=midmarket|growth|enterprise deep links from the Framework -> Simulator dropdown
  useEffect(() => {
    const syncFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const orgParam = params.get('org');
      if (!orgParam) return;
      const found = ORG_PROFILES.find((p) => p.id === orgParam);
      if (found) {
        setSelectedProfile(found);
        setStats(makeInitialStats(found));
        setLevelIdx(0);
        setActiveDecision(null);
        setLastMixShift(null);
        setHistory([]);
        setPhase('playing');
      }
    };
    syncFromUrl();
    window.addEventListener('popstate', syncFromUrl);
    return () => window.removeEventListener('popstate', syncFromUrl);
  }, []);

  const currentLevel = SIM_LEVELS[levelIdx];

  // Selecting a profile on Intro screen immediately updates the Live Work Mix & HUD baseline
  const handleSelectProfile = (profile: OrgProfile) => {
    setSelectedProfile(profile);
    if (phase === 'intro') {
      setStats(makeInitialStats(profile));
    }
  };

  const startGame = (profile: OrgProfile) => {
    setSelectedProfile(profile);
    setStats(makeInitialStats(profile));
    setLevelIdx(0);
    setActiveDecision(null);
    setLastMixShift(null);
    setHistory([]);
    setCopied(false);
    setPhase('playing');
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('org', profile.id);
      window.history.replaceState({}, '', url.toString());
    }
  };

  const handleChoose = (opt: DecisionOption) => {
    const d = opt.delta;
    const beforeMix: WorkMix = {
      workPct: stats.workPct,
      coordPct: stats.coordPct,
      metaPct: stats.metaPct,
    };
    const afterMix = applyWorkMixDelta(beforeMix, d.workDelta, d.coordDelta, d.metaDelta);

    const rawValue = stats.valueM + selectedProfile.annualPayrollM * d.valueMFactor;
    const rawDebt = stats.debtSavedM + selectedProfile.annualPayrollM * d.debtSavedMFactor;

    const nextStats: GameStats = {
      valueM: Math.max(-selectedProfile.aiBudgetM, Number(rawValue.toFixed(2))),
      debtSavedM: Number(rawDebt.toFixed(2)),
      cycleTimePct: clamp(stats.cycleTimePct + d.cycleTimeDelta, -45, 25),
      quality: clamp(stats.quality + d.qualityDelta, 15, 100),
      trust: clamp(stats.trust + d.trustDelta, 15, 100),
      adoption: clamp(stats.adoption + d.adoptionDelta, 20, 97),
      workPct: afterMix.workPct,
      coordPct: afterMix.coordPct,
      metaPct: afterMix.metaPct,
      roiPct: clamp(stats.roiPct + d.roiBoostPct, -90, 460),
    };

    setStats(nextStats);
    setActiveDecision(opt);
    setLastMixShift({ before: beforeMix, after: afterMix });
    setHistory((prev) => [
      ...prev,
      {
        level: currentLevel.level,
        code: currentLevel.code,
        stageName: currentLevel.stageName,
        chosen: opt,
        beforeMix,
        afterMix,
      },
    ]);
  };

  const handleNextLevel = () => {
    setActiveDecision(null);
    setLastMixShift(null);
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
  const baselineMeta = selectedProfile.baselineMix.metaPct;
  const metaMultiplier = Number((stats.metaPct / baselineMeta).toFixed(1));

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
      `- Work Mix Transformation: Work ${selectedProfile.baselineMix.workPct}% -> ${stats.workPct}% · Coord ${selectedProfile.baselineMix.coordPct}% -> ${stats.coordPct}% · Meta Work ${selectedProfile.baselineMix.metaPct}% -> ${stats.metaPct}% (${metaMultiplier}x)`,
      ``,
      `Play the simulation: https://satya-ai-guru.github.io/ai-transformation/simulator/?org=${selectedProfile.id}`,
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
                ? 'Select Org · Baseline Preview'
                : phase === 'summary'
                  ? 'Final Boardroom Review'
                  : `${currentLevel.code} · ${currentLevel.quarter}`}
            </span>
            <span className="sim-hud-title">
              {selectedProfile.name} ({selectedProfile.employees.toLocaleString()} Staff)
            </span>
          </div>
          <div className="sim-hud-switcher">
            <span className="sim-hud-sub">Switch Company:</span>
            {ORG_PROFILES.map((prof) => (
              <button
                key={prof.id}
                type="button"
                className={`sim-org-pill ${selectedProfile.id === prof.id ? 'is-active' : ''}`}
                onClick={() => (phase === 'intro' ? handleSelectProfile(prof) : startGame(prof))}
                title={`Switch to ${prof.name} (${prof.employees} staff)`}
              >
                {prof.employees} Staff
              </button>
            ))}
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
              {paybackMonths ? `~${paybackMonths} mo payback` : `TCO $${fullTcoM}M`}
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
              {stats.cycleTimePct < 0 ? 'Faster time-to-market' : stats.cycleTimePct > 0 ? 'Rework drag' : 'Current baseline'}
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
            <span>
              LIVE ORGANIZATIONAL WORK MIX{' '}
              <strong style={{ color: '#7dd3fc' }}>
                ({phase === 'intro' ? `${selectedProfile.name} Baseline` : phase === 'summary' ? 'Final State' : `${currentLevel.code} Live`})
              </strong>
            </span>
            <span>
              Work (Value): <strong>{stats.workPct}%</strong> · Work on Work (Coord):{' '}
              <strong>{stats.coordPct}%</strong> · Meta Work (Redesign):{' '}
              <strong style={{ color: '#6ee7b7' }}>{stats.metaPct}% ({metaMultiplier}×)</strong>
            </span>
          </div>
          <div
            className="sim-workmix-bar"
            role="img"
            aria-label={`Live Organizational Work Mix: Work ${stats.workPct}%, Coordination ${stats.coordPct}%, Meta Work ${stats.metaPct}%`}
          >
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

      {/* 5-State Progress Rail */}
      <div className="sim-rail">
        {SIM_LEVELS.map((lv, idx) => {
          const isDone = phase === 'summary' || (phase === 'playing' && idx < levelIdx);
          const isActive = phase === 'playing' && idx === levelIdx;
          const stepRecord = history.find((h) => h.level === lv.level);
          return (
            <div
              key={lv.level}
              className={`sim-rail-step ${isActive ? 'is-active' : ''} ${isDone ? 'is-done' : ''}`}
            >
              <span className="sim-rail-num">
                {isDone ? '✓ ' : ''}
                {lv.code}
              </span>
              <span className="sim-rail-name">{lv.shortName}</span>
              {stepRecord && (
                <span className="sim-rail-mix">
                  {stepRecord.afterMix.workPct}/{stepRecord.afterMix.coordPct}/{stepRecord.afterMix.metaPct}
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Main Game Stage Body */}
      <div className="sim-body">
        {phase === 'intro' && (
          <div>
            <div className="sim-intro-head">
              <span className="kicker">Interactive C-Suite Strategy Game · 5 States · 4 Minutes</span>
              <h2 style={{ marginBottom: '10px' }}>
                Step Into the CEO / CTO Seat: Transform Your Company Across Five AI-Native States
              </h2>
              <p style={{ fontSize: '0.96rem' }}>
                Select an organization below—notice how each company size starts with a different{' '}
                <strong>Live Organizational Work Mix</strong> above (larger enterprises lose up to{' '}
                <strong>63%</strong> of capacity to coordination overhead). Guide your company
                across all five states, see <strong>what humans do vs. what AI agents do</strong>,
                and watch your live CFO ROI, cycle time, quality, and Work Mix evolve after every
                boardroom decision.
              </p>
            </div>

            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--brand-navy)' }}>
              Step 1 · Choose Your Organization Scale (Live Work Mix &amp; CFO Math Update Immediately)
            </div>

            <div className="sim-profile-grid">
              {ORG_PROFILES.map((prof) => {
                const isSel = selectedProfile.id === prof.id;
                return (
                  <button
                    key={prof.id}
                    type="button"
                    className={`sim-profile-card ${isSel ? 'is-selected' : ''}`}
                    onClick={() => handleSelectProfile(prof)}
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
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', fontWeight: 700, color: 'var(--brand-navy)' }}>
                      Starting Mix: {prof.baselineMix.workPct}% Work · {prof.baselineMix.coordPct}% Coord · {prof.baselineMix.metaPct}% Meta
                    </div>
                    <p style={{ fontSize: '0.83rem', color: 'var(--ink-secondary)', margin: 0 }}>
                      {prof.startingChallenge}
                    </p>
                  </button>
                );
              })}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px', paddingTop: '8px' }}>
              <div style={{ fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
                <strong>Starting Baseline ({selectedProfile.name}):</strong>{' '}
                {selectedProfile.baselineMix.workPct}% Value Work ·{' '}
                {selectedProfile.baselineMix.coordPct}% Work on Work ·{' '}
                {selectedProfile.baselineMix.metaPct}% Meta Work · $0 verified ROI.
              </div>
              <button
                type="button"
                className="btn btn--primary"
                style={{ padding: '14px 26px', fontSize: '0.98rem' }}
                onClick={() => startGame(selectedProfile)}
              >
                Launch State 01 as {selectedProfile.name} CEO &rarr;
              </button>
            </div>
          </div>
        )}

        {phase === 'playing' && (
          <div>
            {/* State Explainer Card: Explains this state clearly before decision */}
            <div className="sim-state-explainer">
              <div className="sim-state-explainer-top">
                <span className="tag tag--work">Understanding {currentLevel.code}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 700, color: 'var(--brand-azure-ink)' }}>
                  Current Live Mix: {stats.workPct}% Work · {stats.coordPct}% Coord · {stats.metaPct}% Meta
                </span>
              </div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.38rem', fontWeight: 600, marginBottom: '8px' }}>
                {currentLevel.stageName}
              </h3>
              <p style={{ fontSize: '0.91rem', color: 'var(--ink-primary)', marginBottom: '12px' }}>
                {currentLevel.stateSummary}
              </p>
              <div className="sim-explainer-grid">
                <div className="sim-explainer-cell">
                  <div className="sim-explainer-label">Why Orgs Stall Here</div>
                  <p>{currentLevel.whyTeamsStall}</p>
                </div>
                <div className="sim-explainer-cell">
                  <div className="sim-explainer-label">How Work Mix Shifts</div>
                  <p>{currentLevel.workMixShiftFocus}</p>
                </div>
                <div className="sim-explainer-cell sim-explainer-cell--unlock">
                  <div className="sim-explainer-label" style={{ color: 'var(--meta-color)' }}>What Unlocks Next State</div>
                  <p>{currentLevel.unlockGoal}</p>
                </div>
              </div>
            </div>

            {/* Human vs Agent Swarm Split Theater */}
            <div className="sim-theater">
              <div className="sim-theater-top">
                <div>
                  <span className="kicker" style={{ marginBottom: '2px' }}>
                    Human–Agent Operating Blueprint · {currentLevel.code}
                  </span>
                  <h4 style={{ fontSize: '1.05rem', color: 'var(--ink-primary)', margin: 0 }}>
                    How Work Splits Between Humans &amp; AI Agents in {currentLevel.code}
                  </h4>
                </div>
                <span className="tag tag--meta">Swarm Evolution</span>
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
                  Make Your Executive Call (Updates Live CFO ROI, Quality &amp; Organizational Work Mix)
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

                {/* Inline Live Work-Mix Shift Visualizer (Before -> After for this State) */}
                {lastMixShift && (
                  <div className="sim-debrief-mix">
                    <div className="sim-debrief-mix-head">
                      <span>WORK MIX UPDATED ({currentLevel.code} IMPACT)</span>
                      <span>
                        Work: <strong>{lastMixShift.before.workPct}% &rarr; {lastMixShift.after.workPct}%</strong> ({fmtSigned(lastMixShift.after.workPct - lastMixShift.before.workPct)}) ·{' '}
                        Coord: <strong>{lastMixShift.before.coordPct}% &rarr; {lastMixShift.after.coordPct}%</strong> ({fmtSigned(lastMixShift.after.coordPct - lastMixShift.before.coordPct)}) ·{' '}
                        Meta: <strong>{lastMixShift.before.metaPct}% &rarr; {lastMixShift.after.metaPct}%</strong> ({fmtSigned(lastMixShift.after.metaPct - lastMixShift.before.metaPct)})
                      </span>
                    </div>
                    <div className="sim-debrief-bars">
                      <div className="sim-debrief-bar-row">
                        <span className="sim-debrief-bar-lbl">Before {currentLevel.code}</span>
                        <div className="sim-workmix-bar" style={{ height: '18px' }}>
                          <div style={{ width: `${lastMixShift.before.workPct}%`, background: '#00a0e0', opacity: 0.7 }}>
                            {lastMixShift.before.workPct}%
                          </div>
                          <div style={{ width: `${lastMixShift.before.coordPct}%`, background: '#d97706', opacity: 0.7 }}>
                            {lastMixShift.before.coordPct}%
                          </div>
                          <div style={{ width: `${lastMixShift.before.metaPct}%`, background: '#059669', opacity: 0.7 }}>
                            {lastMixShift.before.metaPct}%
                          </div>
                        </div>
                      </div>
                      <div className="sim-debrief-bar-row">
                        <span className="sim-debrief-bar-lbl" style={{ color: 'var(--brand-navy)' }}>After Choice {activeDecision.id}</span>
                        <div className="sim-workmix-bar" style={{ height: '22px' }}>
                          <div style={{ width: `${lastMixShift.after.workPct}%`, background: '#00a0e0' }}>
                            Work {lastMixShift.after.workPct}%
                          </div>
                          <div style={{ width: `${lastMixShift.after.coordPct}%`, background: '#d97706' }}>
                            Coord {lastMixShift.after.coordPct}%
                          </div>
                          <div style={{ width: `${lastMixShift.after.metaPct}%`, background: '#059669' }}>
                            Meta {lastMixShift.after.metaPct}%
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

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
                    3-Yr ROI: {fmtSigned(activeDecision.delta.roiBoostPct)}
                  </span>
                  <span
                    className={`sim-delta-pill ${
                      activeDecision.delta.cycleTimeDelta <= 0 ? 'sim-delta-pill--pos' : 'sim-delta-pill--neg'
                    }`}
                  >
                    Cycle Time: {fmtSigned(activeDecision.delta.cycleTimeDelta)}
                  </span>
                  <span
                    className={`sim-delta-pill ${
                      activeDecision.delta.qualityDelta >= 0 ? 'sim-delta-pill--pos' : 'sim-delta-pill--neg'
                    }`}
                  >
                    Quality: {fmtSigned(activeDecision.delta.qualityDelta, '')}
                  </span>
                  <span
                    className={`sim-delta-pill ${
                      activeDecision.delta.trustDelta >= 0 ? 'sim-delta-pill--pos' : 'sim-delta-pill--neg'
                    }`}
                  >
                    Trust: {fmtSigned(activeDecision.delta.trustDelta, '')}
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
                      ? `Advance to State 0${levelIdx + 2} →`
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
                  Coord cut {selectedProfile.baselineMix.coordPct}% &rarr; {stats.coordPct}%; Meta up {baselineMeta}% &rarr; {stats.metaPct}%
                </div>
              </div>
            </div>

            {/* Decision Log + Next Actions */}
            <div className="grid-2" style={{ gap: '22px', marginBottom: '26px' }}>
              <div className="card" style={{ padding: '20px' }}>
                <div className="card-meta">5-State Decision &amp; Work-Mix Audit Trail</div>
                <h3 style={{ marginBottom: '12px' }}>How Your Organization Transformed</h3>
                <div style={{ border: '1px solid var(--border-hairline)', borderRadius: '6px' }}>
                  {history.map((item) => (
                    <div key={item.level} className="sim-history-row">
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 700, color: 'var(--brand-navy)' }}>
                        {item.code}
                      </span>
                      <div>
                        <div style={{ fontWeight: 700, color: 'var(--ink-primary)' }}>{item.chosen.title}</div>
                        <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                          Mix: {item.beforeMix.workPct}/{item.beforeMix.coordPct}/{item.beforeMix.metaPct} &rarr;{' '}
                          <strong>{item.afterMix.workPct}/{item.afterMix.coordPct}/{item.afterMix.metaPct}</strong>
                        </div>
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
                  onClick={() => {
                    setPhase('intro');
                    setStats(makeInitialStats(selectedProfile));
                  }}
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
