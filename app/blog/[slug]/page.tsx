import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { PortfolioNavbar } from "@/components/portfolio/PortfolioNavbar"
import { ProfileSidebar } from "@/components/portfolio/ProfileSidebar"
import { ContactCta } from "@/components/portfolio/ContactCta"
import { BLOG_ARTICLES, getBlogArticle } from "@/lib/blog-articles"
import "@/components/portfolio/portfolio-layout.css"

export function generateStaticParams() {
  return BLOG_ARTICLES.map((article) => ({ slug: article.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const article = getBlogArticle(slug)
  return article
    ? {
        title: `${article.title} | Aditya`,
        description: article.description,
        openGraph: {
          type: "article",
          title: `${article.title} | Aditya`,
          description: article.description,
          images: [article.image],
        },
        twitter: {
          card: "summary_large_image",
          title: `${article.title} | Aditya`,
          description: article.description,
          images: [article.image],
        },
      }
    : { title: "Article not found | Aditya" }
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const article = getBlogArticle(slug)

  if (!article) {
    notFound()
  }

  return (
    <main className="portfolio-page">
      <PortfolioNavbar active="blog" />

      <div className="portfolio-container">
        <ProfileSidebar />

        <div className="portfolio-main">
          <article className="blog-article">
            <header className="blog-article__header">
              <div className="blog-article__image-wrap">
                <img
                  src={article.image}
                  width={article.imageWidth}
                  height={article.imageHeight}
                  alt={article.title}
                  className="blog-article__image"
                />
              </div>

              <div className="blog-article__meta">
                <span>{article.date}</span>
                <span>{article.readTime}</span>
              </div>

              <h1 className="blog-article__title">{article.title}</h1>
            </header>

            <div className="blog-article__body">
              {article.blocks.map((block, index) =>
                block.type === "h2" ? (
                  <h2 key={index}>{block.text}</h2>
                ) : (
                  <p key={index}>{block.text}</p>
                )
              )}

              <div className="blog-article__back-row">
                <Link href="/blog" className="blog-article__back-link">
                  ← All Development Insights
                </Link>
              </div>
            </div>
          </article>

          <ContactCta />
        </div>
      </div>
    </main>
  )
}
