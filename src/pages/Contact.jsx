import { useEffect, useRef } from 'react'
import { FiDownload, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { gsap, MOTION_EASE } from '../lib/gsap'
import { useReducedMotion } from '../hooks/useResponsive'
import Magnetic from '../components/shared/Magnetic'
import { profile } from '../data/profile'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import ContactForm from '../features/contact/ContactForm'

export default function Contact() {
  useDocumentMeta({
    title: 'Contact — Ankit Jha',
    description:
      'Get in touch with Ankit Jha for full-stack and frontend developer roles.',
    path: '/contact',
  })

  const reduced = useReducedMotion()
  const sectionRef = useRef(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el || reduced) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll('[data-contact-reveal]'),
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: MOTION_EASE.out,
          clearProps: 'transform,opacity',
        },
      )
    }, el)

    return () => ctx.revert()
  }, [reduced])

  return (
    <section ref={sectionRef} aria-labelledby="contact-heading">
      <header className="bg-[#E5E5E5] px-5 pt-24 pb-12 sm:px-8 sm:pt-28 sm:pb-14 lg:px-12 lg:pt-36 xl:px-16">
        <div className="container-port">
          <p data-contact-reveal className="kicker">Contact</p>
          <h1
            id="contact-heading"
            data-contact-reveal
            className="mt-3 font-display font-bold leading-tight text-text"
            style={{ fontSize: 'var(--text-h1)' }}
          >
            Get in touch
          </h1>
          <p data-contact-reveal className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {profile.status}. Reach out for full-stack or frontend developer roles, or send a note
            about a product you are building.
          </p>
        </div>
      </header>

      <div className="container-port grid gap-12 py-12 md:py-16 lg:grid-cols-12">
        <div data-contact-reveal className="lg:col-span-5">
          <h2 className="kicker">Contact details</h2>
          <ul data-contact-reveal className="mt-8 space-y-3">
            <li>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex min-h-[44px] items-center gap-3 font-mono text-xs text-text transition-colors duration-fast hover:text-accent"
              >
                <FiMail className="h-4 w-4 text-accent" aria-hidden="true" />
                {profile.email}
              </a>
            </li>
            <li>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-3 font-mono text-xs text-text transition-colors duration-fast hover:text-accent"
              >
                <FiLinkedin className="h-4 w-4 text-accent" aria-hidden="true" />
                LinkedIn (/in/ankitjhaa)
              </a>
            </li>
            <li>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-3 font-mono text-xs text-text transition-colors duration-fast hover:text-accent"
              >
                <FiGithub className="h-4 w-4 text-accent" aria-hidden="true" />
                GitHub (Ankitjha9732)
              </a>
            </li>
          </ul>

          <div data-contact-reveal className="mt-8">
            <Magnetic strength={0.2}>
              <a
                href={profile.resumeUrl}
                download="Ankit_Jha_Resume.pdf"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#111111] px-6 font-mono text-xs uppercase tracking-wider text-white transition-transform duration-fast hover:-translate-y-0.5"
              >
                <FiDownload className="h-3.5 w-3.5" aria-hidden="true" />
                Download resume
              </a>
            </Magnetic>
          </div>
        </div>

        <div data-contact-reveal className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </section>
  )
}
