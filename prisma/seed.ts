import { existsSync, readFileSync } from "node:fs";
import { PrismaClient } from "@prisma/client";

for (const file of [".env.local", ".env"]) {
  if (!existsSync(file)) continue;
  for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
    const match = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (!match || process.env[match[1]]) continue;
    process.env[match[1]] = match[2].replace(/^"|"$/g, "");
  }
}

const prisma = new PrismaClient();

async function main() {
  await prisma.service.upsert({
    where: { slug: "brand-promotion" },
    update: {},
    create: {
      title: "Brand Promotion",
      slug: "brand-promotion",
      summary: "Campaign films built to sharpen brand recall and move audiences to act.",
      description: "Motion Ritual develops high-impact launch, awareness, and conversion films for brands that need premium cinematic presence across social, web, and paid media.",
      priceLabel: "Custom quote",
      sortOrder: 1
    }
  });
  await prisma.service.upsert({
    where: { slug: "brand-films" },
    update: {},
    create: {
      title: "Brand Films",
      slug: "brand-films",
      summary: "Story-led films that translate identity, craft, and ambition into memorable visuals.",
      description: "From concept through final grade, we shape brand narratives with cinematic direction, disciplined production, and purposeful post-production.",
      priceLabel: "From $5,000",
      sortOrder: 2
    }
  });
  await prisma.service.upsert({
    where: { slug: "commercial-ads" },
    update: {},
    create: {
      title: "Commercial Ads",
      slug: "commercial-ads",
      summary: "Product and service commercials designed for performance without losing taste.",
      description: "We produce polished ad spots for digital campaigns, broadcast placements, launch pages, and paid social, balancing clarity with premium visual energy.",
      priceLabel: "From $3,500",
      sortOrder: 3
    }
  });
  await prisma.service.upsert({
    where: { slug: "creative-direction-production" },
    update: {},
    create: {
      title: "Creative Direction & Production",
      slug: "creative-direction-production",
      summary: "A complete production partner for concepts, shoots, edits, and delivery.",
      description: "Motion Ritual supports brands from visual strategy and treatment development to production management, shoot direction, editing, sound, and color.",
      priceLabel: "Custom quote",
      sortOrder: 4
    }
  });
}

main()
  .finally(async () => {
    await prisma.$disconnect();
  });
