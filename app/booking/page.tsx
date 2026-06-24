import type { Metadata } from "next";
import { BookingForm } from "@/components/BookingForm";

export const metadata: Metadata = {
  title: "Booking",
  description: "Request a Motion Ritual booking for brand films, commercial ads, brand promotion, and creative production."
};

export default function BookingPage() {
  return <section className="section form-page"><div><p className="eyebrow">Booking</p><h1>Tell us what needs to move.</h1><p>Share the project type, budget range, preferred date, and creative brief. Your request is stored securely and reviewed from the admin dashboard.</p></div><BookingForm /></section>;
}
