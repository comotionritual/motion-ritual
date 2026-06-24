import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Motion Ritual for cinematic brand production and creative direction."
};

export default function ContactPage() {
  return <section className="section form-page"><div><p className="eyebrow">Contact</p><h1>Start the conversation.</h1><p>For campaign films, product spots, brand stories, and production partnerships, send a note directly to the studio.</p><a className="text-link" href={`mailto:${site.email}`}>{site.email}</a></div><ContactForm /></section>;
}
