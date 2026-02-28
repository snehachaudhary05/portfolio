import { useState } from 'react'
import { useInView } from '../hooks/useInView'

const links = [
  {
    label: 'GitHub',
    value: '@snehachaudhary05',
    href: 'https://github.com/snehachaudhary05',
    color: '#e2e8f0',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    value: 'sneha-chaudhary',
    href: 'https://www.linkedin.com/in/sneha-chaudhary-4476012a6/',
    color: '#0ea5e9',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: 'LeetCode',
    value: 'sneha_chaudhary05',
    href: 'https://leetcode.com/u/sneha_chaudhary05/',
    color: '#f59e0b',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H19.2a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
      </svg>
    ),
  },
  {
    label: 'Email',
    value: 'snehachaudhary3150@gmail.com',
    href: 'mailto:snehachaudhary3150@gmail.com',
    color: '#8b5cf6',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
]

export default function Contact() {
  const [ref, inView] = useInView()

  return (
    <section id="contact" className="section-wrapper">
      <div className="divider" />
      <div className="section" ref={ref}>
        {/* Header */}
        <div className={`reveal ${inView ? 'visible' : ''}`} style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <p className="section-label" style={{ textAlign: 'center' }}>// let's talk</p>
          <h2 className="section-title" style={{ textAlign: 'center' }}>Get In Touch</h2>
          <p
            style={{
              color: '#94a3b8',
              fontSize: '1rem',
              maxWidth: '500px',
              margin: '0.5rem auto 0',
              lineHeight: 1.75,
            }}
          >
            I'm actively looking for opportunities. Whether you have a project idea,
            job opening, or just want to say hi — my inbox is always open.
          </p>
        </div>

        {/* Big email CTA */}
        <div
          className={`reveal ${inView ? 'visible' : ''}`}
          style={{ transitionDelay: '0.1s', textAlign: 'center', marginBottom: '3rem' }}
        >
          <a
            href="mailto:snehachaudhary3150@gmail.com"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '1rem 2rem',
              background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
              color: '#fff',
              borderRadius: '14px',
              textDecoration: 'none',
              fontSize: '1rem',
              fontWeight: 700,
              transition: 'all 0.25s ease',
              boxShadow: '0 10px 40px rgba(139,92,246,0.25)',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.88'; e.currentTarget.style.transform = 'translateY(-3px)' }}
            onMouseLeave={(e) => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'translateY(0)' }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
            snehachaudhary3150@gmail.com
          </a>
        </div>

        {/* Social links */}
        <div
          className={`reveal ${inView ? 'visible' : ''}`}
          style={{
            transitionDelay: '0.2s',
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '1rem',
          }}
          className2="contact-grid"
        >
          {links.map((l, i) => (
            <ContactCard key={i} link={l} />
          ))}
        </div>

        {/* Footer */}
        <div
          className={`reveal ${inView ? 'visible' : ''}`}
          style={{
            transitionDelay: '0.35s',
            textAlign: 'center',
            marginTop: '4rem',
            paddingTop: '2rem',
            borderTop: '1px solid rgba(139,92,246,0.1)',
          }}
        >
          <p style={{ color: '#64748b', fontSize: '0.85rem', fontFamily: 'JetBrains Mono, monospace' }}>
            Designed & built by{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                fontWeight: 700,
              }}
            >
              Sneha Chaudhary
            </span>{' '}
            © 2026
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 420px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}

function ContactCard({ link: l }) {
  const [hovered, setHovered] = useState(false)

  return (
    <a
      href={l.href}
      target={l.href.startsWith('mailto') ? '_self' : '_blank'}
      rel="noopener noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.6rem',
        padding: '1.5rem 1rem',
        background: hovered ? `${l.color}08` : 'rgba(255,255,255,0.02)',
        border: `1px solid ${hovered ? l.color + '50' : 'rgba(139,92,246,0.18)'}`,
        borderRadius: '14px',
        textDecoration: 'none',
        transition: 'all 0.25s ease',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
        color: hovered ? l.color : '#94a3b8',
      }}
    >
      <span style={{ color: hovered ? l.color : '#94a3b8', transition: 'color 0.25s' }}>
        {l.icon}
      </span>
      <span style={{ fontSize: '0.8rem', fontWeight: 700, color: hovered ? l.color : '#e2e8f0', transition: 'color 0.25s' }}>
        {l.label}
      </span>
      <span style={{ fontSize: '0.7rem', color: '#64748b', textAlign: 'center', fontFamily: 'JetBrains Mono, monospace' }}>
        {l.value}
      </span>
    </a>
  )
}
