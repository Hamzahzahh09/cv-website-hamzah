'use client'

import projects from '@/data/projects'
import ProjectCard from './ProjectCard'

export default function Projects() {
  return (
    <section id="projects" style={{ maxWidth: 1100, margin: '0 auto', padding: '60px 32px' }}>
      <hr className="divider" style={{ marginBottom: 48 }} />
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32 }}>
        <p className="section-label" style={{ marginBottom: 0 }}>Projects</p>
        <a href="#" style={{
          fontFamily: 'DM Mono, monospace',
          fontSize: 11,
          color: 'var(--text-muted)',
          textDecoration: 'none',
          letterSpacing: '0.06em',
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          transition: 'color 0.2s ease',
        }}
        onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
        onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
        >
          View All Projects
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M2 8L8 2M8 2H3M8 2v5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
          </svg>
        </a>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  )
}
