import Link from "next/link";
import { Mail, Instagram } from "lucide-react";
import { navItems, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-copy">
          <p className="footer-brand">Motion Ritual</p>
          <p>{site.tagline}. Cinematic production for brands with intention.</p>
        </div>
        <nav className="footer-nav" aria-label="Footer navigation">
          {navItems.map((item) => (
            <Link href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="footer-contact">
          <a href={`mailto:${site.email}`}><Mail size={18} />{site.email}</a>
          <a href={site.instagram} target="_blank" rel="noreferrer"><Instagram size={18} />Instagram</a>
        </div>
      </div>
    </footer>
  );
}
