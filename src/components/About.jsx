export default function About() {
  return (
    <section id="about" style={{ maxWidth: 1100, margin: '0 auto', padding: '60px 32px' }}>
      <hr className="divider" style={{ marginBottom: 48 }} />
      <div style={{ display: 'grid', gridTemplateColumns: '160px 1fr', gap: 40 }}>
        <div>
          <p className="section-label">About Me</p>
        </div>
        <div>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.9, fontSize: 14, maxWidth: 560, marginBottom: 24 }}>
            I am a student passionate about web development, bridging the gap between design
            and engineering. I specialize in crafting intuitive digital
            products and am constantly learning new technologies to build better applications.
          </p>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.9, fontSize: 14, maxWidth: 560, marginBottom: 32 }}>
            I enjoy translating complex requirements into
            clean, maintainable code. I have experience with modern web frameworks like Next.js, Nest.js, and Vue.js. 
            I bring a strong focus on clean code principles and am excited to take on new challenges and grow as a developer.
          </p>

          <p className="signature">Hamzah Ahmad</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1, marginTop: 48, background: 'var(--border)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
        {[
          { num: '10+', label: 'Projects\nCompleted' },
          { num: '1', label: 'Years of\nExperience' },
          { num: '3+', label: 'Tech Stacks\nMastered' },
        ].map((s) => (
          <div key={s.num} style={{ background: 'var(--bg)', padding: '28px 24px' }}>
            <p className="stat-number">{s.num}</p>
            <p style={{ color: 'var(--text-muted)', fontSize: 12, lineHeight: 1.5, marginTop: 6, whiteSpace: 'pre-line' }}>
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
