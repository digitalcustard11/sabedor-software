"use client";
import { useRef, useState } from "react";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^(\+?\d{1,4}[ -]?)?(\(?\d{2,5}\)?[ -]?)?[\d -]{8,15}$/;

function getButtonDecoration(text) {
  const str = String(text || "").toLowerCase();
  if (str.includes("team") || str.includes("contact")) {
    return {
      variant: "btn-team",
      icon: (
        <svg className="btn-icon btn-icon-bounce" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18" aria-hidden="true">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
        </svg>
      )
    };
  }
  if (str.includes("enquire")) {
    return {
      variant: "btn-enquire",
      icon: (
        <svg className="btn-icon btn-icon-bounce" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18" aria-hidden="true">
          <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
          <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
        </svg>
      )
    };
  }
  if (str.includes("class")) {
    return {
      variant: "btn-demo-class",
      icon: (
        <svg className="btn-icon btn-icon-bounce" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18" aria-hidden="true">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
        </svg>
      )
    };
  }
  return {
    variant: "btn-demo",
    icon: (
      <svg className="btn-icon btn-icon-bounce" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18" aria-hidden="true">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
        <line x1="16" y1="2" x2="16" y2="6"></line>
        <line x1="8" y1="2" x2="8" y2="6"></line>
        <line x1="3" y1="10" x2="21" y2="10"></line>
      </svg>
    )
  };
}

export default function DemoButton({ children = "Book a free demo", className = "btn" }) {
  const dlg = useRef(null);
  const [state, setState] = useState({ status: "idle", error: "" });

  const decoration = getButtonDecoration(typeof children === "string" ? children : "");
  const baseClasses = className && className !== "btn" ? `btn ${className}` : "btn";
  const finalClassName = baseClasses.includes(decoration.variant)
    ? baseClasses
    : `${baseClasses} ${decoration.variant}`;

  async function submit(e) {
    e.preventDefault();
    if (state.status === "sending") return;

    const form = e.currentTarget;
    const formData = new FormData(form);
    const body = Object.fromEntries(formData);

    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const mobile = String(body.mobile || "").trim();
    const subject = String(body.subject || "Free Demo Class Request").trim();
    const preferredTime = String(body.preferredTime || "").trim();

    if (!name || name.length < 2) {
      setState({ status: "idle", error: "Please enter your name." });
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

    const message = `Student requested a Free Demo Class.\nTopic/Course: ${subject}\nPreferred Date & Time: ${preferredTime || "Flexible"}`;

    const payload = {
      website: body.website,
      name,
      email,
      mobile,
      subject: `Demo Request: ${subject}`,
      course: subject,
      message,
    };

    setState({ status: "sending", error: "" });

    const apiUrl = process.env.NEXT_PUBLIC_CONTACT_API_URL || "/api/contact";

    try {
      const res = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Could not book your demo. Please call our office directly.");
      }

      setState({ status: "done", error: "" });
    } catch (err) {
      setState({
        status: "idle",
        error: err.message || "Failed to submit demo request. Please call +91 92253 60135.",
      });
    }
  }

  return (
    <>
      <button
        type="button"
        className={finalClassName}
        onClick={() => {
          setState({ status: "idle", error: "" });
          dlg.current.showModal();
        }}
      >
        {decoration.icon}
        <span>{children}</span>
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
      </button>

      <dialog
        ref={dlg}
        className="dialog"
        onClick={(e) => e.target === dlg.current && dlg.current.close()}
      >
        <div className="dialog-head">
          <h2>Arrange your free demo with us</h2>
          <button
            type="button"
            className="close"
            aria-label="Close"
            onClick={() => dlg.current.close()}
          >
            &times;
          </button>
        </div>

        {state.status === "done" ? (
          <div style={{ padding: "1.5rem 0", textAlign: "center" }}>
            <div style={{ fontSize: "2.5rem", marginBottom: "0.75rem" }}>🎉</div>
            <p className="ok" style={{ margin: 0, fontWeight: 700, fontSize: "1.1rem" }}>
              Demo class requested successfully!
            </p>
            <p style={{ color: "#64748b", fontSize: "0.95rem", marginTop: "0.5rem" }}>
              We have sent a confirmation email to your inbox. Our counselor will call you shortly to confirm the batch time.
            </p>
            <button
              type="button"
              className="btn ghost"
              style={{ marginTop: "1.25rem", padding: "0.6rem 1.75rem" }}
              onClick={() => dlg.current.close()}
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="form" noValidate>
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
              Email address <span style={{ color: "#e11d48" }}>*</span>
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
              Course interested in
              <input name="subject" maxLength={200} placeholder="e.g. Fullstack Java / .NET / Testing" />
            </label>

            <label>
              Preferred date &amp; time
              <input name="preferredTime" type="datetime-local" />
            </label>

            {state.error && (
              <p className="err" role="alert" style={{ color: "#dc2626", fontWeight: 600, fontSize: "0.9rem" }}>
                ⚠ {state.error}
              </p>
            )}

            <button
              type="submit"
              className="btn btn-demo"
              disabled={state.status === "sending"}
              style={{
                width: "100%",
                marginTop: "0.5rem",
                padding: "0.9rem 1.5rem",
                fontSize: "1.02rem",
                opacity: state.status === "sending" ? 0.8 : 1,
              }}
            >
              {state.status === "sending" ? (
                <>
                  <span className="btn-spinner" />
                  <span>Booking Demo...</span>
                </>
              ) : (
                <>
                  <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18" aria-hidden="true">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                  </svg>
                  <span>Request Demo Session</span>
                  <svg className="btn-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" width="16" height="16" aria-hidden="true">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </>
              )}
            </button>
          </form>
        )}
      </dialog>
    </>
  );
}
