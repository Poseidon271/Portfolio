import Link from "next/link"

interface PortfolioNavbarProps {
  active?: "home" | "projects" | "experience" | "tools" | "blog"
}

export function PortfolioNavbar({ active = "blog" }: PortfolioNavbarProps) {
  return (
    <div className="portfolio-nav-wrap">
      <nav className="portfolio-nav" aria-label="Primary navigation">
        <div className="portfolio-nav__item">
          <Link
            href="/"
            className="portfolio-nav__link"
            aria-label="Home"
            aria-current={active === "home" ? "page" : undefined}
          >
            <span className="portfolio-nav__tooltip">Home</span>
            <span className="portfolio-nav__icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
            </span>
          </Link>
        </div>
        <div className="portfolio-nav__item">
          <Link
            href="/projects"
            className="portfolio-nav__link"
            aria-label="Projects"
            aria-current={active === "projects" ? "page" : undefined}
          >
            <span className="portfolio-nav__tooltip">Projects</span>
            <span className="portfolio-nav__icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
              </svg>
            </span>
          </Link>
        </div>
        <div className="portfolio-nav__item">
          <Link
            href="/experience"
            className="portfolio-nav__link"
            aria-label="Experience"
            aria-current={active === "experience" ? "page" : undefined}
          >
            <span className="portfolio-nav__tooltip">Experience</span>
            <span className="portfolio-nav__icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
              </svg>
            </span>
          </Link>
        </div>
        <div className="portfolio-nav__item">
          <Link
            href="/tools"
            className="portfolio-nav__link"
            aria-label="Tools"
            aria-current={active === "tools" ? "page" : undefined}
          >
            <span className="portfolio-nav__tooltip">Tools</span>
            <span className="portfolio-nav__icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
              </svg>
            </span>
          </Link>
        </div>
        <div className="portfolio-nav__item">
          <Link
            href="/blog"
            className="portfolio-nav__link"
            aria-label="Thoughts"
            aria-current={active === "blog" ? "page" : undefined}
          >
            <span className="portfolio-nav__tooltip">Thoughts</span>
            <span className="portfolio-nav__icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
              </svg>
            </span>
          </Link>
        </div>
      </nav>
    </div>
  )
}
