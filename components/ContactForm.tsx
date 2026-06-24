"use client";

import { useState } from "react";
import { Send } from "lucide-react";

export function ContactForm() {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    const json = await res.json();
    setMessage(json.message || "Something changed while sending your message.");
    if (res.ok) form.reset();
    setBusy(false);
  }

  return (
    <form className="form-panel" onSubmit={submit}>
      <label>Name<input name="name" minLength={2} required /></label>
      <label>Email<input name="email" type="email" required /></label>
      <label>Phone<input name="phone" /></label>
      <label>Company<input name="company" /></label>
      <label>Message<textarea name="message" minLength={10} rows={6} required /></label>
      <button className="primary-button" disabled={busy} type="submit"><Send size={18} />{busy ? "Sending" : "Send Message"}</button>
      {message && <p className="form-message">{message}</p>}
    </form>
  );
}
