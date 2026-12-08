"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

const screeningAreas = [
  { title: "Blood Count", description: "Complete blood count", image: "/images/screening/blood-count.png" },
  { title: "Diabetes", description: "Blood sugar monitoring", image: "/images/screening/diabetes.png" },
  { title: "Heart", description: "Heart health tests", image: "/images/screening/heart.png" },
  { title: "Thyroid", description: "Thyroid function tests", image: "/images/screening/thyroid.png" },
  { title: "Kidney", description: "Kidney function tests", image: "/images/screening/kidney.png" },
] as const;

export function LifestyleScreening() {
  const carouselRef = useRef<HTMLDivElement>(null);

  function moveCarousel(direction: -1 | 1) {
    const carousel = carouselRef.current;
    const card = carousel?.querySelector<HTMLElement>(".lifestyle-screening-card");
    if (!carousel || !card) return;

    const gap = Number.parseFloat(getComputedStyle(carousel).columnGap) || 0;
    carousel.scrollBy({
      left: direction * (card.getBoundingClientRect().width + gap) * 2,
      behavior: "smooth",
    });
  }

  return (
    <section className="lifestyle-screening" aria-labelledby="lifestyle-screening-title">
      <div className="lifestyle-screening-inner">
        <div className="home-section-header lifestyle-screening-header">
          <div className="section-heading">
            <span className="section-eyebrow">Screening by health need</span>
            <h2 id="lifestyle-screening-title">Complete lifestyle disease screening tests</h2>
            <p className="section-lead">
              Explore the test areas below and check the catalogue for current availability.
              A healthcare professional can help you choose tests for your individual needs.
            </p>
          </div>
          <Link href="/tests" className="view-all-tests">
            View all tests <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="lifestyle-screening-carousel">
          <button
            className="lifestyle-screening-arrow lifestyle-screening-previous"
            type="button"
            aria-label="Previous health screening cards"
            onClick={() => moveCarousel(-1)}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <div className="lifestyle-screening-grid" ref={carouselRef}>
            {screeningAreas.map((area) => (
              <Link className="lifestyle-screening-card" href="/tests" key={area.title}>
                <span className="lifestyle-screening-illustration">
                  <Image
                    src={area.image}
                    alt=""
                    width={600}
                    height={440}
                    sizes="(max-width: 560px) 50vw, (max-width: 1100px) 33vw, 20vw"
                  />
                </span>
                <span className="lifestyle-screening-card-title">{area.title}</span>
                <span className="lifestyle-screening-card-description">{area.description}</span>
              </Link>
            ))}
          </div>
          <button
            className="lifestyle-screening-arrow lifestyle-screening-next"
            type="button"
            aria-label="Next health screening cards"
            onClick={() => moveCarousel(1)}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
