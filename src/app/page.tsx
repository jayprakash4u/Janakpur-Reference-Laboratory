import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { DiagnosticHero } from "@/features/home/components/diagnostic-hero";
import { PopularPackages } from "@/features/home/components/popular-packages";
import { MostBookedTests } from "@/features/home/components/most-booked-tests";
import { LifestyleScreening } from "@/features/home/components/lifestyle-screening";
import { AppointmentContact } from "@/features/home/components/appointment-contact";
import { connection } from "next/server";
import { initialAdminData } from "@/app/admin/admin-data";
import { getAdminData } from "@/lib/admin-store";

export default async function HomePage() {
  await connection();
  let adminData = initialAdminData;
  try {
    adminData = await getAdminData();
  } catch (error) {
    console.error("Could not load homepage catalogue settings.", error);
  }
  const homepageTests = adminData.tests.filter((test) => test.showOnHome);
  const homepagePackages = adminData.packages.filter(
    (healthPackage) => healthPackage.showOnHome,
  );

  return (
    <>
      <SiteHeader />
      <main>
        <DiagnosticHero />
        <PopularPackages packages={homepagePackages} />
        <MostBookedTests tests={homepageTests} />
        <LifestyleScreening />
        <AppointmentContact />
      </main>
      <SiteFooter />
    </>
  );
}
