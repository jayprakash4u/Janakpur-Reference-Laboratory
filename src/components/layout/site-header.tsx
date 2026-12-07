"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { languages, primaryNavigation } from "@/constants/navigation";

function Icon({ name }: { name: "calendar" | "clock" | "file" | "map" | "menu" | "phone" | "search" | "whatsapp" | "x" }) {
  const paths = {
    phone: <path d="M7.1 3.5 9.2 8 6.8 9.4c1.4 3 3.8 5.4 6.8 6.8l1.4-2.4 4.5 2.1v2.2c0 1-.8 1.9-1.9 1.9C10.1 20 4 13.9 4 6.4c0-1 .8-1.9 1.9-1.9h1.2Z" />,
    map: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    x: <path d="m6 6 12 12M18 6 6 18" />,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    file: <><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v5h5M10 13h5M10 17h5" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
    whatsapp: <><path d="M20 11.5a8 8 0 0 1-11.8 7l-4.2 1.1 1.1-4.1A8 8 0 1 1 20 11.5Z" /><path d="M9.2 8.2c.2-.4.4-.4.7-.4h.4l.8 1.9c.1.3 0 .5-.1.7l-.6.7c.8 1.6 1.9 2.7 3.5 3.4l.7-.8c.2-.2.4-.2.7-.1l1.8.8c.3.1.4.3.4.6 0 .9-.7 1.7-1.6 1.9-1.1.2-2.9-.2-4.9-2-2.4-2.1-3-4.3-2.6-5.4.2-.5.4-.9.8-1.3Z" /></>,
  };

  return <svg aria-hidden="true" className="icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="utility-bar">
        <div className="site-container utility-inner">
          <div className="utility-group">
            <a href="tel:+97741523450" className="utility-link"><Icon name="phone" /><span>041-523450</span></a>
            <span className="utility-divider" aria-hidden="true" />
            <a href="https://maps.google.com/?q=Janakpur+Zonal+Hospital+Janakpur+Nepal" className="utility-link utility-address" target="_blank" rel="noreferrer"><Icon name="map" /><span>First Floor, opposite Janakpur Zonal Hospital</span></a>
          </div>
          <div className="utility-group utility-group-end">
            <span className="utility-link"><Icon name="clock" /><span>Open daily · 7:00 AM–6:30 PM</span></span>
            <span className="utility-divider" aria-hidden="true" />
            <a href="https://wa.me/9779808963310" className="utility-link" target="_blank" rel="noreferrer"><Icon name="whatsapp" /><span>980-8963310</span></a>
          </div>
        </div>
      </div>

      <div className="main-header">
        <div className="site-container main-header-inner">
          <Link href="/" className="brand" aria-label="Janaki Reference Laboratory home">
            <Image src="/brand/jrl-logo.png" alt="" width={180} height={126} priority className="brand-logo" />
            <span className="brand-copy">
              <strong><span>Janaki Reference</span><span>Laboratory</span></strong>
              <small>Janakpur, Nepal</small>
            </span>
          </Link>

          <div className="accreditation-lockup" aria-label="Government of Nepal Category A Laboratory and ISO 15189:2022 Accredited Lab">
            <Image src="/brand/jrl-accreditations.png" alt="Government of Nepal Category A Laboratory and ISO 15189:2022 Accredited Lab" width={2048} height={768} className="accreditation-image" />
          </div>

          <div className="responsive-trust" aria-label="Laboratory accreditations">
            <span>Category “A” Lab</span>
            <span>ISO 15189:2022</span>
          </div>

          <form className="header-search" action="/tests" role="search">
            <Icon name="search" />
            <label htmlFor="header-test-search" className="sr-only">Search tests and health packages</label>
            <input id="header-test-search" name="q" type="search" placeholder="Search tests, packages or health concerns" />
            <button type="submit">Search</button>
          </form>

          <div className="header-actions">
            <label className="language-select-wrap">
              <span className="sr-only">Choose language</span>
              <select className="language-select" defaultValue="en" aria-label="Choose language">
                {languages.map((language) => <option key={language.code} value={language.code}>{language.shortLabel}</option>)}
              </select>
            </label>
            <Link href="/appointments" className="button button-primary"><Icon name="calendar" />Book a test</Link>
            <button type="button" className="mobile-menu-button" aria-expanded={menuOpen} aria-controls={menuId} aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} onClick={() => setMenuOpen((open) => !open)}>
              <Icon name={menuOpen ? "x" : "menu"} />
            </button>
          </div>
        </div>
      </div>

      <div className="service-nav-wrap">
        <div className="site-container service-nav-inner">
          <nav className="desktop-nav" aria-label="Primary navigation">
            {primaryNavigation.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return <Link key={item.href} href={item.href} className="nav-link" data-active={active || undefined} aria-current={active ? "page" : undefined}>{item.label}</Link>;
            })}
          </nav>
          <div className="service-actions">
            <Link href="/home-collection" className="service-action"><Icon name="map" /><span><small>At your doorstep</small>Home collection</span></Link>
            <Link href="/reports" className="service-action service-action-strong"><Icon name="file" /><span><small>Secure access</small>View reports</span></Link>
          </div>
        </div>
      </div>

      <div className="mobile-menu" id={menuId} data-open={menuOpen || undefined} aria-hidden={!menuOpen}>
        <nav className="mobile-nav site-container" aria-label="Mobile navigation">
          <form className="mobile-search" action="/tests" role="search">
            <Icon name="search" />
            <label htmlFor="mobile-test-search" className="sr-only">Search tests and health packages</label>
            <input id="mobile-test-search" name="q" type="search" placeholder="Search tests and packages" />
          </form>
          <div className="mobile-nav-links">
            {primaryNavigation.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return <Link key={item.href} href={item.href} className="mobile-nav-link" data-active={active || undefined} aria-current={active ? "page" : undefined} onClick={() => setMenuOpen(false)}>{item.label}</Link>;
            })}
          </div>
          <aside className="mobile-menu-aside" aria-label="Patient shortcuts">
            <div className="mobile-trust"><span>Category “A” Laboratory</span><span>ISO 15189:2022</span></div>
            <label className="mobile-language">
              <span>Website language</span>
              <select defaultValue="en" aria-label="Choose website language">
                {languages.map((language) => <option key={language.code} value={language.code}>{language.label}</option>)}
              </select>
            </label>
            <div className="mobile-contact">
              <a href="tel:+97741523450"><Icon name="phone" />041-523450</a>
              <a href="https://wa.me/9779808963310" target="_blank" rel="noreferrer"><Icon name="whatsapp" />WhatsApp · 980-8963310</a>
            </div>
            <div className="mobile-actions"><Link href="/reports" className="button button-secondary">View reports</Link><Link href="/appointments" className="button button-primary">Book a test</Link></div>
          </aside>
        </nav>
      </div>
    </header>
  );
}
