import { useState, useEffect } from 'react'

const roles = [
  'Full Stack Developer',
  'AI Builder',
  'Security Enthusiast',
  'Problem Solver',
]

const socials = [
  {
    label: 'GitHub',
    href: 'https://github.com/snehachaudhary05',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/sneha-chaudhary-4476012a6/',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: 'LeetCode',
    href: 'https://leetcode.com/u/sneha_chaudhary05/',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H19.2a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
      </svg>
    ),
  },
  {
    label: 'Email',
    href: 'mailto:snehachaudhary3150@gmail.com',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
]

export default function Hero() {
  const [text, setText] = useState('')
  const [roleIdx, setRoleIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const role = roles[roleIdx]
    const delay = deleting ? 45 : text.length === role.length ? 2400 : 95
    const timer = setTimeout(() => {
      if (!deleting) {
        if (text.length < role.length) setText(role.slice(0, text.length + 1))
        else setDeleting(true)
      } else {
        if (text.length > 0) setText(text.slice(0, -1))
        else { setDeleting(false); setRoleIdx((roleIdx + 1) % roles.length) }
      }
    }, delay)
    return () => clearTimeout(timer)
  }, [text, deleting, roleIdx])

  return (
    <section
      id="home"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Ambient orbs */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
        <div style={{
          position: 'absolute', width: '700px', height: '700px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(139,92,246,0.13) 0%, transparent 70%)',
          top: '-200px', left: '-150px', animation: 'orb1 10s ease-in-out infinite',
        }} />
        <div style={{
          position: 'absolute', width: '500px', height: '500px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(6,182,212,0.1) 0%, transparent 70%)',
          top: '-100px', right: '-100px', animation: 'orb2 12s ease-in-out infinite',
        }} />
        <div style={{
          position: 'absolute', width: '400px', height: '400px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)',
          bottom: '0', right: '20%',
        }} />
      </div>

      {/* Content */}
      <div
        style={{
          position: 'relative', zIndex: 1,
          maxWidth: '1100px', margin: '0 auto', padding: '0 2rem',
          paddingTop: '6rem',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '4rem',
          alignItems: 'center',
          width: '100%',
        }}
        className="hero-grid"
      >
        {/* Left: Text */}
        <div>
          <p style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '0.85rem', color: '#8b5cf6', fontWeight: 500,
            marginBottom: '1rem', letterSpacing: '0.1em',
            animation: 'fadeUp 0.6s ease forwards',
          }}>
            &gt; Hello, World! 👋
          </p>

          <h1 style={{
            fontSize: 'clamp(2.4rem, 5vw, 3.8rem)',
            fontWeight: 900,
            lineHeight: 1.1,
            marginBottom: '0.5rem',
            animation: 'fadeUp 0.6s ease 0.15s forwards',
            opacity: 0,
          }}>
            I'm{' '}
            <span style={{
              background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>
              Sneha
            </span>
            <br />
            <span style={{
              background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>
              Chaudhary
            </span>
          </h1>

          {/* Typewriter */}
          <div style={{
            height: '2rem', marginBottom: '1.5rem',
            animation: 'fadeUp 0.6s ease 0.3s forwards', opacity: 0,
          }}>
            <span style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 'clamp(0.9rem, 2vw, 1.1rem)',
              color: '#06b6d4', fontWeight: 500,
            }}>
              {text}
              <span style={{ animation: 'blink 1s infinite' }}>|</span>
            </span>
          </div>

          <p style={{
            color: '#94a3b8', fontSize: '1rem', lineHeight: 1.75,
            marginBottom: '2rem', maxWidth: '480px',
            animation: 'fadeUp 0.6s ease 0.45s forwards', opacity: 0,
          }}>
            Full Stack Developer who builds with{' '}
            <strong style={{ color: '#e2e8f0' }}>AI</strong> and thinks in{' '}
            <strong style={{ color: '#e2e8f0' }}>Security</strong>. From multi-LLM
            website generators to privacy-first job portals — I engineer systems
            that are both powerful and safe.
          </p>

          {/* CTA Buttons */}
          <div style={{
            display: 'flex', gap: '1rem', flexWrap: 'wrap',
            marginBottom: '2.5rem',
            animation: 'fadeUp 0.6s ease 0.6s forwards', opacity: 0,
          }}>
            <a href="#projects" className="btn btn-primary">
              View Projects
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a href="#contact" className="btn btn-outline">
              Let's Connect
            </a>
          </div>

          {/* Socials */}
          <div style={{
            display: 'flex', gap: '1rem', alignItems: 'center',
            animation: 'fadeUp 0.6s ease 0.75s forwards', opacity: 0,
          }}>
            {socials.map((s) => (
              <SocialIcon key={s.label} {...s} />
            ))}
          </div>
        </div>

        {/* Right: Terminal card */}
        <div style={{ animation: 'fadeIn 0.8s ease 0.5s forwards', opacity: 0 }}>
          <TerminalCard />
        </div>
      </div>

      {/* Scroll hint */}
      <div style={{
        position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)',
        zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem',
        animation: 'fadeIn 1s ease 1.5s forwards', opacity: 0,
      }}>
        <span style={{ fontSize: '0.7rem', color: '#64748b', letterSpacing: '0.1em' }}>SCROLL</span>
        <div style={{
          width: '1.5px', height: '40px',
          background: 'linear-gradient(to bottom, #8b5cf6, transparent)',
        }} />
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 2rem !important; }
        }
      `}</style>
    </section>
  )
}

function SocialIcon({ label, href, icon }) {
  const [hovered, setHovered] = useState(false)
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      title={label}
      style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        width: '42px', height: '42px', borderRadius: '10px',
        border: `1px solid ${hovered ? 'rgba(139,92,246,0.5)' : 'rgba(139,92,246,0.18)'}`,
        color: hovered ? '#8b5cf6' : '#94a3b8',
        background: hovered ? 'rgba(139,92,246,0.08)' : 'rgba(255,255,255,0.02)',
        transition: 'all 0.25s ease',
        textDecoration: 'none',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {icon}
    </a>
  )
}

function TerminalCard() {
  const lines = [
    { prompt: true, text: 'cat profile.json' },
    { prompt: false, text: '{' },
    { prompt: false, text: '  "name": "Sneha Chaudhary",' },
    { prompt: false, text: '  "role": "Full Stack + AI Dev",' },
    { prompt: false, text: '  "certified": ["Cisco CyberSec"],' },
    { prompt: false, text: '  "cgpa": 8.67,' },
    { prompt: false, text: '  "leetcode": "500+ solved",' },
    { prompt: false, text: '  "projects": 3,' },
    { prompt: false, text: '  "hackathons": 2,' },
    { prompt: false, text: '  "status": "🟢 Open to Work"' },
    { prompt: false, text: '}' },
    { prompt: true, text: '_' },
  ]

  return (
    <div style={{
      background: 'rgba(13, 13, 26, 0.9)',
      border: '1px solid rgba(139,92,246,0.25)',
      borderRadius: '16px',
      overflow: 'hidden',
      boxShadow: '0 30px 80px rgba(139,92,246,0.15)',
      fontFamily: 'JetBrains Mono, monospace',
    }}>
      {/* Title bar */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '0.5rem',
        padding: '0.75rem 1rem',
        background: 'rgba(255,255,255,0.03)',
        borderBottom: '1px solid rgba(139,92,246,0.12)',
      }}>
        <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ef4444' }} />
        <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#f59e0b' }} />
        <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#10b981' }} />
        <span style={{ marginLeft: '0.5rem', fontSize: '0.75rem', color: '#64748b' }}>
          sneha@portfolio: ~
        </span>
      </div>
      {/* Body */}
      <div style={{ padding: '1.25rem 1.25rem', lineHeight: 1.8 }}>
        {lines.map((l, i) => (
          <div key={i} style={{ fontSize: '0.8rem' }}>
            {l.prompt ? (
              <span>
                <span style={{ color: '#8b5cf6' }}>❯ </span>
                <span style={{ color: '#06b6d4' }}>{l.text === '_' ? '' : l.text}</span>
                {l.text === '_' && (
                  <span style={{ animation: 'blink 1s infinite', color: '#8b5cf6' }}>█</span>
                )}
              </span>
            ) : (
              <span style={{
                color: l.text.includes('"status"') ? '#10b981'
                  : l.text.includes(':') ? '#94a3b8'
                  : '#64748b',
              }}>
                {l.text}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
