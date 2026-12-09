"use client";

import { useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";

export type BookingItem = {
  id: string;
  kind: "test" | "package";
  name: string;
  price: string;
  code?: string;
};

export function AppointmentBookingModal({
  item,
  isOpen,
  onClose,
}: {
  item: BookingItem;
  isOpen: boolean;
  onClose: () => void;
}) {
  const titleId = useId();

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div
      className="appointment-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="appointment-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <header>
          <div>
            <small>
              {item.kind === "test"
                ? "Test appointment"
                : "Health package appointment"}
            </small>
            <h2 id={titleId}>Book {item.name}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close appointment form"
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
        <div className="appointment-selection">
          <div>
            <span>
              {item.kind === "test" ? "Selected test" : "Selected package"}
            </span>
            <strong>{item.name}</strong>
            {item.code && <small>Code: {item.code}</small>}
          </div>
          <b>Rs. {item.price}</b>
        </div>
        <form id={titleId} action="/api/appointments" method="post">
          <input type="hidden" name="itemKind" value={item.kind} />
          <input type="hidden" name="itemId" value={item.id} />
          <input type="hidden" name="itemName" value={item.name} />
          <input type="hidden" name="itemPrice" value={item.price} />
          <div className="appointment-form-fields">
            <div className="appointment-grid">
              <label>
                <span>Full name</span>
                <input
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Your full name"
                />
              </label>
              <label>
                <span>Phone number</span>
                <input
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  placeholder="+977 98xxxxxxxx"
                />
              </label>
              <label>
                <span>
                  Email address <i>(optional)</i>
                </span>
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                />
              </label>
              <label>
                <span>Age</span>
                <input
                  name="age"
                  type="number"
                  min="0"
                  max="120"
                  required
                  inputMode="numeric"
                  placeholder="Age"
                />
              </label>
              <label>
                <span>Gender</span>
                <select name="gender" required defaultValue="">
                  <option value="" disabled>
                    Select gender
                  </option>
                  <option value="female">Female</option>
                  <option value="male">Male</option>
                  <option value="other">Other</option>
                  <option value="prefer-not-to-say">Prefer not to say</option>
                </select>
              </label>
              <label>
                <span>City</span>
                <input
                  name="city"
                  type="text"
                  required
                  defaultValue="Janakpur"
                  autoComplete="address-level2"
                />
              </label>
              <label className="appointment-full">
                <span>Address</span>
                <input
                  name="address"
                  type="text"
                  required
                  autoComplete="street-address"
                  placeholder="Your address"
                />
              </label>
              <label className="appointment-full">
                <span>
                  Brief details <i>(optional)</i>
                </span>
                <textarea
                  name="details"
                  rows={2}
                  placeholder="Questions, preferred time, or relevant notes"
                />
              </label>
            </div>
          </div>
          <div className="appointment-form-footer">
            <p>
              JRL will confirm availability, preparation requirements,
              appointment time, and the final amount.
            </p>
            <button className="appointment-submit" type="submit">
              Submit booking request
            </button>
          </div>
        </form>
      </section>
    </div>,
    document.body,
  );
}

export function AppointmentBookingButton({
  item,
  className,
  children,
}: {
  item: BookingItem;
  className?: string;
  children?: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <button
        className={className}
        type="button"
        onClick={() => setIsOpen(true)}
      >
        {children ?? `Book ${item.kind}`}
      </button>
      <AppointmentBookingModal
        item={item}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </>
  );
}
