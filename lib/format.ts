import { BudgetRange, ProjectType } from "@prisma/client";

export const projectTypeLabels: Record<ProjectType, string> = {
  BRAND_PROMOTION: "Brand Promotion",
  BRAND_FILM: "Brand Film",
  COMMERCIAL_AD: "Commercial Ad",
  CREATIVE_DIRECTION: "Creative Direction",
  EVENT_COVERAGE: "Event Coverage",
  PRODUCT_FILM: "Product Film"
};

export const budgetLabels: Record<BudgetRange, string> = {
  UNDER_2500: "Under $2,500",
  RANGE_2500_5000: "$2,500 - $5,000",
  RANGE_5000_10000: "$5,000 - $10,000",
  RANGE_10000_25000: "$10,000 - $25,000",
  OVER_25000: "$25,000+"
};

export function formatDate(value: Date) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(value);
}
