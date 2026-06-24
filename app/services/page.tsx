import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const revalidate = 0;
export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Services",
  description: "Explore Motion Ritual services including brand promotion, brand films, commercial ads, and creative production."
};

export default async function ServicesPage() {
  const services = await prisma.service.findMany({ where: { active: true }, orderBy: { sortOrder: "asc" } });
  return (
    <section className="section">
      <div className="page-heading"><p className="eyebrow">Services</p><h1>Production services built around purposeful motion.</h1></div>
      <div className="service-list">{services.map((service) => <article key={service.id}><div><h2>{service.title}</h2><p>{service.description}</p></div><strong>{service.priceLabel}</strong><Link className="secondary-button" href="/booking">Start Brief</Link></article>)}</div>
    </section>
  );
}
