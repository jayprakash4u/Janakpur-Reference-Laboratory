import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { DiagnosticHero } from "@/features/home/components/diagnostic-hero";
import { PopularPackages } from "@/features/home/components/popular-packages";
import { MostBookedTests } from "@/features/home/components/most-booked-tests";
import { PatientTestimonials } from "@/features/home/components/patient-testimonials";
import { LifestyleScreening } from "@/features/home/components/lifestyle-screening";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <DiagnosticHero />
        <PopularPackages />
        <MostBookedTests />
        <LifestyleScreening />
        <PatientTestimonials />
      </main>
      <SiteFooter />
    </>
  );
}
