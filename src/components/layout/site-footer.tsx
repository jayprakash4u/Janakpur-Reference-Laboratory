"use client";

import Link from "next/link";

function FooterIcon({ name }: { name: "arrow" | "clock" | "email" | "facebook" | "map" | "phone" | "whatsapp" }) {
  const paths = {
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    email: <><rect x="3" y="5" width="18" height="14" rx="1.5" /><path d="m4 7 8 6 8-6" /></>,
    facebook: <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.6 1.6-1.6h1.7V3.8c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2V10H7.5v3h2.7v8h3.3Z" fill="currentColor" stroke="none" />,
    map: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    phone: <path d="M7.1 3.5 9.2 8 6.8 9.4c1.4 3 3.8 5.4 6.8 6.8l1.4-2.4 4.5 2.1v2.2c0 1-.8 1.9-1.9 1.9C10.1 20 4 13.9 4 6.4c0-1 .8-1.9 1.9-1.9h1.2Z" />,
    whatsapp: <><path d="M20 11.5a8 8 0 0 1-11.8 7l-4.2 1.1 1.1-4.1A8 8 0 1 1 20 11.5Z" /><path d="M9.2 8.2c.2-.4.4-.4.7-.4h.4l.8 1.9c.1.3 0 .5-.1.7l-.6.7c.8 1.6 1.9 2.7 3.5 3.4l.7-.8c.2-.2.4-.2.7-.1l1.8.8c.3.1.4.3.4.6 0 .9-.7 1.7-1.6 1.9-1.1.2-2.9-.2-4.9-2-2.4-2.1-3-4.3-2.6-5.4.2-.5.4-.9.8-1.3Z" /></>,
  };

  return (
    <svg aria-hidden="true" className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}

const helpLinks = [
  { label: "Book a test", href: "/tests" },
  { label: "Health packages", href: "/packages" },
  { label: "Home collection", href: "/home-collection" },
  { label: "Report access help", href: "/contact" },
];

const popularLinks = [
  { label: "Home", href: "/" },
  { label: "About JRL", href: "/about" },
  { label: "Our services", href: "/services" },
  { label: "Laboratory tests", href: "/tests" },
  { label: "Contact us", href: "/contact" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer" aria-label="Footer">
      <div className="footer-main">
        <div className="site-container footer-main-inner">
          <section className="footer-col">
            <h2 className="footer-col-title">How we can help</h2>
            <nav className="footer-nav" aria-label="Patient services">
              {helpLinks.map((item) => (
                <Link key={item.label} href={item.href} className="footer-nav-link">
                  <FooterIcon name="arrow" />
                  <span>{item.label}</span>
                </Link>
              ))}
            </nav>
          </section>

          <section className="footer-col">
            <h2 className="footer-col-title">Popular links</h2>
            <nav className="footer-nav" aria-label="Popular links">
              {popularLinks.map((item) => (
                <Link key={item.label} href={item.href} className="footer-nav-link">
                  <FooterIcon name="arrow" />
                  <span>{item.label}</span>
                </Link>
              ))}
            </nav>
          </section>

          <section className="footer-col footer-contact-col">
            <h2 className="footer-col-title">Get in touch</h2>
            <address className="footer-contact-list">
              <a className="footer-contact-item" href="https://maps.google.com/?q=Janakpur+Zonal+Hospital+Janakpur+Nepal" target="_blank" rel="noreferrer">
                <FooterIcon name="map" />
                <span>First Floor, opposite Janakpur Zonal Hospital, Janakpur, Nepal</span>
              </a>
              <a className="footer-contact-item" href="mailto:janakireferencelaboratory@gmail.com">
                <FooterIcon name="email" />
                <span>janakireferencelaboratory@gmail.com</span>
              </a>
              <span className="footer-contact-item">
                <FooterIcon name="phone" />
                <span>
                  <a href="tel:+97741523450">041-523450</a>,{" "}
                  <a href="tel:+9779808963310">+977 980-8963310</a>
                </span>
              </span>
              <span className="footer-contact-item">
                <FooterIcon name="clock" />
                <span>Open daily · 7:00 AM–6:30 PM</span>
              </span>
            </address>
          </section>

          <section className="footer-col footer-connect-col">
            <h2 className="footer-col-title">Stay connected</h2>
            <p className="footer-col-text">Reach our team or find the laboratory.</p>
            <div className="footer-social">
              <a href="https://wa.me/9779808963310" className="footer-social-link" target="_blank" rel="noreferrer" aria-label="Contact JRL on WhatsApp">
                <FooterIcon name="whatsapp" />
              </a>
              <a href="https://maps.google.com/?q=Janakpur+Zonal+Hospital+Janakpur+Nepal" className="footer-social-link" target="_blank" rel="noreferrer" aria-label="Find JRL on the map">
                <FooterIcon name="map" />
              </a>
              <a href="https://www.facebook.com/janakireflab" className="footer-social-link" target="_blank" rel="noreferrer" aria-label="Visit JRL on Facebook">
                <FooterIcon name="facebook" />
              </a>
            </div>
          </section>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="site-container footer-bottom-inner">
          <p className="footer-copyright">
            &copy; {new Date().getFullYear()} Janaki Reference Laboratory. All rights reserved.
          </p>
          <div className="footer-bottom-links">
            <Link href="/about" className="footer-bottom-link">About JRL</Link>
            <Link href="/contact" className="footer-bottom-link">Contact</Link>
          </div>
          <button
            type="button"
            className="footer-back-to-top"
            aria-label="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
          >
            ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
