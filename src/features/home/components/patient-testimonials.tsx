const testimonialPlaceholders = [
  { id: "sample-collection", text: "Add approved patient feedback about sample collection here." },
  { id: "patient-care", text: "Replace this text with a real JRL patient testimonial." },
  { id: "laboratory-service", text: "Insert a review JRL has permission to share." },
] as const;

export function PatientTestimonials() {
  return (
    <section className="patient-testimonials" aria-labelledby="patient-testimonials-title">
      <div className="patient-testimonials-inner">
        <div className="home-section-header patient-testimonials-heading">
          <div className="section-heading">
            <span className="section-eyebrow">Patient testimonials</span>
            <h2 id="patient-testimonials-title">What people say about JRL</h2>
          </div>
        </div>

        <div className="patient-testimonial-grid">
          {testimonialPlaceholders.map((item) => (
            <article className="patient-testimonial-card" key={item.id}>
              <span className="patient-testimonial-label">Sample placeholder</span>
              <blockquote>{item.text}</blockquote>
              <footer>
                <span className="patient-testimonial-avatar" aria-hidden="true">J</span>
                <span className="patient-testimonial-attribution">
                  <strong>Attribution pending</strong>
                  <small>Replace with approved display name</small>
                </span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
