import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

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

export default function HomeCollectionPage() {
  return (
    <>
      <SiteHeader />
      <section className="hc-hero" aria-labelledby="hc-title">
        <div className="hc-hero-inner">
          <span className="section-eyebrow">Home Collection</span>
          <span className="section-decor" aria-hidden="true" />
          <h1 id="hc-title">Sample collection at your doorstep</h1>
          <p className="hc-lead">
            Professional phlebotomist visits your home to collect samples safely and comfortably.
          </p>
        </div>
      </section>

      <section className="hc-body" aria-label="Home collection">
        <div className="hc-body-inner">
          <div className="hc-layout">
            <div className="hc-info">
              <div className="hc-benefits" role="list">
                <article className="hc-benefit-card" role="listitem">
                  <span className="hc-benefit-icon"><HomeCollectionIcon name="home" /></span>
                  <div className="hc-benefit-copy">
                    <h3 className="hc-benefit-title">No travel needed</h3>
                    <p className="hc-benefit-text">We come to your home at your preferred time.</p>
                  </div>
                </article>
                <article className="hc-benefit-card" role="listitem">
                  <span className="hc-benefit-icon"><HomeCollectionIcon name="check" /></span>
                  <div className="hc-benefit-copy">
                    <h3 className="hc-benefit-title">Safe &amp; hygienic</h3>
                    <p className="hc-benefit-text">Sterile kits and trained phlebotomists every time.</p>
                  </div>
                </article>
                <article className="hc-benefit-card" role="listitem">
                  <span className="hc-benefit-icon"><HomeCollectionIcon name="file" /></span>
                  <div className="hc-benefit-copy">
                    <h3 className="hc-benefit-title">Digital reports</h3>
                    <p className="hc-benefit-text">Secure online access once samples are processed.</p>
                  </div>
                </article>
              </div>

              <div className="hc-process-wrap">
                <div className="hc-section-heading">
                  <span className="section-eyebrow">How it works</span>
                  <span className="section-decor" aria-hidden="true" />
                  <h2 className="hc-section-title">Three simple steps</h2>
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
                <h3 className="hc-contact-title">Questions?</h3>
                <p className="hc-contact-text">Call or WhatsApp us to schedule your home collection.</p>
                <div className="hc-contact-actions">
                  <a href="tel:+97741523450" className="hc-contact-btn hc-contact-btn-primary">Call 041-523450</a>
                  <a href="https://wa.me/9779808963310" className="hc-contact-btn hc-contact-btn-secondary" target="_blank" rel="noreferrer">WhatsApp · 980-8963310</a>
                </div>
              </div>
            </div>

            <div className="hc-form-wrap">
              <form className="hc-form" action="/api/home-collection" method="post" role="form">
                <div className="hc-form-heading">
                  <span className="section-eyebrow">Book online</span>
                  <span className="section-decor" aria-hidden="true" />
                  <h2 className="hc-form-title">Request home collection</h2>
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
                  <div className="hc-form-field hc-form-field-full">
                    <label htmlFor="hc-date" className="hc-form-label">Preferred date</label>
                    <input id="hc-date" name="date" type="date" required />
                  </div>
                  <div className="hc-form-field hc-form-field-full">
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
                    <label htmlFor="hc-tests" className="hc-form-label">Tests or package</label>
                    <input id="hc-tests" name="tests" type="text" placeholder="e.g. Full Body Checkup, CBC, Thyroid" />
                  </div>
                </div>

                <div className="hc-form-actions">
                  <button type="submit" className="hc-form-submit">Request home collection</button>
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
