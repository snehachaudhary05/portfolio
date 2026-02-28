import { useInView } from '../hooks/useInView'

const achievements = [
  {
    value: '500+',
    label: 'LeetCode Problems',
    icon: '🧩',
    color: '#f59e0b',
    desc: 'Consistent practice across arrays, graphs, DP, and system design in Java.',
    link: 'https://leetcode.com/u/sneha_chaudhary05/',
    linkLabel: 'View Profile',
  },
  {
    value: 'Top 200',
    label: 'JP Morgan Code for Good',
    icon: '🏆',
    color: '#8b5cf6',
    desc: 'Selected from 50,000+ applicants for JP Morgan\'s prestigious social-impact hackathon.',
    link: 'https://drive.google.com/file/d/1ly0Q3MIZWpSci1rH8aMhhof43C6PtRci/view',
    linkLabel: 'View Certificate',
  },
  {
    value: '8.67',
    label: 'CGPA / 10',
    icon: '🎓',
    color: '#06b6d4',
    desc: 'Bachelor of CSE at Chitkara University, graduating in 2026.',
    link: null,
    linkLabel: null,
  },
  {
    value: '3',
    label: 'Live Projects',
    icon: '🚀',
    color: '#10b981',
    desc: 'Production-ready full-stack applications deployed and accessible worldwide.',
    link: '#projects',
    linkLabel: 'View Projects',
  },
]

export default function Achievements() {
  const [ref, inView] = useInView()

  return (
    <section id="achievements" className="section-wrapper">
      <div className="divider" />
      <div className="section" ref={ref}>
        <div className={`reveal ${inView ? 'visible' : ''}`}>
          <p className="section-label">// milestones</p>
          <h2 className="section-title">Achievements</h2>
          <p className="section-subtitle">Numbers that tell the story</p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '1.25rem',
          }}
          className="ach-grid"
        >
          {achievements.map((a, i) => (
            <AchievementCard key={i} ach={a} delay={i * 0.1} inView={inView} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .ach-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 480px) {
          .ach-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}

function AchievementCard({ ach: a, delay, inView }) {
  return (
    <div
      className={`card reveal ${inView ? 'visible' : ''}`}
      style={{ transitionDelay: `${delay}s`, textAlign: 'center', padding: '1.75rem 1.25rem' }}
    >
      <div
        style={{
          fontSize: '2rem',
          marginBottom: '0.75rem',
          width: '56px', height: '56px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: `${a.color}15`,
          border: `1px solid ${a.color}25`,
          borderRadius: '14px',
          margin: '0 auto 0.75rem',
        }}
      >
        {a.icon}
      </div>

      <div
        style={{
          fontSize: '2.2rem',
          fontWeight: 900,
          background: `linear-gradient(135deg, ${a.color}, #f1f5f9)`,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          lineHeight: 1.1,
          marginBottom: '0.35rem',
        }}
      >
        {a.value}
      </div>

      <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#e2e8f0', marginBottom: '0.6rem' }}>
        {a.label}
      </div>

      <p style={{ fontSize: '0.78rem', color: '#64748b', lineHeight: 1.6, marginBottom: '1rem' }}>
        {a.desc}
      </p>

      {a.link && (
        <a
          href={a.link}
          target={a.link.startsWith('http') ? '_blank' : '_self'}
          rel="noopener noreferrer"
          style={{
            fontSize: '0.75rem',
            color: a.color,
            textDecoration: 'none',
            fontWeight: 600,
            fontFamily: 'JetBrains Mono, monospace',
            transition: 'opacity 0.2s',
          }}
          onMouseEnter={(e) => (e.target.style.opacity = '0.7')}
          onMouseLeave={(e) => (e.target.style.opacity = '1')}
        >
          {a.linkLabel} ↗
        </a>
      )}
    </div>
  )
}
