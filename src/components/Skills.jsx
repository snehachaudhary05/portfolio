import { useInView } from '../hooks/useInView'

const categories = [
  {
    icon: '🎨',
    title: 'Frontend',
    color: '#38bdf8',
    skills: ['React.js', 'Vue.js 3', 'React 19', 'JavaScript', 'HTML & CSS', 'Vite', 'Axios', 'JSZip'],
  },
  {
    icon: '⚡',
    title: 'Backend',
    color: '#34d399',
    skills: ['Python', 'FastAPI', 'Django REST', 'Node.js', 'Express.js', 'Uvicorn', 'Pydantic', 'REST APIs'],
  },
  {
    icon: '🤖',
    title: 'AI & LLMs',
    color: '#a78bfa',
    skills: ['Gemini API', 'Groq (LLaMA 3.3)', 'OpenRouter', 'Google Gemma', 'Multi-LLM Pipelines', 'Prompt Engineering'],
  },
  {
    icon: '🔐',
    title: 'Security',
    color: '#fb923c',
    skills: ['JWT Auth', 'OAuth', 'RBAC', 'OTP Auth', 'OWASP Top 10', 'Secure APIs', 'Session Mgmt', 'Input Validation'],
  },
  {
    icon: '🗄️',
    title: 'Databases',
    color: '#4ade80',
    skills: ['PostgreSQL', 'MongoDB', 'Supabase', 'SQL', 'Supabase Storage', 'Supabase Auth'],
  },
  {
    icon: '🛠️',
    title: 'DevOps & Tools',
    color: '#f472b6',
    skills: ['Git', 'Docker', 'Vercel', 'Render', 'Linux', 'Postman', 'Packet Tracer', 'VS Code'],
  },
]

export default function Skills() {
  const [ref, inView] = useInView()

  return (
    <section id="skills" className="section-wrapper">
      <div className="divider" />
      <div className="section" ref={ref}>
        <div className={`reveal ${inView ? 'visible' : ''}`}>
          <p className="section-label">// what I use</p>
          <h2 className="section-title">Tech Stack</h2>
          <p className="section-subtitle">Technologies I work with across the full stack</p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1.25rem',
          }}
          className="skills-grid"
        >
          {categories.map((cat, i) => (
            <SkillCard key={cat.title} cat={cat} delay={i * 0.08} inView={inView} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .skills-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 560px) {
          .skills-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}

function SkillCard({ cat, delay, inView }) {
  return (
    <div
      className={`card reveal ${inView ? 'visible' : ''}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
        <span style={{ fontSize: '1.4rem' }}>{cat.icon}</span>
        <h3
          style={{
            fontSize: '0.95rem',
            fontWeight: 700,
            color: cat.color,
          }}
        >
          {cat.title}
        </h3>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
        {cat.skills.map((s) => (
          <span
            key={s}
            className="tag"
            style={{
              background: `${cat.color}12`,
              border: `1px solid ${cat.color}30`,
              color: '#94a3b8',
            }}
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  )
}
