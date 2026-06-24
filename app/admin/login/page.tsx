import type { Metadata } from "next";
import { AdminLoginForm } from "@/components/AdminLoginForm";

export const metadata: Metadata = {
  title: "Admin Login",
  description: "Secure Motion Ritual admin login."
};

export default function AdminLoginPage() {
  return <section className="section form-page"><div><p className="eyebrow">Admin</p><h1>Sign in to manage the website.</h1><p>Use the production credentials configured in Vercel environment variables.</p></div><AdminLoginForm /></section>;
}
