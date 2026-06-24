"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { LogIn } from "lucide-react";

export function AdminLoginForm() {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    if (res.ok) {
      router.push("/admin/dashboard");
      router.refresh();
      return;
    }
    const json = await res.json();
    setMessage(json.message || "Login failed.");
    setBusy(false);
  }

  return (
    <form className="form-panel narrow" onSubmit={submit}>
      <label>Email<input name="email" type="email" required /></label>
      <label>Password<input name="password" type="password" required /></label>
      <button className="primary-button" disabled={busy} type="submit"><LogIn size={18} />{busy ? "Signing in" : "Sign In"}</button>
      {message && <p className="form-message error">{message}</p>}
    </form>
  );
}
