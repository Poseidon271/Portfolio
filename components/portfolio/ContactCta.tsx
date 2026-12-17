"use client"

import { useRef, useState, type FormEvent } from "react"
import { usePathname } from "next/navigation"

type FormState = "idle" | "loading" | "success" | "error"

const HONEYPOT_FIELDS = [
  "website",
  "url",
  "company",
  "organization",
  "notes",
  "details",
  "remarks",
  "comments",
]

export function ContactCta() {
  const pathname = usePathname()
  const [status, setStatus] = useState<FormState>("idle")
  const [feedback, setFeedback] = useState<string>("")
  const submittingRef = useRef(false)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (submittingRef.current || status === "loading" || status === "success") return

    const form = e.currentTarget
    if (!form.checkValidity()) {
      form.reportValidity()
      return
    }

    const formData = new FormData(form)
    const name = String(formData.get("Name") ?? "").trim()
    const email = String(formData.get("Email") ?? "").trim()
    const message = String(formData.get("Message") ?? "").trim()

    const honeypot: Record<string, string> = {}
    for (const field of HONEYPOT_FIELDS) {
      honeypot[field] = String(formData.get(field) ?? "")
    }

    submittingRef.current = true
    setStatus("loading")
    setFeedback("")

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          message,
          source_page: pathname || "/blog",
          honeypot,
        }),
      })

      const data = (await res.json().catch(() => null)) as { error?: string } | null
      if (!res.ok) {
        setStatus("error")
        setFeedback(data?.error || "Unable to send your message. Please try again.")
        return
      }

      setStatus("success")
      setFeedback("Message received. Thank you for reaching out.")
      form.reset()
    } catch {
      setStatus("error")
      setFeedback("Network error. Please check your connection and try again.")
    } finally {
      submittingRef.current = false
    }
  }

  function clearFeedbackOnEdit() {
    if (status === "error" || status === "success") {
      setStatus("idle")
      setFeedback("")
    }
  }

  return (
    <section id="contact" className="portfolio-cta" aria-labelledby="portfolio-cta-heading">
      <h2 id="portfolio-cta-heading" className="portfolio-cta__heading">
        LET&apos;S WORK
        <br />
        <span className="portfolio-cta__muted">TOGETHER</span>
      </h2>

      <form
        className="portfolio-cta__form"
        action="/api/contact"
        method="post"
        onSubmit={handleSubmit}
      >
        <div className="portfolio-cta__row">
          <label className="portfolio-cta__field">
            <span className="portfolio-cta__label">Name</span>
            <input
              type="text"
              name="Name"
              required
              minLength={2}
              maxLength={120}
              placeholder="Your Name"
              className="portfolio-cta__input"
              onChange={clearFeedbackOnEdit}
            />
          </label>

          <label className="portfolio-cta__field">
            <span className="portfolio-cta__label">Email</span>
            <input
              type="email"
              name="Email"
              required
              maxLength={254}
              placeholder="Your@email.com"
              className="portfolio-cta__input"
              onChange={clearFeedbackOnEdit}
            />
          </label>
        </div>

        <label className="portfolio-cta__field portfolio-cta__field--full">
          <span className="portfolio-cta__label portfolio-cta__label--message">Message</span>
          <textarea
            name="Message"
            required
            minLength={5}
            maxLength={4000}
            placeholder="Message"
            className="portfolio-cta__textarea"
            onChange={clearFeedbackOnEdit}
          />
        </label>

        {HONEYPOT_FIELDS.map((field) => (
          <input
            key={field}
            type="text"
            name={field}
            tabIndex={-1}
            autoComplete="one-time-code"
            aria-hidden="true"
            className="portfolio-cta__honeypot"
            defaultValue=""
          />
        ))}

        <button
          type="submit"
          disabled={status === "loading"}
          data-state={status}
          className="portfolio-cta__submit"
        >
          {status === "loading" ? (
            <span className="portfolio-cta__spinner" aria-label="Submitting" />
          ) : status === "success" ? (
            "Thank you"
          ) : status === "error" ? (
            "Something went wrong"
          ) : (
            "Submit"
          )}
        </button>

        {feedback && (
          <p
            role={status === "error" ? "alert" : "status"}
            className={`portfolio-cta__feedback ${
              status === "error" ? "portfolio-cta__feedback--error" : "portfolio-cta__feedback--success"
            }`}
          >
            {feedback}
          </p>
        )}
      </form>
    </section>
  )
}

export default ContactCta
