"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import type { AdminTest } from "@/app/admin/admin-data";
import { AppointmentBookingButton } from "@/components/booking/appointment-booking";
import { ItemDetailsButton } from "@/components/details/item-details-button";

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function MostBookedTests({ tests }: { tests: AdminTest[] }) {
  const testCarouselRef = useRef<HTMLDivElement>(null);
  const testTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const carousel = testCarouselRef.current;
    const track = testTrackRef.current;
    if (!carousel || !track || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const supportsHover = window.matchMedia("(hover: hover)").matches;

    const intervalId = window.setInterval(() => {
      if ((supportsHover && carousel.matches(":hover")) || carousel.contains(document.activeElement) || document.hidden) return;

      const firstCard = track.querySelector<HTMLElement>(".home-test-card");
      if (!firstCard) return;

      const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
      const step = firstCard.getBoundingClientRect().width + gap;
      const maxScroll = track.scrollWidth - track.clientWidth;
      if (maxScroll <= 0) return;

      const nextPosition = track.scrollLeft + step;
      track.scrollTo({
        left: nextPosition > maxScroll + 1 ? 0 : nextPosition,
        behavior: "smooth",
      });
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, []);

  function slideTests(direction: -1 | 1, button: HTMLButtonElement) {
    const track = button.closest(".home-test-carousel")?.querySelector<HTMLDivElement>(".home-test-grid");
    const firstCard = track?.querySelector<HTMLElement>(".home-test-card");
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
    <section className="most-booked-tests" aria-labelledby="most-booked-tests-title">
      <div className="most-booked-tests-inner">
        <div className="home-section-header">
          <div className="section-heading">
            <span className="section-eyebrow">Trending tests</span>
            <h2 id="most-booked-tests-title">Laboratory tests at a glance.</h2>
          </div>
          <Link href="/tests" className="view-all-tests">
            View all tests <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="home-test-carousel" ref={testCarouselRef}>
          <div className="home-test-grid" role="list" aria-label="Trending tests carousel" aria-roledescription="carousel" aria-live="off" tabIndex={0} ref={testTrackRef}>
            {tests.map((test) => (
              <article key={test.code} className="home-test-card" role="listitem">
                <h3 className="home-test-name">{test.name}</h3>
                <p className="home-test-turnaround">
                  Reports in <strong>{test.time}</strong>
                </p>
                <div className="home-test-details">
                  <div>
                    <span>Sample type</span>
                    <strong>{test.sampleType}</strong>
                  </div>
                  <div>
                    <span>Gender</span>
                    <strong>{test.gender}</strong>
                  </div>
                </div>
                <div className="home-test-test-details">
                  <div className="home-test-code">
                    <small>Test</small>
                    <span>{test.code}</span>
                  </div>
                </div>
                <div className="home-test-price">Rs. {test.price}</div>
                <div className="home-test-footer">
                  <ItemDetailsButton
                    className="home-test-details-button"
                    title={test.name}
                    price={test.price}
                    label="View details"
                    item={{ id: test.code.toLowerCase(), kind: "test", name: test.name, price: test.price, code: test.code }}
                    facts={[
                      { label: "Test code", value: test.code },
                      { label: "Sample type", value: test.sampleType },
                      { label: "For", value: test.gender },
                      { label: "Report time", value: test.time },
                    ]}
                  />
                  <AppointmentBookingButton className="home-test-book-button" item={{ id: test.code.toLowerCase(), kind: "test", name: test.name, price: test.price, code: test.code }}>
                    <span>Book test</span> <ArrowIcon />
                  </AppointmentBookingButton>
                </div>
              </article>
            ))}
          </div>
          <div className="home-test-carousel-controls" role="group" aria-label="Trending test carousel controls">
            <button type="button" aria-label="Previous trending tests" onClick={(event) => slideTests(-1, event.currentTarget)}>
              <span aria-hidden="true">&lt;</span>
            </button>
            <button type="button" aria-label="Next trending tests" onClick={(event) => slideTests(1, event.currentTarget)}>
              <span aria-hidden="true">&gt;</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
