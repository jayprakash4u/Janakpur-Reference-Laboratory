"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

type HeroIconName = "calendar" | "file" | "home" | "phone" | "search";

function HeroIcon({ name }: { name: HeroIconName }) {
  const paths = {
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    home: <><path d="m3 11 9-7 9 7" /><path d="M5.5 10v10h13V10M9 20v-6h6v6" /></>,
    file: <><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v5h5M10 13h5M10 17h5" /></>,
    phone: <path d="M7.1 3.5 9.2 8 6.8 9.4c1.4 3 3.8 5.4 6.8 6.8l1.4-2.4 4.5 2.1v2.2c0 1-.8 1.9-1.9 1.9C10.1 20 4 13.9 4 6.4c0-1 .8-1.9 1.9-1.9h1.2Z" />,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

const slides = [
  {
    kicker: "Category “A” Laboratory · ISO 15189:2022",
    title: "Clear answers for",
    accent: "better health decisions.",
    description: "Reliable diagnostic services, home sample collection and secure report access from Janaki Reference Laboratory in Janakpur.",
    image: "/images/jrl-hero-lab.png",
    alt: "Modern diagnostic laboratory equipment and careful blood sample handling",
    primary: { label: "Book a test", href: "/appointments", icon: "calendar" },
    secondary: { label: "Request home collection", href: "/home-collection", icon: "home" },
    cardEyebrow: "Accredited diagnostic care",
    cardTitle: "Precision at every step",
  },
  {
    kicker: "Professional home sample collection",
    title: "Quality care that",
    accent: "comes to your doorstep.",
    description: "Request home sample collection from JRL and choose a convenient date and time for your visit.",
    image: "/images/jrl-hero-home-collection.png",
    alt: "Laboratory professional preparing a home sample collection kit",
    primary: { label: "Request collection", href: "/home-collection", icon: "home" },
    secondary: { label: "Call JRL", href: "tel:+97741523450", icon: "phone" },
    cardEyebrow: "Convenient sample collection",
    cardTitle: "Professional care at home",
  },
  {
    kicker: "Secure digital report access",
    title: "From sample to report,",
    accent: "handled with precision.",
    description: "Access available laboratory reports securely and contact JRL whenever you need assistance.",
    image: "/images/jrl-hero-digital-reports.png",
    alt: "Laboratory professional reviewing diagnostic results on a tablet",
    primary: { label: "Access reports", href: "/reports", icon: "file" },
    secondary: { label: "Find a test", href: "/tests", icon: "search" },
    cardEyebrow: "Secure report access",
    cardTitle: "Results when available",
  },
] as const;

const patientActions = [
  { icon: "search", eyebrow: "Explore services", title: "Find a test", description: "View tests, prices and preparation details.", href: "/tests" },
  { icon: "home", eyebrow: "At your convenience", title: "Home collection", description: "Request sample collection at your location.", href: "/home-collection" },
  { icon: "file", eyebrow: "Private and secure", title: "Access reports", description: "Open your available laboratory reports.", href: "/reports" },
  { icon: "phone", eyebrow: "Need guidance?", title: "Talk to JRL", description: "Call our laboratory team for assistance.", href: "tel:+97741523450" },
] as const;

export function DiagnosticHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const slide = slides[activeIndex];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || isPaused) return;
    const timer = window.setInterval(() => setActiveIndex((current) => (current + 1) % slides.length), 7000);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const showSlide = (index: number) => setActiveIndex((index + slides.length) % slides.length);

  return (
    <section
      className="diagnostic-hero"
      aria-roledescription="carousel"
      aria-label="Janaki Reference Laboratory services"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsPaused(false);
      }}
    >
      <div className="hero-main" role="group" aria-roledescription="slide" aria-label={`${activeIndex + 1} of ${slides.length}`}>
        <div className="hero-copy" key={`copy-${activeIndex}`}>
          <div className="hero-slide-content">
            <div className="hero-kicker"><span />{slide.kicker}</div>
            <h1 id="hero-title">{slide.title} <em>{slide.accent}</em></h1>
            <p>{slide.description}</p>
            <div className="hero-ctas">
              <Link href={slide.primary.href} className="hero-button hero-button-primary"><HeroIcon name={slide.primary.icon} />{slide.primary.label}</Link>
              <Link href={slide.secondary.href} className="hero-button hero-button-secondary"><HeroIcon name={slide.secondary.icon} />{slide.secondary.label}</Link>
            </div>
            <div className="hero-contact-line"><span>Open daily · 7:00 AM–6:30 PM</span><a href="tel:+97741523450">041-523450</a></div>
          </div>
          <div className="hero-carousel-controls" aria-label="Carousel controls">
            <div className="hero-dots" role="tablist" aria-label="Choose a slide">
              {slides.map((item, index) => (
                <button key={item.title} type="button" className={index === activeIndex ? "is-active" : ""} onClick={() => showSlide(index)} aria-label={`Show slide ${index + 1}: ${item.title} ${item.accent}`} aria-selected={index === activeIndex} role="tab" />
              ))}
            </div>
          </div>
        </div>

        <div className="hero-visual" key={`visual-${activeIndex}`}>
          <Image src={slide.image} alt={slide.alt} fill priority={activeIndex === 0} sizes="(max-width: 900px) 100vw, 50vw" />
          <div className="hero-visual-shade" />
          <div className="hero-quality-card">
            <span className="quality-mark">JRL</span>
            <span><small>{slide.cardEyebrow}</small><strong>{slide.cardTitle}</strong></span>
          </div>
        </div>
      </div>

      <div className="hero-action-dock" aria-label="Patient services">
        {patientActions.map((action) => (
          <Link key={action.title} href={action.href} className="hero-action">
            <span className="hero-action-icon"><HeroIcon name={action.icon} /></span>
            <span className="hero-action-copy"><small>{action.eyebrow}</small><strong>{action.title}</strong><span>{action.description}</span></span>
            <span className="hero-action-chevron" aria-hidden="true">›</span>
          </Link>
        ))}
      </div>

      <div className="hero-trust-rail" aria-label="Laboratory information">
        <span><strong>Government recognized</strong>Category “A” Laboratory</span>
        <span><strong>International quality</strong>ISO 15189:2022</span>
        <span><strong>Convenient location</strong>Opposite Janakpur Zonal Hospital</span>
        <span><strong>Here every day</strong>7:00 AM–6:30 PM</span>
      </div>
    </section>
  );
}
