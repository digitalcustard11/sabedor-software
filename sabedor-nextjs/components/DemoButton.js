"use client";
import { useRef, useState } from "react";

export default function DemoButton({ children = "Book a free demo", className = "btn" }) {
  const dlg = useRef(null);
  const [state, setState] = useState({ status: "idle", error: "" });

  async function submit(e) {
    e.preventDefault();
    setState({ status: "sending", error: "" });
    const body = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch("/api/demo", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error);
      setState({ status: "done", error: "" });
    } catch (err) {
      setState({ status: "idle", error: err.message || "Something went wrong." });
    }
  }

  return (
    <>
      <button className={className} onClick={() => { setState({ status: "idle", error: "" }); dlg.current.showModal(); }}>
        {children}
      </button>
      <dialog ref={dlg} className="dialog" onClick={(e) => e.target === dlg.current && dlg.current.close()}>
        <div className="dialog-head">
          <h2>Arrange your demo with us</h2>
          <button className="close" aria-label="Close" onClick={() => dlg.current.close()}>&times;</button>
        </div>
        {state.status === "done" ? (
          <p className="ok">Demo requested. We will call you to confirm the time.</p>
        ) : (
          <form onSubmit={submit} className="form">
            <input name="website" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <label>Your name<input name="name" required maxLength={100} /></label>
            <label>Email<input name="email" type="email" required maxLength={150} /></label>
            <label>Mobile number<input name="mobile" type="tel" required maxLength={20} /></label>
            <label>Course or subject<input name="subject" maxLength={200} /></label>
            <label>Preferred date and time<input name="preferredTime" type="datetime-local" /></label>
            {state.error && <p className="err" role="alert">{state.error}</p>}
            <button className="btn" disabled={state.status === "sending"}>
              {state.status === "sending" ? "Sending..." : "Request demo"}
            </button>
          </form>
        )}
      </dialog>
    </>
  );
}
