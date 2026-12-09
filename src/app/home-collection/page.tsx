import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import Link from "next/link";
import { getBookingSelection } from "@/lib/booking-selection";

function HomeCollectionIcon({ name }: { name: "map" | "phone" | "clock" | "check" | "home" | "file" }) {
  const paths = {
    map: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    phone: <path d="M7.1 3.5 9.2 8 6.8 9.4c1.4 3 3.8 5.4 6.8 6.8l1.4-2.4 4.5 2.1v2.2c0 1-.8 1.9-1.9 1.9C10.1 20 4 13.9 4 6.4c0-1 .8-1.9 1.9-1.9h1.2Z" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    check: <polyline points="20 6 9 17 4 12" />,
    home: <><path d="m3 11 9-7 9 7" /><path d="M5.5 10v10h13V10M9 20v-6h6v6" /></>,
    file: <><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v5h5M10 13h5M10 17h5" /></>,
  };

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}

type HomeCollectionPageProps = {
  searchParams: Promise<{ test?: string | string[]; package?: string | string[] }>;
};

export default async function HomeCollectionPage({ searchParams }: HomeCollectionPageProps) {
  const initialSelection = getBookingSelection(await searchParams);
  return (
    <>
      <SiteHeader />
      <section className="hc-hero" aria-labelledby="hc-title">
        <div className="hc-hero-grid" aria-hidden="true" />
        <div className="hc-hero-signal" aria-hidden="true">
          <svg viewBox="0 0 1200 170" preserveAspectRatio="none">
            <path d="M-20 120c170 0 205-28 325-28s130 45 250 45c108 0 126-85 234-85 100 0 128 58 220 58 72 0 111-20 211-20" />
            <path d="M-20 132c180 0 215-28 335-28s140 44 250 44c108 0 126-84 234-84 100 0 128 57 220 57 72 0 111-19 211-19" />
          </svg>
        </div>
        <div className="hc-hero-inner">
          <nav className="hc-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span><span>Home Collection</span>
          </nav>
          <div className="hc-hero-copy">
            <span className="hc-hero-kicker"><i aria-hidden="true" /> JRL doorstep care</span>
            <h1 id="hc-title">Home <em>Collection.</em></h1>
          </div>
        </div>
      </section>

      <section className="hc-body" aria-label="Home collection">
        <div className="hc-body-inner">
          <div className="hc-layout">
            <div className="hc-info">
              <div className="hc-process-wrap">
                <div className="hc-section-heading">
                  <span className="section-eyebrow">How it works</span>
                  <h2 className="hc-section-title">Three simple steps.</h2>
                </div>

                <div className="hc-process-grid" role="list">
                  <article className="hc-process-step" role="listitem">
                    <span className="hc-step-number">01</span>
                    <div className="hc-step-copy">
                      <h3 className="hc-step-title">Book</h3>
                      <p className="hc-step-text">Choose tests and schedule a home visit online or by phone.</p>
                    </div>
                  </article>
                  <article className="hc-process-step" role="listitem">
                    <span className="hc-step-number">02</span>
                    <div className="hc-step-copy">
                      <h3 className="hc-step-title">Collect</h3>
                      <p className="hc-step-text">Our phlebotomist arrives at your home to collect samples.</p>
                    </div>
                  </article>
                  <article className="hc-process-step" role="listitem">
                    <span className="hc-step-number">03</span>
                    <div className="hc-step-copy">
                      <h3 className="hc-step-title">Results</h3>
                      <p className="hc-step-text">Access secure digital reports online within hours.</p>
                    </div>
                  </article>
                </div>
              </div>

              <div className="hc-contact-wrap">
                <span className="hc-contact-icon"><HomeCollectionIcon name="phone" /></span>
                <div><h3 className="hc-contact-title">Need help booking?</h3>
                <p className="hc-contact-text">Call our care team.</p></div>
                <div className="hc-contact-actions">
                  <a href="tel:+97741523450" className="hc-contact-btn">041-523450 <span aria-hidden="true">→</span></a>
                </div>
              </div>
            </div>

            <div className="hc-form-wrap">
              <form className="hc-form" action="/api/home-collection" method="post" role="form">
                <div className="hc-form-heading">
                  <span className="section-eyebrow">Book online</span>
                  <h2 className="hc-form-title">Request home collection</h2>
                  <p>Share your details, then send the request securely to JRL on WhatsApp.</p>
                </div>

                <div className="hc-form-grid">
                  <div className="hc-form-field">
                    <label htmlFor="hc-name" className="hc-form-label">Full name</label>
                    <input id="hc-name" name="name" type="text" required placeholder="Your name" />
                  </div>
                  <div className="hc-form-field">
                    <label htmlFor="hc-phone" className="hc-form-label">Phone number</label>
                    <input id="hc-phone" name="phone" type="tel" required placeholder="+977 98xxxxxxxx" />
                  </div>
                  <div className="hc-form-field">
                    <label htmlFor="hc-email" className="hc-form-label">Email address (optional)</label>
                    <input id="hc-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" />
                  </div>
                  <div className="hc-form-field">
                    <label htmlFor="hc-age" className="hc-form-label">Age</label>
                    <input id="hc-age" name="age" type="number" min="0" max="120" inputMode="numeric" required placeholder="Age" />
                  </div>
                  <div className="hc-form-field">
                    <label htmlFor="hc-gender" className="hc-form-label">Gender</label>
                    <select id="hc-gender" name="gender" required defaultValue="">
                      <option value="" disabled>Select gender</option>
                      <option value="female">Female</option>
                      <option value="male">Male</option>
                      <option value="other">Other</option>
                      <option value="prefer-not-to-say">Prefer not to say</option>
                    </select>
                  </div>
                  <div className="hc-form-field">
                    <label htmlFor="hc-city" className="hc-form-label">City</label>
                    <input id="hc-city" name="city" type="text" required defaultValue="Janakpur" autoComplete="address-level2" />
                  </div>
                  <div className="hc-form-field">
                    <label htmlFor="hc-date" className="hc-form-label">Preferred date</label>
                    <input id="hc-date" name="date" type="date" required />
                  </div>
                  <div className="hc-form-field">
                    <label htmlFor="hc-time" className="hc-form-label">Preferred time</label>
                    <select id="hc-time" name="time" required>
                      <option value="">Select time slot</option>
                      <option value="morning">Morning (7:00 AM – 11:00 AM)</option>
                      <option value="afternoon">Afternoon (12:00 PM – 4:00 PM)</option>
                      <option value="evening">Evening (4:00 PM – 6:30 PM)</option>
                    </select>
                  </div>
                  <div className="hc-form-field hc-form-field-full">
                    <label htmlFor="hc-address" className="hc-form-label">Home address</label>
                    <textarea id="hc-address" name="address" rows={3} required placeholder="Your complete address in Janakpur"></textarea>
                  </div>
                  <div className="hc-form-field hc-form-field-full">
                    <label htmlFor="hc-tests" className="hc-form-label">Tests or package (optional)</label>
                    <input id="hc-tests" name="tests" type="text" defaultValue={initialSelection} placeholder="e.g. Full Body Checkup, CBC, Thyroid" />
                  </div>
                  <div className="hc-form-field hc-form-field-full">
                    <label htmlFor="hc-details" className="hc-form-label">Brief details (optional)</label>
                    <textarea id="hc-details" name="details" rows={3} placeholder="Any relevant notes, preferred contact method, or questions"></textarea>
                  </div>
                </div>

                <div className="hc-form-actions">
                  <button type="submit" className="hc-form-submit">Continue on WhatsApp</button>
                  <small>No online payment required. JRL will confirm the final amount.</small>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
      <SiteFooter />
    </>
  );
}
