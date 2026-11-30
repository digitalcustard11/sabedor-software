"use client";
import { useRef, useState } from "react";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^(\+?\d{1,4}[ -]?)?(\(?\d{2,5}\)?[ -]?)?[\d -]{8,15}$/;

export default function DemoButton({ children = "Book a free demo", className = "btn" }) {
  const dlg = useRef(null);
  const [state, setState] = useState({ status: "idle", error: "" });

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
        className={className}
        onClick={() => {
          setState({ status: "idle", error: "" });
          dlg.current.showModal();
        }}
      >
        {children}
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
            <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>🎉</div>
            <p className="ok" style={{ margin: 0, fontWeight: 700 }}>
              Demo class requested successfully!
            </p>
            <p style={{ color: "#64748b", fontSize: "0.92rem", marginTop: "0.5rem" }}>
              We have sent a confirmation email to your inbox. Our counselor will call you shortly to confirm the batch time.
            </p>
            <button
              type="button"
              className="btn"
              style={{ marginTop: "1rem" }}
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
              className="btn"
              disabled={state.status === "sending"}
              style={{ opacity: state.status === "sending" ? 0.7 : 1 }}
            >
              {state.status === "sending" ? "Booking Demo..." : "Request Demo Session"}
            </button>
          </form>
        )}
      </dialog>
    </>
  );
}
