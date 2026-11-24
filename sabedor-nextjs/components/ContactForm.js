"use client";
import { useState } from "react";

export default function ContactForm() {
  const [state, setState] = useState({ status: "idle", error: "" });

  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setState({ status: "sending", error: "" });
    const body = Object.fromEntries(new FormData(form));
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error);
      form.reset();
      setState({ status: "done", error: "" });
    } catch (err) {
      setState({ status: "idle", error: err.message || "Something went wrong." });
    }
  }

  return (
    <form onSubmit={submit} className="form card">
      <input name="website" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label>Your name<input name="name" required maxLength={100} /></label>
      <label>Your email<input name="email" type="email" required maxLength={150} /></label>
      <label>Subject<input name="subject" maxLength={200} /></label>
      <label>Message<textarea name="message" rows={5} required maxLength={3000} /></label>
      {state.error && <p className="err" role="alert">{state.error}</p>}
      {state.status === "done" && <p className="ok" role="status">Message sent. We will get back to you soon.</p>}
      <button className="btn" disabled={state.status === "sending"}>
        {state.status === "sending" ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
