import { BudgetRange, ProjectType } from "@prisma/client";
import { z } from "zod";

const requiredText = (label: string, min = 2) =>
  z.string().trim().min(min, `${label} is required`);

export const contactSchema = z.object({
  name: requiredText("Name"),
  email: z.string().trim().email("Enter a valid email address"),
  phone: z.string().trim().optional(),
  company: z.string().trim().optional(),
  message: requiredText("Message", 10)
});

export const bookingSchema = z.object({
  name: requiredText("Name"),
  email: z.string().trim().email("Enter a valid email address"),
  phone: requiredText("Phone"),
  company: z.string().trim().optional(),
  projectType: z.nativeEnum(ProjectType),
  budget: z.nativeEnum(BudgetRange),
  preferredDate: z.coerce.date().refine((date) => date >= new Date(new Date().toDateString()), {
    message: "Select today or a future date"
  }),
  projectBrief: requiredText("Project brief", 20)
});

export const portfolioSchema = z.object({
  title: requiredText("Title"),
  slug: requiredText("Slug").regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use a URL-safe slug"),
  category: requiredText("Category"),
  client: requiredText("Client"),
  description: requiredText("Description", 20),
  imageUrl: z.string().trim().url("Enter a valid image URL"),
  videoUrl: z.string().trim().url("Enter a valid video URL").optional().or(z.literal("")),
  featured: z.coerce.boolean().default(false)
});

export const testimonialSchema = z.object({
  name: requiredText("Name"),
  role: requiredText("Role"),
  company: requiredText("Company"),
  quote: requiredText("Quote", 20),
  published: z.coerce.boolean().default(true)
});

export const serviceSchema = z.object({
  title: requiredText("Title"),
  slug: requiredText("Slug").regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use a URL-safe slug"),
  summary: requiredText("Summary", 20),
  description: requiredText("Description", 30),
  priceLabel: requiredText("Price label"),
  sortOrder: z.coerce.number().int().min(0),
  active: z.coerce.boolean().default(true)
});
