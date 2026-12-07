"use client";

import Image from "next/image";
import Link from "next/link";
import { primaryNavigation } from "@/constants/navigation";

function FooterIcon({ name }: { name: "phone" | "map" | "clock" | "whatsapp" | "file" }) {
  const paths = {
    phone: <path d="M7.1 3.5 9.2 8 6.8 9.4c1.4 3 3.8 5.4 6.8 6.8l1.4-2.4 4.5 2.1v2.2c0 1-.8 1.9-1.9 1.9C10.1 20 4 13.9 4 6.4c0-1 .8-1.9 1.9-1.9h1.2Z" />,
    map: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    whatsapp: <><path d="M20 11.5a8 8 0 0 1-11.8 7l-4.2 1.1 1.1-4.1A8 8 0 1 1 20 11.5Z" /><path d="M9.2 8.2c.2-.4.4-.4.7-.4h.4l.8 1.9c.1.3 0 .5-.1.7l-.6.7c.8 1.6 1.9 2.7 3.5 3.4l.7-.8c.2-.2.4-.2.7-.1l1.8.8c.3.1.4.3.4.6 0 .9-.7 1.7-1.6 1.9-1.1.2-2.9-.2-4.9-2-2.4-2.1-3-4.3-2.6-5.4.2-.5.4-.9.8-1.3Z" /></>,
    file: <><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v5h5M10 13h5M10 17h5" /></>,
  };

  return (
    <svg
      aria-hidden="true"
      className="icon"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer" aria-label="Footer">
      <div className="footer-top">
        <div className="site-container footer-top-inner">
          <div className="footer-brand">
            <Image src="/brand/jrl-logo.png" alt="" width={120} height={84} className="footer-logo" />
            <span className="footer-brand-copy">Janaki Reference Laboratory · Janakpur, Nepal</span>
          </div>
          <div className="footer-contact">
            <span className="footer-link"><FooterIcon name="phone" /><span>041-523450</span></span>
            <span className="footer-divider" aria-hidden="true" />
            <span className="footer-link"><FooterIcon name="whatsapp" /><span>980-8963310</span></span>
            <span className="footer-divider" aria-hidden="true" />
            <span className="footer-link"><FooterIcon name="clock" /><span>Open daily · 7:00 AM–6:30 PM</span></span>
          </div>
        </div>
      </div>

      <div className="footer-main">
        <div className="site-container footer-main-inner">
          <div className="footer-col footer-brand-col">
            <strong className="footer-col-title">Janaki Reference Laboratory</strong>
            <p className="footer-col-text">
              ISO-certified diagnostic center delivering accurate pathology testing,
              home collection, and secure digital reports across Janakpur, Nepal.
            </p>
            <div className="footer-social">
              <a href="https://wa.me/9779808963310" className="footer-social-link" target="_blank" rel="noreferrer" aria-label="WhatsApp">
                <FooterIcon name="whatsapp" />
              </a>
              <a href="https://maps.google.com/?q=Janakpur+Zonal+Hospital+Janakpur+Nepal" className="footer-social-link" target="_blank" rel="noreferrer" aria-label="Location">
                <FooterIcon name="map" />
              </a>
            </div>
          </div>

          <div className="footer-col footer-nav-col">
            <strong className="footer-col-title">Quick links</strong>
            <nav className="footer-nav" aria-label="Footer navigation">
              {primaryNavigation.map((item) => (
                <Link key={item.href} href={item.href} className="footer-nav-link">
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="footer-col footer-services-col">
            <strong className="footer-col-title">Services</strong>
            <nav className="footer-nav" aria-label="Footer services">
              <a href="/tests" className="footer-nav-link">Tests &amp; health packages</a>
              <a href="/home-collection" className="footer-nav-link">Home sample collection</a>
              <a href="/reports" className="footer-nav-link">View reports online</a>
              <a href="/appointments" className="footer-nav-link">Book a test</a>
            </nav>
          </div>

          <div className="footer-col footer-contact-col">
            <strong className="footer-col-title">Contact us</strong>
            <address className="footer-address" style={{ fontStyle: "normal" }}>
              <FooterIcon name="map" />
              <span>First Floor, opposite Janakpur Zonal Hospital, Janakpur, Nepal</span>
            </address>
            <p className="footer-contact-text">
              <FooterIcon name="phone" />
              <span>041-523450 · 980-8963310</span>
            </p>
            <p className="footer-contact-text">
              <FooterIcon name="clock" />
              <span>Open daily · 7:00 AM–6:30 PM</span>
            </p>
          </div>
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
        </div>
      </div>
    </footer>
  );
}
