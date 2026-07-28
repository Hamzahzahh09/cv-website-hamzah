'use client'

import trustedBy from '@/data/trustedBy'
import { BackgroundPaths } from '@/components/ui/background-paths'

export default function Hero() {
  return (
    <section>
      <BackgroundPaths 
        title="Hamzah Ahmad"
        subtitle="Transforming complex problems into elegant, scalable solutions"
        buttonText="Book a call"
        buttonHref="mailto:hamzzahh09@gmail.com?subject=Booking%20Call&body=Hello%20Hamzah,%0A%0AI%20would%20like%20to%20schedule%20a%20call%20with%20you.%0A%0AThanks."
      >
        <div className="flex flex-col items-center justify-center">
          <span className="badge-open mb-6 inline-flex">
            OPEN TO WORK
          </span>
          <div className="text-xl md:text-2xl text-neutral-300 font-medium mb-2 drop-shadow-sm">
            Halo, I'm 🌱
          </div>
        </div>
      </BackgroundPaths>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 32px 80px' }} className="animate-fade-in-up delay-400">
        <p style={{ fontFamily: 'DM Mono, monospace', fontSize: 10, letterSpacing: '0.12em', color: 'var(--text-muted)', marginBottom: 16, textTransform: 'uppercase' }}>
          Trusted by
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 28, flexWrap: 'wrap' }}>
          {trustedBy.map((t) => (
            <span key={t.name} className="trusted-logo">
              <span style={{ fontSize: 14 }}>{t.icon}</span>
              <span>{t.name}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
