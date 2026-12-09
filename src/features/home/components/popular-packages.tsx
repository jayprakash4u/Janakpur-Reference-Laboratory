"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { packages } from "@/app/packages/package-data";
import { AppointmentBookingButton } from "@/components/booking/appointment-booking";
import { ItemDetailsButton } from "@/components/details/item-details-button";

const featuredPackageDetails = [
  { id: "full-body" },
  { id: "diabetes" },
  { id: "heart" },
  { id: "women" },
] as const;

function getPackage(id: (typeof featuredPackageDetails)[number]["id"]) {
  const pkg = packages.find((item) => item.id === id);
  if (!pkg) throw new Error(`Homepage package is missing for "${id}".`);
  return pkg;
}

const featuredPackages = featuredPackageDetails.map((details) => ({
  ...getPackage(details.id),
  ...details,
}));

export function PopularPackages() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const carousel = carouselRef.current;
    const track = trackRef.current;
    if (!carousel || !track || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const supportsHover = window.matchMedia("(hover: hover)").matches;

    const intervalId = window.setInterval(() => {
      if ((supportsHover && carousel.matches(":hover")) || carousel.contains(document.activeElement) || document.hidden) return;

      const firstCard = track.querySelector<HTMLElement>(".home-featured-package");
      if (!firstCard) return;

      const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
      const step = firstCard.getBoundingClientRect().width + gap;
      const maxScroll = track.scrollWidth - track.clientWidth;
      if (maxScroll <= 0) return;

      const nextPosition = track.scrollLeft + step;
      track.scrollTo({ left: nextPosition > maxScroll + 1 ? 0 : nextPosition, behavior: "smooth" });
    }, 5500);

    return () => window.clearInterval(intervalId);
  }, []);

  function slidePackages(direction: -1 | 1, button: HTMLButtonElement) {
    const track = button.closest(".home-featured-packages")?.querySelector<HTMLDivElement>(".home-featured-package-track");
    const firstCard = track?.querySelector<HTMLElement>(".home-featured-package");
    if (!track || !firstCard) return;

    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
    const step = firstCard.getBoundingClientRect().width + gap;
    const maxScroll = track.scrollWidth - track.clientWidth;
    let nextPosition = track.scrollLeft + direction * step;
    const behavior: ScrollBehavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

    if (direction > 0 && nextPosition > maxScroll + 1) {
      nextPosition = 0;
    } else if (direction < 0 && nextPosition < 0) {
      nextPosition = maxScroll;
    }
    track.scrollTo({ left: nextPosition, behavior });
  }

  return (
    <section className="popular-packages" aria-labelledby="popular-packages-title">
      <div className="popular-packages-inner">
        <div className="home-package-showcase">
          <div className="home-package-story">
            <div className="home-package-story-image">
              <Image
                src="/images/jrl-hero-home-collection.png"
                alt="A laboratory professional preparing a home sample collection kit"
                fill
                sizes="(max-width: 1000px) 100vw, 40vw"
              />
            </div>
            <div className="home-package-story-copy">
              <span className="home-package-story-eyebrow">JRL health packages</span>
              <h2 id="popular-packages-title">Why choose a health package?</h2>
              <p>
                Packages group related tests together, so you can review what is included,
                compare prices and choose screening that fits your needs.
              </p>
              <Link href="/packages">
                Read more <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div className="home-featured-packages" role="region" aria-label="Featured health packages" aria-roledescription="carousel" ref={carouselRef}>
            <div className="home-featured-package-track" role="group" aria-label="Featured packages; scroll horizontally to explore" tabIndex={0} ref={trackRef}>
              {featuredPackages.map((pkg) => (
                <article key={pkg.id} className="home-featured-package" role="group" aria-roledescription="slide" aria-label={`${pkg.name} package`}>
                  <div className="home-featured-package-heading">
                    <h3>{pkg.name}</h3>
                    <span className="home-featured-package-eyebrow">{pkg.eyebrow}</span>
                    <div className="home-featured-package-prices">
                      {pkg.discountPrice ? (
                        <>
                          <span><small>Current price</small><s>Rs. {pkg.price}</s></span>
                          <strong>Discounted price: Rs. {pkg.discountPrice}</strong>
                        </>
                      ) : (
                        <strong>Package price: Rs. {pkg.price}</strong>
                      )}
                    </div>
                  </div>
                  <ul className="home-featured-package-features">
                    {pkg.features.map((feature) => (
                      <li key={feature}>
                        <span aria-hidden="true"><i /></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="home-featured-package-footer">
                    <ItemDetailsButton
                      className="home-featured-package-details-button"
                      title={pkg.name}
                      price={pkg.discountPrice ?? pkg.price}
                      features={pkg.features}
                      label="View details"
                      item={{ id: pkg.id, kind: "package", name: pkg.name, price: pkg.discountPrice ?? pkg.price }}
                    />
                    <AppointmentBookingButton className="home-featured-package-book-button" item={{ id: pkg.id, kind: "package", name: pkg.name, price: pkg.discountPrice ?? pkg.price }}>
                      Book package <span aria-hidden="true">→</span>
                    </AppointmentBookingButton>
                  </div>
                </article>
              ))}
            </div>
            <div className="home-featured-package-controls" role="group" aria-label="Package carousel controls">
              <button type="button" aria-label="Previous health packages" onClick={(event) => slidePackages(-1, event.currentTarget)}>
                <span aria-hidden="true">&lt;</span>
              </button>
              <button type="button" aria-label="Next health packages" onClick={(event) => slidePackages(1, event.currentTarget)}>
                <span aria-hidden="true">&gt;</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
