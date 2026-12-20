import { Link } from 'react-router-dom'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-bg py-12">
      <div className="container-port flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-base font-bold text-text">Ankit Jha</p>
          <p className="mt-1 font-mono text-xs text-muted">
            Frontend Developer · React.js · MERN Stack · Delhi, India
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-6">
          <Link to="/work" className="font-mono text-xs uppercase tracking-wider text-muted hover:text-text">
            Work
          </Link>
          <Link to="/about" className="font-mono text-xs uppercase tracking-wider text-muted hover:text-text">
            About
          </Link>
          <Link to="/contact" className="font-mono text-xs uppercase tracking-wider text-muted hover:text-text">
            Contact
          </Link>
          <a
            href="https://github.com/Ankitjha9732"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs uppercase tracking-wider text-muted hover:text-text"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/ankitjhaa/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs uppercase tracking-wider text-muted hover:text-text"
          >
            LinkedIn
          </a>
          <a
            href="mailto:ankitjha87889@gmail.com"
            className="font-mono text-xs uppercase tracking-wider text-muted hover:text-text"
          >
            Email
          </a>
        </nav>

        <p className="font-mono text-xs text-muted">© {year} Ankit Jha</p>
      </div>
    </footer>
  )
}
