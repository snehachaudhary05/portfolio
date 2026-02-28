import { useInView } from '../hooks/useInView'

const certs = [
  {
    title: 'Cisco Cybersecurity Essentials',
    issuer: 'Cisco Networking Academy',
    date: 'July 2024',
    icon: '🛡️',
    color: '#8b5cf6',
    desc: 'Comprehensive training in security principles, threat detection, and network defense strategies.',
    tags: ['Threat Analysis', 'Network Defense', 'Incident Response'],
    link: 'https://drive.google.com/file/d/1gXT3eDYGX27Ne99zkstqFQ9AkwbsVhsd/view?usp=sharing',
  },
  {
    title: 'Cisco Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    date: 'May 2023',
    icon: '🔒',
    color: '#06b6d4',
    desc: 'Covers cybersecurity fundamentals, system safeguards, OS security, access controls, and cybersecurity administration.',
    tags: ['System Safeguards', 'OS Security', 'Access Controls'],
    link: 'https://drive.google.com/file/d/18TGFaqjUQaC_vnRPo-NEvWnDmuoxoRrO/view',
  },
  {
    title: 'AI for Scientific Research',
    issuer: 'Machine Learning Solutions (Coursera)',
    date: 'Jan 2026',
    icon: '🧬',
    color: '#10b981',
    desc: 'Applied ML to predict heart disease, compared models using random forests, and completed a capstone analysing COVID-19 genome sequences for drug discovery.',
    tags: ['scikit-learn', 'Neural Networks', 'Random Forests', 'Drug Discovery'],
    link: 'https://drive.google.com/file/d/1lxxS04iqa-LJjAByPh-d3FjArSRa1XBl/view?usp=sharing',
  },
  {
    title: 'AI Foundations for Everyone',
    issuer: 'IBM · Coursera Specialization',
    date: 'Aug 2024',
    icon: '🤖',
    color: '#f59e0b',
    desc: 'Completed 3-course IBM specialization covering Generative AI, prompt engineering, and building AI-powered chatbots without programming.',
    tags: ['Generative AI', 'Prompt Engineering', 'IBM Watson', 'Chatbots'],
    link: 'https://drive.google.com/file/d/136saujLcTfFFfHKGNYisFNJwgYUSVxGt/view',
  },
]

export default function Certifications() {
  const [ref, inView] = useInView()

  return (
    <section id="certifications" className="section-wrapper">
      <div className="divider" />
      <div className="section" ref={ref}>
        <div className={`reveal ${inView ? 'visible' : ''}`}>
          <p className="section-label">// credentials</p>
          <h2 className="section-title">Certifications</h2>
          <p className="section-subtitle">
            Industry-recognized credentials in cybersecurity and AI
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '1.25rem',
          }}
          className="cert-grid"
        >
          {certs.map((c, i) => (
            <CertCard key={i} cert={c} delay={i * 0.1} inView={inView} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 700px) {
          .cert-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}

function CertCard({ cert: c, delay, inView }) {
  return (
    <div
      className={`card reveal ${inView ? 'visible' : ''}`}
      style={{ transitionDelay: `${delay}s`, display: 'flex', flexDirection: 'column' }}
    >
      {/* Icon + date row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
        <span
          style={{
            fontSize: '1.75rem',
            width: '50px', height: '50px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: `${c.color}15`,
            border: `1px solid ${c.color}25`,
            borderRadius: '12px',
          }}
        >
          {c.icon}
        </span>
        <span
          style={{
            fontSize: '0.7rem',
            color: c.color,
            fontWeight: 600,
            fontFamily: 'JetBrains Mono, monospace',
            background: `${c.color}12`,
            padding: '0.2rem 0.55rem',
            borderRadius: '6px',
            border: `1px solid ${c.color}25`,
          }}
        >
          {c.date}
        </span>
      </div>

      <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#f1f5f9', lineHeight: 1.35, marginBottom: '0.3rem' }}>
        {c.title}
      </h3>
      <p style={{ fontSize: '0.78rem', color: c.color, fontWeight: 600, marginBottom: '0.65rem' }}>
        {c.issuer}
      </p>
      <p style={{ fontSize: '0.82rem', color: '#64748b', lineHeight: 1.65, marginBottom: '0.9rem', flexGrow: 1 }}>
        {c.desc}
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '1rem' }}>
        {c.tags.map((t) => (
          <span
            key={t}
            className="tag"
            style={{
              background: `${c.color}10`,
              border: `1px solid ${c.color}25`,
              color: '#94a3b8',
              fontSize: '0.68rem',
            }}
          >
            {t}
          </span>
        ))}
      </div>

      <a
        href={c.link}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-outline"
        style={{ fontSize: '0.78rem', justifyContent: 'center', marginTop: 'auto' }}
      >
        View Certificate ↗
      </a>
    </div>
  )
}
