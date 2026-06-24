"use client";

import { useState } from "react";
import { CalendarCheck } from "lucide-react";
import { budgetLabels, projectTypeLabels } from "@/lib/format";

export function BookingForm() {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const res = await fetch("/api/booking", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    const json = await res.json();
    setMessage(json.message || "Something changed while sending your booking request.");
    if (res.ok) form.reset();
    setBusy(false);
  }

  return (
    <form className="form-panel" onSubmit={submit}>
      <label>Name<input name="name" minLength={2} required /></label>
      <label>Email<input name="email" type="email" required /></label>
      <label>Phone<input name="phone" required /></label>
      <label>Company<input name="company" /></label>
      <label>Project Type<select name="projectType" required>{Object.entries(projectTypeLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
      <label>Budget<select name="budget" required>{Object.entries(budgetLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
      <label>Preferred Date<input name="preferredDate" type="date" required /></label>
      <label>Project Brief<textarea name="projectBrief" minLength={20} rows={6} required /></label>
      <button className="primary-button" disabled={busy} type="submit"><CalendarCheck size={18} />{busy ? "Sending" : "Request Booking"}</button>
      {message && <p className="form-message">{message}</p>}
    </form>
  );
}
