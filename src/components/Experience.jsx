import { useInView } from '../hooks/useInView'

const experiences = [
  {
    org: 'JP Morgan Chase & Co',
    event: 'Code for Good Hackathon',
    location: 'Mumbai',
    period: '2024',
    color: '#3b82f6',
    icon: '🏦',
    badge: 'Top 200 / 50,000+',
    badgeColor: '#f59e0b',
    description:
      'Selected among the top 200 students from 50,000+ applicants for JP Morgan\'s prestigious social-impact hackathon.',
    points: [
      'Built Gramurja — a web application for rural energy management using React.js, Express.js & MongoDB',
      'Implemented secure authentication mechanisms and role-based access controls',
      'Designed data management features with access controls to protect NGO operational data',
      'Collaborated in a multi-disciplinary team following secure development lifecycle practices',
    ],
    cert: 'https://drive.google.com/file/d/1ly0Q3MIZWpSci1rH8aMhhof43C6PtRci/view',
  },
  {
    org: 'Marwadi University',
    event: 'Hack the Mountains 5.0',
    location: 'Rajkot',
    period: '2024',
    color: '#10b981',
    icon: '⛰️',
    badge: 'National Hackathon',
    badgeColor: '#10b981',
    description:
      'Competed in this national-level hackathon, delivering a full-stack solution within 24 hours.',
    points: [
      'Built a Smart Campus Dashboard with real-time updates using Socket.IO and RESTful APIs',
      'Implemented secure data transmission and authentication for real-time WebSocket communication',
      'Designed responsive UI with live data feeds for campus resource monitoring',
      'Delivered production-quality code under tight deadline while maintaining security standards',
    ],
    cert: 'https://drive.google.com/file/d/12MfaRhP6Yiq3pjVEuOfQeUA3Hogp-hbX/view',
  },
]

export default function Experience() {
  const [ref, inView] = useInView()

  return (
    <section id="experience" className="section-wrapper">
      <div className="divider" />
      <div className="section" ref={ref}>
        <div className={`reveal ${inView ? 'visible' : ''}`}>
          <p className="section-label">// what I've done</p>
          <h2 className="section-title">Experience</h2>
          <p className="section-subtitle">Hackathons & collaborative engineering</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }} className="exp-grid">
          {experiences.map((e, i) => (
            <ExperienceCard key={i} exp={e} delay={i * 0.15} inView={inView} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .exp-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}

function ExperienceCard({ exp: e, delay, inView }) {
  return (
    <div
      className={`card reveal ${inView ? 'visible' : ''}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1rem', gap: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span
            style={{
              fontSize: '1.8rem',
              width: '52px', height: '52px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: `${e.color}15`,
              border: `1px solid ${e.color}30`,
              borderRadius: '12px',
              flexShrink: 0,
            }}
          >
            {e.icon}
          </span>
          <div>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#f1f5f9', lineHeight: 1.3 }}>
              {e.event}
            </h3>
            <p style={{ fontSize: '0.82rem', color: e.color, fontWeight: 600, marginTop: '0.1rem' }}>
              {e.org}
            </p>
          </div>
        </div>
        <div style={{ textAlign: 'right', flexShrink: 0 }}>
          <span
            style={{
              display: 'inline-block',
              padding: '0.25rem 0.65rem',
              background: `${e.badgeColor}15`,
              border: `1px solid ${e.badgeColor}35`,
              borderRadius: '100px',
              fontSize: '0.68rem',
              color: e.badgeColor,
              fontWeight: 700,
              letterSpacing: '0.04em',
              marginBottom: '0.25rem',
            }}
          >
            {e.badge}
          </span>
          <p style={{ fontSize: '0.75rem', color: '#64748b', textAlign: 'right' }}>
            {e.location} • {e.period}
          </p>
        </div>
      </div>

      <p style={{ color: '#94a3b8', fontSize: '0.875rem', lineHeight: 1.7, marginBottom: '1rem' }}>
        {e.description}
      </p>

      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: '1.25rem' }}>
        {e.points.map((pt, i) => (
          <li key={i} style={{ display: 'flex', gap: '0.5rem', fontSize: '0.83rem', color: '#94a3b8', lineHeight: 1.6 }}>
            <span style={{ color: e.color, flexShrink: 0, marginTop: '0.12rem' }}>▸</span>
            {pt}
          </li>
        ))}
      </ul>

      <a
        href={e.cert}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-outline"
        style={{ fontSize: '0.8rem', width: '100%', justifyContent: 'center' }}
      >
        View Certificate ↗
      </a>
    </div>
  )
}
