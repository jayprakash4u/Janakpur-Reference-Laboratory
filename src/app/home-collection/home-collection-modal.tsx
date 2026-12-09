"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import styles from "./modal.module.css";

const focusableSelector = "a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])";

export function HomeCollectionModal({ initialSelection }: { initialSelection: string }) {
  const router = useRouter();
  const dialogRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        router.back();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(focusableSelector));
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, [router]);

  return (
    <div
      className={styles.backdrop}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) router.back();
      }}
    >
      <section ref={dialogRef} className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby="home-collection-title" tabIndex={-1}>
        <header className={styles.header}>
          <div>
            <span className={styles.eyebrow}>JRL Home Collection</span>
            <h2 id="home-collection-title">Book tests or a package</h2>
          </div>
          <button ref={closeButtonRef} className={styles.closeButton} type="button" aria-label="Close home collection form" onClick={() => router.back()}>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
        </header>

        <form className={styles.form} action="/api/home-collection" method="post">
          <div className={styles.field}>
            <label htmlFor="hc-name">Full name</label>
            <input id="hc-name" name="name" type="text" required autoComplete="name" placeholder="Your full name" />
          </div>

          <div className={styles.field}>
            <label htmlFor="hc-phone">Phone number</label>
            <input id="hc-phone" name="phone" type="tel" autoComplete="tel" required placeholder="+977 98xxxxxxxx" />
          </div>

          <div className={styles.scheduleGrid}>
            <div className={styles.field}>
              <label htmlFor="hc-email">Email address <span>(optional)</span></label>
              <input id="hc-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" />
            </div>
            <div className={styles.field}>
              <label htmlFor="hc-age">Age</label>
              <input id="hc-age" name="age" type="number" min="0" max="120" inputMode="numeric" required placeholder="Age" />
            </div>
          </div>

          <div className={styles.scheduleGrid}>
            <div className={styles.field}>
              <label htmlFor="hc-gender">Gender</label>
              <select id="hc-gender" name="gender" required defaultValue="">
                <option value="" disabled>Select gender</option>
                <option value="female">Female</option>
                <option value="male">Male</option>
                <option value="other">Other</option>
                <option value="prefer-not-to-say">Prefer not to say</option>
              </select>
            </div>
            <div className={styles.field}>
              <label htmlFor="hc-city">City</label>
              <input id="hc-city" name="city" type="text" required defaultValue="Janakpur" autoComplete="address-level2" />
            </div>
          </div>

          <div className={styles.scheduleGrid}>
            <div className={styles.field}>
              <label htmlFor="hc-date">Preferred date</label>
              <input id="hc-date" name="date" type="date" required />
            </div>
            <div className={styles.field}>
              <label htmlFor="hc-time">Preferred time</label>
              <select id="hc-time" name="time" required defaultValue="">
                <option value="" disabled>Select time</option>
                <option value="morning">Morning · 7–11 AM</option>
                <option value="afternoon">Afternoon · 12–4 PM</option>
                <option value="evening">Evening · 4–6:30 PM</option>
              </select>
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="hc-address">Home address</label>
            <textarea id="hc-address" name="address" rows={2} required autoComplete="street-address" placeholder="Your complete address" />
          </div>

          <div className={styles.field}>
            <label htmlFor="hc-tests">Tests or package <span>(optional)</span></label>
            <input id="hc-tests" name="tests" type="text" defaultValue={initialSelection} placeholder="e.g. CBC, Thyroid, Full Body Checkup" />
          </div>

          <div className={styles.field}>
            <label htmlFor="hc-details">Brief details <span>(optional)</span></label>
            <textarea id="hc-details" name="details" rows={2} placeholder="Any relevant notes, preferred contact method, or questions" />
          </div>

          <p className={styles.note}>You’ll review and send this request to JRL on WhatsApp. Our team will call to confirm availability, preparation, and the final amount.</p>
          <button className={styles.submitButton} type="submit">Continue on WhatsApp</button>
        </form>
      </section>
    </div>
  );
}
