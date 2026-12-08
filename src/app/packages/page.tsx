import Link from "next/link";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { PackageCatalogue } from "./package-catalogue";
import styles from "./page.module.css";

export default function PackagesPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className={styles.hero} aria-labelledby="packages-title">
          <div className={styles.heroGrid} aria-hidden="true" />
          <div className={styles.heroSignal} aria-hidden="true"><svg viewBox="0 0 1200 170" preserveAspectRatio="none"><path d="M-20 120c170 0 205-28 325-28s130 45 250 45c108 0 126-85 234-85 100 0 128 58 220 58 72 0 111-20 211-20" /><path d="M-20 132c180 0 215-28 335-28s140 44 250 44c108 0 126-84 234-84 100 0 128 57 220 57 72 0 111-19 211-19" /></svg></div>
          <div className={styles.heroInner}>
            <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span>Health Packages</span></nav>
            <div className={styles.heroCopy}><span className={styles.kicker}><i aria-hidden="true" /> JRL preventive care</span><h1 id="packages-title">Health <em>Packages.</em></h1></div>
          </div>
        </section>

        <section className={styles.catalogue} aria-label="Health packages">
          <div className={styles.container}>
            <PackageCatalogue />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
