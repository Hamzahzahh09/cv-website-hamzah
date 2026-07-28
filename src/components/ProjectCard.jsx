'use client'
import { motion } from 'framer-motion'

export default function ProjectCard({ project }) {
  return (
    <motion.div 
      className="project-card"
      whileHover={{ scale: 1.02, y: -5 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      onClick={() => { if(project.link) window.open(project.link, '_blank') }}
    >
      <div style={{
        width: '100%',
        aspectRatio: '16/9',
        background: project.color,
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <div style={{
          position: 'absolute',
          top: 10,
          left: 12,
          right: 12,
          bottom: 10,
          background: 'rgba(0,0,0,0.3)',
          borderRadius: 6,
          border: '1px solid rgba(255,255,255,0.07)',
          overflow: 'hidden',
        }}>
          <div style={{
            background: 'rgba(0,0,0,0.4)',
            height: 20,
            display: 'flex',
            alignItems: 'center',
            paddingLeft: 8,
            gap: 4,
          }}>
            {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
              <div key={c} style={{ width: 6, height: 6, borderRadius: '50%', background: c, opacity: 0.7 }} />
            ))}
          </div>
          <div style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ width: '60%', height: 6, background: project.accent, borderRadius: 3, opacity: 0.5 }} />
            <div style={{ width: '90%', height: 3, background: 'rgba(255,255,255,0.1)', borderRadius: 2 }} />
            <div style={{ width: '75%', height: 3, background: 'rgba(255,255,255,0.08)', borderRadius: 2 }} />
            <div style={{ display: 'flex', gap: 6, marginTop: 4 }}>
              <div style={{ flex: 1, height: 24, background: 'rgba(255,255,255,0.05)', borderRadius: 4 }} />
              <div style={{ flex: 1, height: 24, background: 'rgba(255,255,255,0.05)', borderRadius: 4 }} />
            </div>
            <div style={{ width: '100%', height: 40, background: `${project.accent}15`, borderRadius: 4, border: `1px solid ${project.accent}20` }} />
          </div>
        </div>

        {project.live && (
          <div style={{ position: 'absolute', top: 14, left: 16 }} className="live-badge">
            Live
          </div>
        )}
      </div>

      <div style={{ padding: '14px 16px 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
          <p style={{ fontFamily: 'DM Mono, monospace', fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.06em' }}>
            {project.period}
          </p>
          <span className="dot-sep" />
          <span style={{
            fontFamily: 'DM Mono, monospace',
            fontSize: 10,
            color: 'var(--text-muted)',
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid var(--border)',
            borderRadius: 4,
            padding: '1px 6px',
          }}>
            {project.type}
          </span>
        </div>
        <p style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-primary)', marginBottom: 6, lineHeight: 1.4 }}>
          {project.title}
        </p>
        <p style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.6 }}>
          {project.desc}
        </p>
      </div>
    </motion.div>
  )
}
