import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { DiagnosticHero } from "@/features/home/components/diagnostic-hero";
import { TestFinder } from "@/features/home/components/test-finder";
import { PopularPackages } from "@/features/home/components/popular-packages";
import { MostBookedTests } from "@/features/home/components/most-booked-tests";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <DiagnosticHero />
        <TestFinder />
        <PopularPackages />
        <MostBookedTests />
      </main>
      <SiteFooter />
    </>
  );
}
