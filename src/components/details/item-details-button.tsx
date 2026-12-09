"use client";

import { useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";
import {
  AppointmentBookingModal,
  type BookingItem,
} from "@/components/booking/appointment-booking";

type DetailFact = { label: string; value: string };

export function ItemDetailsButton({
  title,
  price,
  facts = [],
  features = [],
  item,
  className,
  label = "View details",
}: {
  title: string;
  price: string;
  facts?: DetailFact[];
  features?: readonly string[];
  item: BookingItem;
  className?: string;
  label?: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const titleId = useId();

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  return (
    <>
      <button
        className={className}
        type="button"
        onClick={() => setIsOpen(true)}
      >
        <span>{label}</span>
      </button>
      {isOpen &&
        createPortal(
          <div
            className="item-details-backdrop"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setIsOpen(false);
            }}
          >
            <section
              className="item-details-dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
            >
              <header>
                <div>
                  <h2 id={titleId}>
                    {item.kind === "test" ? "Test Details" : "Package Details"}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close details"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  >
                    <path d="m6 6 12 12M18 6 6 18" />
                  </svg>
                </button>
              </header>
              <div className="item-details-body">
                <dl className="item-details-facts">
                  <div>
                    <dt>{item.kind === "test" ? "Test" : "Package"}</dt>
                    <dd>{title}</dd>
                  </div>
                  <div>
                    <dt>Price</dt>
                    <dd>Rs. {price}</dd>
                  </div>
                  {facts.map((fact) => (
                    <div key={fact.label}>
                      <dt>{fact.label}</dt>
                      <dd>{fact.value}</dd>
                    </div>
                  ))}
                </dl>
                {features.length > 0 && (
                  <div className="item-details-includes">
                    <h3>What’s included</h3>
                    <ul>
                      {features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                )}
                <p>
                  Availability, preparation requirements, and the final amount
                  will be confirmed by JRL.
                </p>
              </div>
              <footer>
                <button type="button" onClick={() => setIsOpen(false)}>
                  Close
                </button>
                <button
                  type="button"
                  className="item-details-book"
                  onClick={() => {
                    setIsOpen(false);
                    setIsBookingOpen(true);
                  }}
                >
                  Book now <span aria-hidden="true">→</span>
                </button>
              </footer>
            </section>
          </div>,
          document.body,
        )}
      <AppointmentBookingModal
        item={item}
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />
    </>
  );
}
