import type { Metadata, Viewport } from "next";
import "@/app/globals.css";
import "@/features/home/components/diagnostic-hero.css";
import "@/features/home/components/popular-packages.css";
import "@/features/home/components/most-booked-tests.css";
import "@/features/home/components/patient-testimonials.css";
import "@/features/home/components/lifestyle-screening.css";
import "@/components/details/item-details.css";
import "@/components/booking/appointment-booking.css";

export const metadata: Metadata = {
  title: {
    default: "Janaki Reference Laboratory",
    template: "%s | Janaki Reference Laboratory",
  },
  description: "ISO-certified diagnostic center in Janakpur, Nepal.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children, modal }: Readonly<{ children: React.ReactNode; modal: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}{modal}</body>
    </html>
  );
}
