'use client'

import { useState } from 'react'
import testimonials from '@/data/testimonials'

export default function Testimonials() {
  const [active, setActive] = useState(0)

  return (
    <section style={{ maxWidth: 1100, margin: '0 auto', padding: '60px 32px' }}>
      <hr className="divider" style={{ marginBottom: 48 }} />
      <p className="section-label">Testimonials</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
        {testimonials.map((t, i) => (
          <div key={i} className="testimonial-card">
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 20, fontStyle: 'italic' }}>
              &ldquo;{t.quote}&rdquo;
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{
                width: 32,
                height: 32,
                borderRadius: '50%',
                background: 'var(--border-light)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 13,
                color: 'var(--text-muted)',
                fontWeight: 500,
              }}>
                {t.name[0]}
              </div>
              <div>
                <p style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)' }}>{t.name}</p>
                <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 1 }}>{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 6, justifyContent: 'center', marginTop: 24 }}>
        {[0, 1].map((i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            style={{
              width: i === active ? 20 : 6,
              height: 6,
              borderRadius: 3,
              background: i === active ? 'var(--text-secondary)' : 'var(--border)',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              padding: 0,
            }}
          />
        ))}
      </div>
    </section>
  )
}
