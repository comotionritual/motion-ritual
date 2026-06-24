import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const revalidate = 0;
export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Portfolio",
  description: "View Motion Ritual portfolio work across brand films, ads, promotional campaigns, and creative production."
};

export default async function PortfolioPage() {
  const items = await prisma.portfolioItem.findMany({ orderBy: [{ featured: "desc" }, { createdAt: "desc" }] });
  return (
    <section className="section">
      <div className="section-heading"><div><p className="eyebrow">Portfolio</p><h1>Selected work shaped for brand momentum.</h1></div><Link className="primary-button" href="/booking">Commission Work</Link></div>
      <div className="portfolio-grid wide">{items.map((item) => <article className="portfolio-card" key={item.id}><Image src={item.imageUrl} alt={item.title} width={780} height={520} sizes="(max-width: 900px) 100vw, 50vw" /><span>{item.category}</span><h2>{item.title}</h2><p>{item.client}</p><p>{item.description}</p>{item.videoUrl && <a className="text-link" href={item.videoUrl} target="_blank" rel="noreferrer">Watch film</a>}</article>)}</div>
      {items.length === 0 && <p className="empty-state">Portfolio items added in the admin dashboard will appear here immediately.</p>}
    </section>
  );
}
