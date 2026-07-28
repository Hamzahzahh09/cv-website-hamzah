'use client'

import experiences from '@/data/experiences'

export default function Experience() {
  return (
    <section id="experience" style={{ maxWidth: 1100, margin: '0 auto', padding: '60px 32px' }}>
      <hr className="divider" style={{ marginBottom: 48 }} />
      <div style={{ display: 'grid', gridTemplateColumns: '160px 1fr', gap: 40 }}>
        <div>
          <p className="section-label">Experience</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {experiences.map((exp, i) => (
            <div key={i} style={{ display: 'flex', gap: 20, paddingBottom: 40, position: 'relative' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                <div className={`timeline-dot ${exp.current ? 'active' : ''}`} />
                {i < experiences.length - 1 && (
                  <div style={{ width: 1, flex: 1, background: 'var(--border)', marginTop: 8 }} />
                )}
              </div>

              <div style={{ flex: 1, paddingBottom: 8 }}>
                <p style={{ fontFamily: 'DM Mono, monospace', fontSize: 11, color: 'var(--text-muted)', letterSpacing: '0.06em', marginBottom: 6 }}>
                  {exp.period}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <p style={{ fontSize: 15, fontWeight: 500, color: 'var(--text-primary)' }}>
                    {exp.role}
                  </p>
                  {exp.current && (
                    <span style={{
                      fontSize: 10,
                      fontFamily: 'DM Mono, monospace',
                      background: 'var(--accent-dim)',
                      color: 'var(--accent)',
                      border: '1px solid rgba(127,255,110,0.2)',
                      borderRadius: 100,
                      padding: '2px 8px',
                    }}>
                      Current
                    </span>
                  )}
                </div>
                <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 14 }}>
                  at{' '}
                  <span style={{ color: 'var(--text-secondary)' }}>
                    {exp.company}
                  </span>
                </p>

                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {exp.bullets.map((b, j) => (
                    <li key={j} style={{ display: 'flex', gap: 10, fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                      <span style={{ color: 'var(--text-muted)', flexShrink: 0, marginTop: 2 }}>—</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div style={{ display: 'flex', gap: 8, marginTop: 16, flexWrap: 'wrap' }}>
                  {exp.tags.map((tag) => (
                    <span key={tag} style={{
                      fontSize: 11,
                      fontFamily: 'DM Mono, monospace',
                      color: 'var(--text-muted)',
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid var(--border)',
                      borderRadius: 6,
                      padding: '3px 10px',
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
