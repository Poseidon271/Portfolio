import type { Metadata } from "next"
import Link from "next/link"
import { PortfolioNavbar } from "@/components/portfolio/PortfolioNavbar"
import { ProfileSidebar } from "@/components/portfolio/ProfileSidebar"
import { ContactCta } from "@/components/portfolio/ContactCta"
import { BLOG_ARTICLES } from "@/lib/blog-articles"
import "@/components/portfolio/portfolio-layout.css"

export const metadata: Metadata = {
  title: "Aditya | Blog",
  description: "Project notes, development learnings, and community insights from Aditya Pratap Sisodia.",
  openGraph: {
    type: "website",
    title: "Aditya | Blog",
    description: "Project notes, development learnings, and community insights from Aditya Pratap Sisodia.",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aditya | Blog",
    description: "Project notes, development learnings, and community insights from Aditya Pratap Sisodia.",
    images: ["/og-image.png"],
  },
}

export default function BlogIndexPage() {
  return (
    <main className="portfolio-page">
      <PortfolioNavbar active="blog" />

      <div className="portfolio-container">
        <ProfileSidebar />

        <div className="portfolio-main">
          <section className="blog-overview__section">
            <h1 className="blog-heading">
              DEVELOPMENT
              <br />
              <span className="blog-heading__muted">INSIGHTS</span>
            </h1>

            <div className="blog-articles">
              {BLOG_ARTICLES.map((post) => (
                <Link key={post.slug} href={`/blog/${post.slug}`} className="blog-card">
                  <svg className="blog-card__arrow" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M15 5l-1.41 1.41L18.17 11H2v2h16.17l-4.59 4.59L15 19l7-7-7-7z" />
                  </svg>
                  <div className="blog-card__details">
                    <h2 className="blog-card__title">{post.title}</h2>
                    <p className="blog-card__desc">{post.description}</p>
                  </div>
                  <div className="blog-card__meta">
                    <span className="blog-card__readtime">{post.readTime}</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          <ContactCta />
        </div>
      </div>
    </main>
  )
}
