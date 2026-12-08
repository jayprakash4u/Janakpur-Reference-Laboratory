import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "About JRL",
  description: "Learn about Janaki Reference Laboratory, its diagnostic services, standards, and patient-focused care in Janakpur.",
};

function AboutFeatureIcon({ name }: { name: "standards" | "access" }) {
  const paths = {
    standards: <><path d="M12 3 19 6v5c0 4.5-2.8 7.8-7 10-4.2-2.2-7-5.5-7-10V6l7-3Z" /><path d="m9 12 2 2 4-4" /></>,
    access: <><path d="M3 11 12 4l9 7" /><path d="M5.5 10v10h13V10M9 20v-6h6v6" /></>,
  };

  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

const reasons = [
  {
    icon: "standards",
    title: "Quality you can trust",
    description: "Category “A” recognition by the Government of Nepal and ISO 15189:2022 accreditation.",
  },
  {
    icon: "access",
    title: "Care made accessible",
    description: "Laboratory tests, health packages, home collection, and online report access.",
  },
] as const;

const teamMembers = [
  { name: "Demo Member 01", role: "Laboratory Services" },
  { name: "Demo Member 02", role: "Quality & Operations" },
  { name: "Demo Member 03", role: "Home Collection" },
  { name: "Demo Member 04", role: "Patient Support" },
];

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className={styles.hero} aria-labelledby="about-title">
          <div className={styles.heroGrid} aria-hidden="true" />
          <div className={styles.heroInner}>
            <nav className={styles.breadcrumb} aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>About JRL</span>
            </nav>
            <span className={styles.kicker}>Company profile</span>
            <h1 id="about-title">About <em>JRL.</em></h1>
          </div>
        </section>

        <section className={styles.profile} aria-labelledby="profile-title">
          <div className={styles.profileInner}>
            <figure className={styles.imageFrame}>
              <Image
                src="/images/jrl-hero-lab.png"
                alt="Diagnostic laboratory equipment at Janaki Reference Laboratory"
                fill
                sizes="(max-width: 800px) 100vw, 50vw"
                priority
              />
              <figcaption>Janaki Reference Laboratory · Janakpur, Nepal</figcaption>
            </figure>

            <div className={styles.profileCopy}>
              <span className={styles.eyebrow}>About us</span>
              <h2 id="profile-title">Trusted diagnostics, close to home.</h2>
              <p>
                Janaki Reference Laboratory (JRL) serves patients and healthcare professionals
                in Janakpur and surrounding communities with laboratory testing and diagnostic
                services.
              </p>
              <p>
                Located opposite Janakpur Zonal Hospital, we make local access to diagnostic
                testing straightforward, with clear information and helpful support for patients
                throughout their visit.
              </p>
              <p>
                Recognized as a Category “A” laboratory by the Government of Nepal and accredited
                to ISO 15189:2022, JRL is committed to dependable processes, clear results, and
                respectful patient care.
              </p>
              <div className={styles.standards} aria-label="Laboratory standards">
                <div>
                  <strong>Category “A”</strong>
                  <span>Government of Nepal</span>
                </div>
                <div>
                  <strong>ISO 15189:2022</strong>
                  <span>Accredited laboratory</span>
                </div>
              </div>
            </div>
          </div>
          <p className={styles.profileDescription}>
            Alongside in-laboratory testing, JRL offers health packages, home sample collection,
            and access to available reports online. These services give patients convenient ways
            to connect with the laboratory, while our team remains available to answer questions
            and help them find the information they need.
          </p>
        </section>

        <section className={styles.whySection} aria-labelledby="why-title">
          <div className={styles.whyInner}>
            <figure className={styles.whyVisual}>
              <Image
                className={styles.whyImage}
                src="/images/jrl-hero-home-collection.png"
                alt="A sample collection professional preparing blood sample tubes at home"
                fill
                sizes="(max-width: 800px) 100vw, 45vw"
              />
            </figure>

            <div className={styles.whyCopy}>
              <span className={styles.eyebrow}>Why JRL</span>
              <h2 id="why-title">Why choose JRL?</h2>
              <p className={styles.whyLead}>
                Trusted diagnostic care for patients and families in Janakpur.
              </p>
              <div className={styles.reasons}>
                {reasons.map((reason) => (
                  <article className={styles.reason} key={reason.title}>
                    <span className={styles.reasonIcon}><AboutFeatureIcon name={reason.icon} /></span>
                    <div>
                      <h3>{reason.title}</h3>
                      <p>{reason.description}</p>
                    </div>
                  </article>
                ))}
              </div>
              <p className={styles.whyDescription}>
                From choosing a test to accessing a report, our team aims to make each step clear
                and convenient.
              </p>
              <div className={styles.whyActions}>
                <a className={styles.phoneAction} href="tel:+97741523450">
                  <span>Call us now</span>
                  <strong>041-523450</strong>
                </a>
                <div className={styles.hours}>
                  <span>Open daily</span>
                  <strong>7:00 AM–6:30 PM</strong>
                </div>
                <Link className={styles.contactAction} href="/contact">Contact us</Link>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.team} aria-labelledby="team-title">
          <div className={styles.teamInner}>
            <header className={styles.teamHeader}>
              <div>
                <span className={styles.eyebrow}>Our team</span>
                <h2 id="team-title">The people behind your care.</h2>
              </div>
            </header>

            <div className={styles.teamGrid}>
              {teamMembers.map((member) => (
                <article className={styles.teamCard} key={member.name}>
                  <div className={styles.teamPortrait} aria-hidden="true">
                  </div>
                  <div className={styles.teamCopy}>
                    <h3>{member.name}</h3>
                    <p>{member.role}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
