import { useState } from 'react'
import { useInView } from '../hooks/useInView'

const projects = [
  {
    featured: true,
    title: 'Sitekraft',
    subtitle: 'AI Website Builder Agent',
    description:
      'A full-stack AI-powered platform where users describe their website in natural language through a chat interface, and the system autonomously generates, customizes, and deploys production-ready React websites.',
    highlights: [
      'Conversational AI agent generates complete React codebases from natural language prompts',
      'Multi-LLM pipeline: Gemini + Groq (LLaMA 3.3-70B) for speed/quality optimization',
      'Automated deployment pipeline — generated sites pushed live to Vercel via API with one click',
      'Auto-fetches relevant stock images from Pexels/Pixabay based on website context',
      'Supports e-commerce, booking, admin panel, and media upload website types',
    ],
    stack: [
      { label: 'React 19', color: '#38bdf8' },
      { label: 'FastAPI', color: '#34d399' },
      { label: 'Gemini API', color: '#a78bfa' },
      { label: 'Groq / LLaMA', color: '#a78bfa' },
      { label: 'Supabase', color: '#4ade80' },
      { label: 'Docker', color: '#38bdf8' },
      { label: 'Vercel', color: '#f1f5f9' },
    ],
    live: 'https://ai-agent-gold-rho.vercel.app/',
    github: 'https://github.com/snehachaudhary05/ai-agent',
    gradient: 'linear-gradient(135deg, rgba(139,92,246,0.15), rgba(6,182,212,0.1))',
  },
  {
    featured: false,
    title: 'TalentBridge AI',
    subtitle: 'Secure Job Portal Platform',
    description:
      'A role-based job portal with AI-powered resume analysis and privacy-first architecture. Built with a security-first mindset across 20+ RESTful APIs.',
    highlights: [
      'JWT authentication for 3 user roles: candidates, recruiters & admins',
      'Privacy-first: recruiters can only view profiles of candidates who applied to their jobs',
      '20+ secured REST APIs with OWASP Top 10 protection and input validation',
      'AI resume analysis & ATS optimization via OpenRouter (Google Gemma)',
      'SQL injection prevention and secure session management throughout',
    ],
    stack: [
      { label: 'Django REST', color: '#34d399' },
      { label: 'Vue.js 3', color: '#4ade80' },
      { label: 'PostgreSQL', color: '#34d399' },
      { label: 'JWT', color: '#fb923c' },
      { label: 'OpenRouter AI', color: '#a78bfa' },
    ],
    live: 'https://talentbridge-ai.vercel.app/',
    github: 'https://github.com/snehachaudhary05/talentbridge-ai',
    gradient: 'linear-gradient(135deg, rgba(52,211,153,0.1), rgba(139,92,246,0.08))',
  },
  {
    featured: false,
    title: 'GlowgalsCart',
    subtitle: 'Secure E-commerce Platform',
    description:
      'A full-stack beauty e-commerce platform with multi-factor authentication, secure payment processing, and automated order management.',
    highlights: [
      'OTP + JWT multi-factor authentication securing 50+ active user accounts',
      'Stripe & Razorpay payment integration with PCI-DSS compliance considerations',
      'Session management and access controls preventing unauthorized data access',
      'Automated order tracking pipeline with email notifications (placed → shipped → delivered)',
      'Secure REST APIs with authentication, authorization, and input sanitization',
    ],
    stack: [
      { label: 'React.js', color: '#38bdf8' },
      { label: 'Node.js', color: '#4ade80' },
      { label: 'Express', color: '#34d399' },
      { label: 'MongoDB', color: '#4ade80' },
      { label: 'JWT', color: '#fb923c' },
      { label: 'Stripe', color: '#a78bfa' },
      { label: 'Razorpay', color: '#38bdf8' },
    ],
    live: 'https://girls-ecommerce-1.vercel.app/',
    github: 'https://github.com/snehachaudhary05/girls-ecommerce',
    gradient: 'linear-gradient(135deg, rgba(56,189,248,0.1), rgba(52,211,153,0.08))',
  },
]

export default function Projects() {
  const [ref, inView] = useInView()

  return (
    <section id="projects" className="section-wrapper">
      <div className="divider" />
      <div className="section" ref={ref}>
        <div className={`reveal ${inView ? 'visible' : ''}`}>
          <p className="section-label">// what I've built</p>
          <h2 className="section-title">Projects</h2>
          <p className="section-subtitle">
            Production-ready applications — all live and shipped
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} delay={i * 0.12} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project: p, delay, inView }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className={`reveal ${inView ? 'visible' : ''}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          position: 'relative',
          background: hovered ? p.gradient : 'rgba(255,255,255,0.02)',
          border: `1px solid ${hovered ? 'rgba(139,92,246,0.45)' : 'rgba(139,92,246,0.18)'}`,
          borderRadius: '20px',
          padding: '2rem',
          transition: 'all 0.35s ease',
          transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
          boxShadow: hovered ? '0 25px 60px rgba(139,92,246,0.13)' : 'none',
        }}
      >
        {/* Featured badge */}
        {p.featured && (
          <div style={{ marginBottom: '1rem' }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                padding: '0.3rem 0.85rem',
                background: 'linear-gradient(135deg, rgba(139,92,246,0.25), rgba(6,182,212,0.15))',
                border: '1px solid rgba(139,92,246,0.4)',
                borderRadius: '100px',
                fontSize: '0.72rem',
                fontWeight: 700,
                color: '#a78bfa',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              ⭐ Featured Project
            </span>
          </div>
        )}

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr auto',
            gap: '1rem',
            alignItems: 'start',
          }}
          className="project-header"
        >
          {/* Title block */}
          <div>
            <h3
              style={{
                fontSize: p.featured ? '1.5rem' : '1.25rem',
                fontWeight: 800,
                color: '#f1f5f9',
                marginBottom: '0.2rem',
              }}
            >
              {p.title}
            </h3>
            <p
              style={{
                fontSize: '0.85rem',
                color: '#8b5cf6',
                fontWeight: 600,
                marginBottom: '0.75rem',
                fontFamily: 'JetBrains Mono, monospace',
              }}
            >
              — {p.subtitle}
            </p>
            <p style={{ color: '#94a3b8', fontSize: '0.925rem', lineHeight: 1.75 }}>
              {p.description}
            </p>
          </div>

          {/* Buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', minWidth: '130px' }}>
            <a
              href={p.live}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              style={{ justifyContent: 'center', fontSize: '0.8rem' }}
            >
              Live Demo ↗
            </a>
            <a
              href={p.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
              style={{ justifyContent: 'center', fontSize: '0.8rem' }}
            >
              GitHub →
            </a>
          </div>
        </div>

        {/* Highlights */}
        <ul
          style={{
            margin: '1.25rem 0',
            paddingLeft: '0',
            listStyle: 'none',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.45rem',
          }}
        >
          {p.highlights.map((h, i) => (
            <li
              key={i}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.6rem',
                fontSize: '0.875rem',
                color: '#94a3b8',
                lineHeight: 1.6,
              }}
            >
              <span style={{ color: '#8b5cf6', marginTop: '0.15rem', flexShrink: 0 }}>▸</span>
              {h}
            </li>
          ))}
        </ul>

        {/* Tech stack */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.5rem' }}>
          {p.stack.map((s) => (
            <span
              key={s.label}
              className="tag"
              style={{
                background: `${s.color}15`,
                border: `1px solid ${s.color}35`,
                color: s.color,
                fontFamily: 'JetBrains Mono, monospace',
              }}
            >
              {s.label}
            </span>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .project-header { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
