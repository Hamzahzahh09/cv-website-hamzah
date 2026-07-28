'use client'

import stack from '@/data/stack'
import RadialOrbitalStack from '@/components/ui/radial-orbital-stack'

export default function Stack() {
  return (
    <section id="stack" style={{ maxWidth: 1100, margin: '0 auto', padding: '20px 32px 60px' }}>
      <p className="section-label">Stack & Technologies</p>
      <RadialOrbitalStack stackData={stack} />
    </section>
  )
}
