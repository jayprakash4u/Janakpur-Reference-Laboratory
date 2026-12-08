"use client";

import Image from "next/image";
import Link from "next/link";
import { packages } from "@/app/packages/package-data";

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

          <div className="home-featured-packages" role="region" aria-label="Featured health packages" aria-roledescription="carousel">
            <div className="home-featured-package-track" role="group" aria-label="Featured packages; scroll horizontally to explore" tabIndex={0}>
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
                    <Link href={`/home-collection?package=${pkg.id}`}>
                      Book package <span aria-hidden="true">→</span>
                    </Link>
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
