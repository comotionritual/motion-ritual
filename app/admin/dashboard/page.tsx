import { redirect } from "next/navigation";
import { AdminDashboard } from "@/components/AdminDashboard";
import { budgetLabels, formatDate, projectTypeLabels } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export const revalidate = 0;
export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  if (!(await requireAdmin())) redirect("/admin/login");
  const [contacts, bookings, portfolio, testimonials, services, counts] = await Promise.all([
    prisma.contactSubmission.findMany({ orderBy: { createdAt: "desc" }, take: 25 }),
    prisma.bookingRequest.findMany({ orderBy: { createdAt: "desc" }, take: 25 }),
    prisma.portfolioItem.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.testimonial.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.service.findMany({ orderBy: { sortOrder: "asc" } }),
    Promise.all([
      prisma.contactSubmission.count(),
      prisma.bookingRequest.count(),
      prisma.portfolioItem.count(),
      prisma.testimonial.count(),
      prisma.service.count()
    ])
  ]);
  return (
    <AdminDashboard
      stats={{ contacts: counts[0], bookings: counts[1], portfolio: counts[2], testimonials: counts[3], services: counts[4] }}
      contacts={contacts.map((item) => ({ ...item, createdAt: formatDate(item.createdAt) }))}
      bookings={bookings.map((item) => ({ ...item, projectType: projectTypeLabels[item.projectType], budget: budgetLabels[item.budget], preferredDate: formatDate(item.preferredDate) }))}
      initialPortfolio={portfolio}
      initialTestimonials={testimonials}
      initialServices={services}
    />
  );
}
