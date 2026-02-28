import { useInView } from '../hooks/useInView'

const stats = [
  { value: '3', label: 'Live Projects' },
  { value: '500+', label: 'LeetCode Solved' },
  { value: '8.67', label: 'CGPA / 10' },
  { value: '2', label: 'Hackathons' },
]

export default function About() {
  const [ref, inView] = useInView()

  return (
    <section id="about" className="section-wrapper">
      <div className="divider" />
      <div className="section" ref={ref}>
        <div className={`reveal ${inView ? 'visible' : ''}`}>
          <p className="section-label">// who I am</p>
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">A quick intro</p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '340px 1fr',
            gap: '4rem',
            alignItems: 'start',
          }}
          className="about-grid"
        >
          {/* Photo */}
          <div
            className={`reveal ${inView ? 'visible' : ''}`}
            style={{ transitionDelay: '0.1s', textAlign: 'center' }}
          >
            <div
              style={{
                display: 'inline-block',
                padding: '4px',
                background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
                borderRadius: '50%',
                animation: 'pulseGlow 4s ease-in-out infinite',
              }}
            >
              <img
                src="/photo.jpeg"
                alt="Sneha Chaudhary"
                style={{
                  width: '260px',
                  height: '260px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  display: 'block',
                  background: '#0d0d1a',
                }}
              />
            </div>

            {/* Quick info chips */}
            <div
              style={{
                marginTop: '1.5rem',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.5rem',
                justifyContent: 'center',
              }}
            >
              {['Chitkara University', 'CSE • 2026', 'India 🇮🇳'].map((t) => (
                <span
                  key={t}
                  className="tag"
                  style={{
                    background: 'rgba(139,92,246,0.08)',
                    border: '1px solid rgba(139,92,246,0.2)',
                    color: '#94a3b8',
                    fontSize: '0.75rem',
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Bio */}
          <div className={`reveal ${inView ? 'visible' : ''}`} style={{ transitionDelay: '0.2s' }}>
            <p
              style={{
                color: '#94a3b8',
                fontSize: '1rem',
                lineHeight: 1.85,
                marginBottom: '1.25rem',
              }}
            >
              I'm a final-year Computer Science student at Chitkara University with a passion
              for building <strong style={{ color: '#e2e8f0' }}>production-ready</strong>{' '}
              applications that sit at the intersection of AI and security. I've shipped
              3 live full-stack products — from an AI website builder that deploys sites
              to Vercel in seconds, to a privacy-first job portal with role-based access
              control.
            </p>
            <p
              style={{
                color: '#94a3b8',
                fontSize: '1rem',
                lineHeight: 1.85,
                marginBottom: '2rem',
              }}
            >
              Cisco-certified in Cybersecurity Essentials and Network Infrastructure,
              I approach every project with a{' '}
              <strong style={{ color: '#e2e8f0' }}>security-first mindset</strong> — thinking
              about OWASP Top 10, JWT auth, RBAC, and data privacy from day one. I love
              solving hard problems and learning new technologies fast.
            </p>

            {/* Stats grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: '1rem',
              }}
              className="stats-grid"
            >
              {stats.map((s, i) => (
                <div
                  key={i}
                  style={{
                    textAlign: 'center',
                    padding: '1.25rem 0.75rem',
                    background: 'rgba(139,92,246,0.04)',
                    border: '1px solid rgba(139,92,246,0.15)',
                    borderRadius: '12px',
                  }}
                >
                  <div
                    style={{
                      fontSize: '1.8rem',
                      fontWeight: 800,
                      background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                      lineHeight: 1.2,
                      marginBottom: '0.3rem',
                    }}
                  >
                    {s.value}
                  </div>
                  <div style={{ color: '#64748b', fontSize: '0.75rem', fontWeight: 500 }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </section>
  )
}
