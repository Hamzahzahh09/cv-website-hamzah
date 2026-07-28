'use client'

export default function Footer() {
  return (
    <footer style={{ maxWidth: 1100, margin: '0 auto', padding: '60px 32px 40px' }}>
      <hr className="divider" style={{ marginBottom: 48 }} />

      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 60 }}>
        <div>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 12 }}>
            Focused on building the future of<br />immersive web
          </p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <a
            href="mailto:hammzzahh09@gmail.com"
            style={{
              fontSize: 16,
              color: 'var(--text-primary)',
              textDecoration: 'none',
              fontFamily: 'DM Mono, monospace',
              display: 'block',
              marginBottom: 16,
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = 'var(--accent)'}
            onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
          >
            hamzzahh09@gmail.com
          </a>
          <div style={{ display: 'flex', gap: 20, justifyContent: 'flex-end' }}>
            {[
              { name: 'LinkedIn', url: 'https://www.linkedin.com/in/hamzah-ahmad-4a0271414/' },
              { name: 'Github', url: 'https://github.com/Hamzahzahh09' },
              { name: 'Instagram', url: 'https://www.instagram.com/thisiszaah/' }
            ].map((s) => (
              <a key={s.name} href={s.url} target="_blank" rel="noreferrer" style={{
                fontSize: 12,
                fontFamily: 'DM Mono, monospace',
                color: 'var(--text-muted)',
                textDecoration: 'none',
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
              >
                {s.name}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div style={{ overflow: 'hidden' }}>
        <p className="footer-big-text">Hamzah Ahmad</p>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 24, paddingTop: 20, borderTop: '1px solid var(--border)' }}>
        <p style={{ fontSize: 11, fontFamily: 'DM Mono, monospace', color: 'var(--text-muted)' }}>
          © 2026 Hamzah Ahmad. All rights reserved.
        </p>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          style={{
            width: 32,
            height: 32,
            borderRadius: '50%',
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'border-color 0.2s',
          }}
          onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--border-light)'}
          onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--border)'}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M6 10V2M2 6l4-4 4 4" stroke="var(--text-muted)" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </footer>
  )
}
