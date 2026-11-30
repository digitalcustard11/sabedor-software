"use client";
import { useState } from "react";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^(\+?\d{1,4}[ -]?)?(\(?\d{2,5}\)?[ -]?)?[\d -]{8,15}$/;

export default function ContactForm() {
  const [state, setState] = useState({ status: "idle", error: "" });

  async function submit(e) {
    e.preventDefault();
    if (state.status === "sending") return;

    const form = e.currentTarget;
    const formData = new FormData(form);
    const body = Object.fromEntries(formData);

    // Client-side validations
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const mobile = String(body.mobile || "").trim();
    const message = String(body.message || "").trim();

    if (!name || name.length < 2) {
      setState({ status: "idle", error: "Please enter your full name." });
      return;
    }

    if (!EMAIL_RE.test(email)) {
      setState({ status: "idle", error: "Please enter a valid email address." });
      return;
    }

    const digitsOnly = mobile.replace(/\D/g, "");
    if (!PHONE_RE.test(mobile) || digitsOnly.length < 8 || digitsOnly.length > 15) {
      setState({ status: "idle", error: "Please enter a valid mobile number (e.g. +91 98765 43210)." });
      return;
    }

    if (!message || message.length < 2) {
      setState({ status: "idle", error: "Please write your message or query." });
      return;
    }

    setState({ status: "sending", error: "" });

    const apiUrl = process.env.NEXT_PUBLIC_CONTACT_API_URL || "/api/contact";

    try {
      const res = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Could not send your message. Please try again or call us directly.");
      }

      form.reset();
      setState({ status: "done", error: "" });
    } catch (err) {
      setState({
        status: "idle",
        error: err.message || "Failed to deliver enquiry. Please call our team directly at +91 92253 60135.",
      });
    }
  }

  return (
    <form onSubmit={submit} className="form card" noValidate>
      {/* Honeypot field for spam bots */}
      <input
        name="website"
        className="hp"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ display: "none" }}
      />

      <label>
        Your full name <span style={{ color: "#e11d48" }}>*</span>
        <input name="name" required maxLength={100} placeholder="e.g. Rahul Sharma" />
      </label>

      <label>
        Your email <span style={{ color: "#e11d48" }}>*</span>
        <input name="email" type="email" required maxLength={150} placeholder="e.g. rahul@example.com" />
      </label>

      <label>
        Mobile number <span style={{ color: "#e11d48" }}>*</span>
        <input
          name="mobile"
          type="tel"
          required
          maxLength={20}
          placeholder="e.g. +91 98765 43210"
        />
      </label>

      <label>
        Course or Subject
        <input name="subject" maxLength={200} placeholder="e.g. .NET FullStack / Fullstack Java / Testing" />
      </label>

      <label>
        Message / Query <span style={{ color: "#e11d48" }}>*</span>
        <textarea
          name="message"
          rows={5}
          required
          maxLength={3000}
          placeholder="Tell us about your background or requirements..."
        />
      </label>

      {state.error && (
        <p className="err" role="alert" style={{ color: "#dc2626", fontWeight: 600, fontSize: "0.9rem" }}>
          ⚠ {state.error}
        </p>
      )}

      {state.status === "done" && (
        <div className="ok" role="status" style={{ background: "#ecfdf5", border: "1px solid #10b981", color: "#065f46", padding: "12px", borderRadius: "6px", fontSize: "0.95rem" }}>
          <strong>✓ Thank you!</strong> Your enquiry has been received. We have sent a confirmation email and our counselor will call you shortly.
        </div>
      )}

      <button
        type="submit"
        className={`btn btn-send ${state.status === "sending" ? "btn-sending" : state.status === "done" ? "btn-done" : ""}`}
        disabled={state.status === "sending" || state.status === "done"}
        style={{
          width: "100%",
          padding: "0.92rem 1.6rem",
          fontSize: "1.05rem",
          marginTop: "0.5rem"
        }}
      >
        {state.status === "sending" ? (
          <>
            <span className="btn-spinner" aria-hidden="true" />
            <span>Sending Enquiry...</span>
          </>
        ) : state.status === "done" ? (
          <>
            <svg
              className="btn-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              width="18"
              height="18"
              aria-hidden="true"
            >
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
            <span>Enquiry Sent ✓</span>
          </>
        ) : (
          <>
            <svg
              className="btn-icon btn-icon-bounce"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              width="18"
              height="18"
              aria-hidden="true"
            >
              <line x1="22" y1="2" x2="11" y2="13"></line>
              <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
            </svg>
            <span>Send Message</span>
            <svg
              className="btn-arrow"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              width="16"
              height="16"
              aria-hidden="true"
            >
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </>
        )}
      </button>

      {state.status === "done" && (
        <button
          type="button"
          onClick={() => setState({ status: "idle", error: "" })}
          style={{ background: "transparent", border: "none", color: "#2563eb", cursor: "pointer", fontSize: "0.88rem", marginTop: "0.5rem", textDecoration: "underline" }}
        >
          Send another enquiry
        </button>
      )}
    </form>
  );
}
