"use client";

import { useState } from "react";

const testimonialPlaceholders = [
  { id: "sample-collection", text: "Add approved patient feedback about sample collection here." },
  { id: "patient-care", text: "Replace this text with a real JRL patient testimonial." },
  { id: "laboratory-service", text: "Insert a review JRL has permission to share." },
] as const;

export function PatientTestimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const testimonial = testimonialPlaceholders[activeIndex];

  const showTestimonial = (index: number) => {
    setActiveIndex((index + testimonialPlaceholders.length) % testimonialPlaceholders.length);
  };

  return (
    <section className="patient-testimonials" aria-labelledby="patient-testimonials-title">
      <div className="patient-testimonials-inner">
        <div className="home-section-header patient-testimonials-heading">
          <div className="section-heading">
            <span className="section-eyebrow">Patient testimonials</span>
            <h2 id="patient-testimonials-title">What people say about JRL</h2>
          </div>
        </div>

        <div className="patient-testimonial-carousel">
          <div className="patient-testimonial-stage">
            <button
              className="patient-testimonial-arrow"
              type="button"
              aria-label="Previous testimonial"
              onClick={() => showTestimonial(activeIndex - 1)}
            >
              <span aria-hidden="true">&lt;</span>
            </button>
            <article
              className="patient-testimonial-card"
              aria-label={`Testimonial ${activeIndex + 1} of ${testimonialPlaceholders.length}`}
              aria-live="polite"
            >
              <span className="patient-testimonial-label">Sample placeholder</span>
              <blockquote>{testimonial.text}</blockquote>
              <footer>
                <span className="patient-testimonial-avatar" aria-hidden="true">J</span>
                <span className="patient-testimonial-attribution">
                  <strong>Attribution pending</strong>
                  <small>Replace with approved display name</small>
                </span>
              </footer>
            </article>
            <button
              className="patient-testimonial-arrow"
              type="button"
              aria-label="Next testimonial"
              onClick={() => showTestimonial(activeIndex + 1)}
            >
              <span aria-hidden="true">&gt;</span>
            </button>
          </div>
          <div className="patient-testimonial-dots" role="group" aria-label="Choose a testimonial">
            {testimonialPlaceholders.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className={index === activeIndex ? "is-active" : ""}
                aria-label={`Show testimonial ${index + 1}`}
                aria-pressed={index === activeIndex}
                onClick={() => showTestimonial(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
