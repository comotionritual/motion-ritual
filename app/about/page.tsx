import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "Meet Motion Ritual, a cinematic production studio creating purposeful brand films, ads, and campaigns."
};

export default function AboutPage() {
  return (
    <section className="section split-page">
      <div>
        <p className="eyebrow">About</p>
        <h1>A production ritual for brands that care how they are remembered.</h1>
        <p>Motion Ritual is a cinematic production studio focused on brand promotion, commercial ads, brand films, and creative direction. The work is built around a simple standard: every frame should have a job, a feeling, and a reason to stay in the edit.</p>
        <p>We support founders, marketing teams, and creative leads through concept development, production planning, direction, editing, sound, and delivery for the platforms where the story needs to perform.</p>
        <Link className="primary-button" href="/booking">Plan a Shoot</Link>
      </div>
      <div className="about-logo-frame">
        <Image src="/brand/motion-ritual-logo.png" alt="Motion Ritual monogram" width={520} height={520} priority />
      </div>
    </section>
  );
}
