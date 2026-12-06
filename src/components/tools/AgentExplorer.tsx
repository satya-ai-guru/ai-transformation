import React, { useState } from 'react';
import { AGENT_ARCHETYPES, type AgentArchetype, type AgentCategory } from '../../data/agents';

const FILTERS: { key: 'all' | AgentCategory; label: string }[] = [
  { key: 'all', label: 'All 10 Teammates' },
  { key: 'coordination', label: 'Coordination (Work on Work)' },
  { key: 'delivery', label: 'Delivery & Engineering' },
  { key: 'meta', label: 'Meta Work (System Redesign)' },
];

function badgeClass(category: AgentCategory): string {
  if (category === 'coordination') return 'tag tag--coord';
  if (category === 'meta') return 'tag tag--meta';
  return 'tag tag--work';
}

export default function AgentExplorer() {
  const [filter, setFilter] = useState<'all' | AgentCategory>('all');
  const [selectedId, setSelectedId] = useState<string>(AGENT_ARCHETYPES[0].id);

  const visible =
    filter === 'all'
      ? AGENT_ARCHETYPES
      : AGENT_ARCHETYPES.filter((a) => a.category === filter);

  const selected: AgentArchetype =
    visible.find((a) => a.id === selectedId) ?? visible[0];

  return (
    <div className="tool-panel" id="agent-blueprint-explorer">
      <div style={{ marginBottom: 20 }}>
        <div className="exhibit-label">Interactive Blueprint Catalog</div>
        <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', marginBottom: 6 }}>
          Context-Connected AI Agent Teammates
        </h3>
        <p style={{ fontSize: '0.94rem', color: 'var(--ink-muted)', marginBottom: 0 }}>
          Filter by category and select any agent to inspect what organizational systems it connects
          to, what living context it continuously updates, and where human accountability begins.
        </p>
      </div>

      <div className="tool-tabs" role="tablist" aria-label="Filter AI Agent Teammates">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            role="tab"
            aria-selected={filter === f.key}
            className={`tool-tab ${filter === f.key ? 'is-active' : ''}`}
            onClick={() => {
              setFilter(f.key);
              const nextList =
                f.key === 'all'
                  ? AGENT_ARCHETYPES
                  : AGENT_ARCHETYPES.filter((a) => a.category === f.key);
              if (nextList.length > 0 && !nextList.some((a) => a.id === selectedId)) {
                setSelectedId(nextList[0].id);
              }
            }}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(240px, 0.95fr) minmax(0, 1.45fr)',
          gap: 24,
          alignItems: 'start',
        }}
        className="agent-explorer-grid"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {visible.map((agent) => {
            const active = agent.id === selected.id;
            return (
              <button
                key={agent.id}
                type="button"
                onClick={() => setSelectedId(agent.id)}
                style={{
                  textAlign: 'left',
                  padding: '14px 16px',
                  borderRadius: 'var(--radius-sm)',
                  border: active
                    ? '1.5px solid var(--brand-navy)'
                    : '1px solid var(--border-hairline)',
                  background: active ? 'var(--bg-tint-navy)' : 'var(--bg-canvas)',
                  cursor: 'pointer',
                  transition: 'all 0.14s ease',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 5 }}>
                  <span style={{ fontWeight: 700, fontSize: '0.94rem', color: 'var(--ink-primary)' }}>
                    {agent.name}
                  </span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
                  <span className={badgeClass(agent.category)}>{agent.workKind}</span>
                </div>
              </button>
            );
          })}
        </div>

        <div
          style={{
            background: 'var(--bg-canvas)',
            border: '1px solid var(--border-strong)',
            borderRadius: 'var(--radius-md)',
            padding: 26,
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
            <span className={badgeClass(selected.category)}>{selected.categoryLabel}</span>
            <span className="tag tag--azure">{selected.autonomy}</span>
          </div>

          <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.55rem', fontWeight: 500, marginBottom: 10 }}>
            {selected.name}
          </h4>
          <p style={{ fontSize: '0.96rem', color: 'var(--ink-secondary)', marginBottom: 22 }}>
            {selected.tagline}
          </p>

          <div style={{ display: 'grid', gap: 16 }}>
            <div style={{ background: '#ffffff', padding: 16, borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-hairline)' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--brand-navy)', marginBottom: 8 }}>
                Connected Systems of Record
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {selected.connectedSystems.map((sys) => (
                  <span key={sys} className="tag tag--work">
                    {sys}
                  </span>
                ))}
              </div>
            </div>

            <div style={{ background: 'var(--bg-tint-emerald)', padding: 16, borderRadius: 'var(--radius-sm)', borderLeft: '3px solid var(--meta-color)' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--meta-color)', marginBottom: 8 }}>
                Living Organizational Context Continuously Updated
              </div>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.9rem', color: 'var(--ink-primary)' }}>
                {selected.contextUpdated.map((item) => (
                  <li key={item} style={{ marginBottom: 4 }}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
              <div style={{ background: '#ffffff', padding: 14, borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-hairline)' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--brand-navy)', marginBottom: 6 }}>
                  Human Accountability Boundary
                </div>
                <p style={{ fontSize: '0.86rem', margin: 0 }}>{selected.humanBoundary}</p>
              </div>

              <div style={{ background: 'var(--bg-tint-amber)', padding: 14, borderRadius: 'var(--radius-sm)', border: '1px solid rgba(180,83,9,0.2)' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--coord-color)', marginBottom: 6 }}>
                  Primary Failure Mode to Guard
                </div>
                <p style={{ fontSize: '0.86rem', margin: 0, color: 'var(--ink-primary)' }}>{selected.failureMode}</p>
              </div>
            </div>

            <div style={{ background: 'var(--brand-navy-deep)', color: '#ffffff', padding: '12px 16px', borderRadius: 'var(--radius-sm)' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.07em', color: '#7dd3fc', display: 'block', marginBottom: 3 }}>
                Target Outcome KPI
              </span>
              <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{selected.targetKpi}</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 820px) {
          .agent-explorer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
