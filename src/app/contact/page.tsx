import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import Link from "next/link";

function ContactIcon({ name }: { name: "map" | "phone" | "email" | "clock" }) {
  const paths = {
    map: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    phone: <path d="M7.1 3.5 9.2 8 6.8 9.4c1.4 3 3.8 5.4 6.8 6.8l1.4-2.4 4.5 2.1v2.2c0 1-.8 1.9-1.9 1.9C10.1 20 4 13.9 4 6.4c0-1 .8-1.9 1.9-1.9h1.2Z" />,
    email: <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2Zm0 0l2.5 3-2.5 3.3V8zM18 14l-2.5-3 2.5-3.3V16z" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  };

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <section className="contact-hero" aria-labelledby="contact-title">
        <div className="contact-hero-grid" aria-hidden="true" />
        <div className="contact-hero-signal" aria-hidden="true">
          <svg viewBox="0 0 1200 250" preserveAspectRatio="none">
            <path d="M-20 170C150 170 185 135 305 135c120 0 130 55 250 55 108 0 126-110 234-110 100 0 128 73 220 73 72 0 111-25 211-25" />
            <path d="M-20 185C160 185 195 150 315 150c120 0 140 55 250 55 108 0 126-110 234-110 100 0 128 73 220 73 72 0 111-25 211-25" />
          </svg>
        </div>
        <div className="contact-hero-inner">
          <nav className="contact-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span><span>Contact</span>
          </nav>
          <div className="contact-hero-copy">
            <span className="contact-hero-kicker"><i aria-hidden="true" /> JRL care desk</span>
            <h1 id="contact-title">Contact <em>JRL.</em></h1>
          </div>
        </div>
      </section>

      <section className="contact-body" aria-label="Contact information">
        <div className="contact-body-inner">
          <div className="contact-layout">
            <div className="contact-info-grid" role="list">
              <article className="contact-info-card" role="listitem">
                <div className="contact-info-icon">
                  <ContactIcon name="map" />
                </div>
                <div className="contact-info-copy">
                  <h3 className="contact-info-title">Visit us</h3>
                  <p className="contact-info-text">
                    First Floor, opposite Janakpur Zonal Hospital<br />
                    Janakpur, Nepal
                  </p>
                </div>
              </article>

              <article className="contact-info-card" role="listitem">
                <div className="contact-info-icon">
                  <ContactIcon name="phone" />
                </div>
                <div className="contact-info-copy">
                  <h3 className="contact-info-title">Call us</h3>
                  <p className="contact-info-text">
                    <a href="tel:+97741523450" className="contact-info-link">041-523450</a><br />
                    <a href="https://wa.me/9779808963310" className="contact-info-link" target="_blank" rel="noreferrer">
                      WhatsApp · 980-8963310
                    </a>
                  </p>
                </div>
              </article>

              <article className="contact-info-card" role="listitem">
                <div className="contact-info-icon">
                  <ContactIcon name="email" />
                </div>
                <div className="contact-info-copy">
                  <h3 className="contact-info-title">Email us</h3>
                  <p className="contact-info-text">
                    <a href="mailto:janakireferencelaboratory@gmail.com" className="contact-info-link">
                      janakireferencelaboratory@gmail.com
                    </a>
                  </p>
                </div>
              </article>

              <article className="contact-info-card" role="listitem">
                <div className="contact-info-icon">
                  <ContactIcon name="clock" />
                </div>
                <div className="contact-info-copy">
                  <h3 className="contact-info-title">Opening hours</h3>
                  <p className="contact-info-text">
                    Open daily · 7:00 AM–6:30 PM<br />
                    Including public holidays
                  </p>
                </div>
              </article>
            </div>

            <div className="contact-form-wrap">
              <form className="contact-form" action="/api/contact" method="post" role="form">
                <div className="form-heading">
                  <span className="section-eyebrow">Send us a message</span>
                  <h2 className="form-title">Message our team</h2>
                </div>

                <div className="form-grid">
                  <div className="form-field">
                    <label htmlFor="name" className="form-label">Full name</label>
                    <input id="name" name="name" type="text" required placeholder="Your name" />
                  </div>
                  <div className="form-field">
                    <label htmlFor="email" className="form-label">Email address</label>
                    <input id="email" name="email" type="email" required placeholder="you@example.com" />
                  </div>
                  <div className="form-field full-width">
                    <label htmlFor="phone" className="form-label">Phone number</label>
                    <input id="phone" name="phone" type="tel" placeholder="+977 98xxxxxxxx" />
                  </div>
                <div className="form-field full-width">
                  <label htmlFor="message" className="form-label">Message</label>
                  <textarea id="message" name="message" rows={5} required placeholder="How can we help you?"></textarea>
                </div>
                </div>

                <div className="form-actions">
                  <button type="submit" className="form-submit">Send message</button>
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
