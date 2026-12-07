import type { Metadata } from "next";
import "@/app/globals.css";
import "@/features/home/components/diagnostic-hero.css";
import "@/features/home/components/test-finder.css";
import "@/features/home/components/popular-packages.css";
import "@/features/home/components/most-booked-tests.css";

export const metadata: Metadata = {
  title: {
    default: "Janaki Reference Laboratory",
    template: "%s | Janaki Reference Laboratory",
  },
  description: "ISO-certified diagnostic center in Janakpur, Nepal.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
