import React, { useState } from 'react';
import { SDD_FRAMEWORKS, type SddFramework } from '../../data/sdd';

type FilterCategory = 'All' | SddFramework['category'];

const CATEGORIES: FilterCategory[] = [
  'All',
  'Structured Toolkit',
  'Living Specs',
  'Multi-Agent Agile',
  'Agentic IDE',
  'Skills & Context',
  'API Contract SDD',
];

export default function SddFrameworkExplorer() {
  const [filter, setFilter] = useState<FilterCategory>('All');

  const visible =
    filter === 'All'
      ? SDD_FRAMEWORKS
      : SDD_FRAMEWORKS.filter((fw) => fw.category === filter);

  return (
    <div className="tool-panel" style={{ padding: '26px' }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '12px',
          marginBottom: '18px',
        }}
      >
        <div>
          <div className="exhibit-label" style={{ marginBottom: '2px' }}>
            Interactive SDD Landscape · 8 Open-Source &amp; Enterprise Frameworks
          </div>
          <div style={{ fontSize: '0.9rem', color: 'var(--ink-muted)' }}>
            Filter by architectural style and inspect official GitHub repositories, artifacts, and trade-offs.
          </div>
        </div>
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.76rem',
            fontWeight: 700,
            color: 'var(--brand-navy)',
            background: 'var(--bg-tint-navy)',
            padding: '5px 10px',
            borderRadius: '5px',
          }}
        >
          Showing {visible.length} of {SDD_FRAMEWORKS.length} frameworks
        </div>
      </div>

      <div className="tool-tabs" style={{ marginBottom: '22px', paddingBottom: '12px' }}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`tool-tab ${filter === cat ? 'is-active' : ''}`}
            style={{ padding: '7px 13px', fontSize: '0.82rem' }}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid-2" style={{ gap: '20px' }}>
        {visible.map((fw) => (
          <article
            key={fw.id}
            className="card"
            style={{
              display: 'flex',
              flexDirection: 'column',
              padding: '22px',
              borderTop:
                fw.category === 'API Contract SDD'
                  ? '3px solid var(--meta-color)'
                  : fw.category === 'Multi-Agent Agile'
                    ? '3px solid var(--coord-color)'
                    : '3px solid var(--brand-navy)',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '10px',
              }}
            >
              <span className="tag tag--azure">{fw.category}</span>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  color: 'var(--ink-muted)',
                  textTransform: 'uppercase',
                }}
              >
                {fw.ceremony} · {fw.sddLevel}
              </span>
            </div>

            <div style={{ marginBottom: '8px' }}>
              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.38rem',
                  fontWeight: 600,
                  margin: '0 0 2px',
                  color: 'var(--ink-primary)',
                }}
              >
                {fw.name}
              </h3>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.73rem',
                  color: 'var(--ink-muted)',
                }}
              >
                By {fw.org} · Works with: {fw.compatibleWith}
              </div>
            </div>

            <p style={{ fontSize: '0.89rem', lineHeight: 1.55, marginBottom: '12px' }}>
              {fw.summary}
            </p>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '6px',
                marginBottom: '14px',
              }}
            >
              {fw.coreArtifacts.map((art) => (
                <code
                  key={art}
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    background: 'var(--bg-subtle)',
                    color: 'var(--brand-navy)',
                    padding: '3px 7px',
                    borderRadius: '4px',
                    border: '1px solid var(--border-hairline)',
                  }}
                >
                  {art}
                </code>
              ))}
            </div>

            <div
              style={{
                background: 'var(--bg-canvas)',
                border: '1px solid var(--border-hairline)',
                borderRadius: '6px',
                padding: '11px 13px',
                fontSize: '0.83rem',
                lineHeight: 1.48,
                marginBottom: '16px',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
              }}
            >
              <div>
                <strong style={{ color: 'var(--meta-color)' }}>Best For: </strong>
                {fw.bestFor}
              </div>
              <div>
                <strong style={{ color: 'var(--brand-navy)' }}>Strength: </strong>
                {fw.strength}
              </div>
              <div>
                <strong style={{ color: 'var(--coord-color)' }}>Watch-out: </strong>
                {fw.watchout}
              </div>
            </div>

            <div
              style={{
                marginTop: 'auto',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '10px',
                paddingTop: '10px',
                borderTop: '1px solid var(--border-hairline)',
              }}
            >
              <a
                href={fw.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
                style={{ padding: '8px 13px', fontSize: '0.82rem' }}
              >
                GitHub: {fw.githubLabel} &#8599;
              </a>
              {fw.websiteUrl && (
                <a
                  href={fw.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--secondary"
                  style={{ padding: '8px 13px', fontSize: '0.82rem' }}
                >
                  Docs / Site &#8599;
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
