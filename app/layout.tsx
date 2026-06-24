import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Motion Ritual | Cinematic Brand Films", template: "%s | Motion Ritual" },
  description: site.description,
  openGraph: {
    title: "Motion Ritual",
    description: site.description,
    url: site.url,
    siteName: site.name,
    images: [{ url: "/brand/motion-ritual-hero.png", width: 2048, height: 1024 }],
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
