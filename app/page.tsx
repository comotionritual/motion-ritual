import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clapperboard, Megaphone, MonitorPlay, WandSparkles } from "lucide-react";
import { prisma } from "@/lib/prisma";

export const revalidate = 0;
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [services, testimonials] = await Promise.all([
    prisma.service.findMany({ where: { active: true }, orderBy: { sortOrder: "asc" }, take: 4 }),
    prisma.testimonial.findMany({ where: { published: true }, orderBy: { createdAt: "desc" }, take: 3 })
  ]);
  const icons = [Megaphone, Clapperboard, MonitorPlay, WandSparkles];
  return (
    <>
      <section className="hero">
        <Image src="/brand/motion-ritual-hero.png" alt="Motion Ritual cinematic brand banner" fill priority sizes="100vw" />
        <div className="hero-inner">
          <div className="hero-content">
            <p className="eyebrow">Cinematic brand production</p>
            <h1>Every frame has purpose.</h1>
            <p>Motion Ritual creates premium brand films, commercial ads, launch visuals, and promotional content for brands that need to look unmistakably intentional.</p>
            <div className="button-row"><Link className="primary-button" href="/booking">Book a Project <ArrowRight size={18} /></Link><Link className="secondary-button" href="/portfolio">View Work</Link></div>
            <div className="hero-stats" aria-label="Motion Ritual specialties">
              <span>Brand Films</span>
              <span>Commercial Ads</span>
              <span>Creative Direction</span>
            </div>
          </div>
          <div className="hero-badge" aria-hidden="true">
            <Image src="/brand/motion-ritual-logo.png" alt="" width={220} height={220} priority />
          </div>
        </div>
      </section>
      <section className="section grid-section">
        <div><p className="eyebrow">Services</p><h2>Commercial craft with a clear reason to exist.</h2></div>
        <div className="card-grid">{services.map((service, index) => { const Icon = icons[index % icons.length]; return <Link className="service-card" href="/services" key={service.id}><Icon size={26} /><h3>{service.title}</h3><p>{service.summary}</p></Link>; })}</div>
      </section>
      {testimonials.length > 0 && <section className="section quote-grid">{testimonials.map((item) => <blockquote key={item.id}>&quot;{item.quote}&quot;<cite>{item.name}, {item.company}</cite></blockquote>)}</section>}
    </>
  );
}
