import Link from "next/link"

export default function NotFound() {
  return (
    <main style={styles.page}>
      <div style={styles.container}>
        <p style={styles.eyebrow}>404 · NOT FOUND</p>
        <h1 style={styles.title}>This article could not be found.</h1>
        <Link href="/blog" style={styles.backLink}>← Back to Development Insights</Link>
      </div>
    </main>
  )
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    background: "#0b0b0d",
    color: "#f5f5f7",
    fontFamily: "Inter, Arial, sans-serif",
    padding: "clamp(28px, 6vw, 76px) 22px",
  },
  container: { width: "100%", maxWidth: 780, margin: "0 auto" },
  backLink: { color: "#b5f36b", textDecoration: "none", fontSize: 14, fontWeight: 600 },
  eyebrow: { color: "#b5f36b", fontSize: 11, letterSpacing: "0.16em", fontWeight: 700 },
  title: { fontSize: "clamp(36px, 7vw, 64px)", lineHeight: 1.08, letterSpacing: "-0.045em", fontWeight: 700, margin: "0 0 24px", maxWidth: 760 },
}