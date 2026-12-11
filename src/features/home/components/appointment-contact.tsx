import "./appointment-contact.css";

function ContactMark({ type }: { type: "location" | "clock" }) {
  return (
    <span className="appointment-contact-mark" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        {type === "location" && <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>}
        {type === "clock" && <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>}
      </svg>
    </span>
  );
}

export function AppointmentContact() {
  return (
    <section className="appointment-contact" aria-labelledby="appointment-contact-title">
      <div className="site-container appointment-contact-inner">
        <div className="appointment-contact-copy">
          <h2 id="appointment-contact-title">We ensure you receive accurate results and trusted care.</h2>
          <p>
            At Janaki Reference Laboratory, we put your health first with reliable diagnostic services
            and careful attention from our experienced laboratory team.
          </p>
          <p className="appointment-contact-intro-secondary">
            Request an appointment and our team will help you plan your visit.
          </p>

          <div className="appointment-contact-details">
            <div className="appointment-contact-detail">
              <ContactMark type="location" />
              <div>
                <h3>Office Address</h3>
                <p>First Floor, opposite Janakpur Zonal Hospital<br />Janakpur, Nepal</p>
              </div>
            </div>
            <div className="appointment-contact-detail">
              <ContactMark type="clock" />
              <div>
                <h3>Office Time</h3>
                <p>Daily: 7:00 AM – 6:30 PM</p>
              </div>
            </div>
          </div>
        </div>

        <div className="appointment-contact-form-panel">
          <div className="appointment-contact-form-heading">
            <h2>Lab Appointment</h2>
          </div>

          <form className="appointment-contact-form" action="/api/appointments" method="post">
            <div className="appointment-contact-fields">
              <label>
                <span>Your name</span>
                <input name="name" type="text" autoComplete="name" placeholder="Enter your name" required />
              </label>
              <label>
                <span>Mobile number</span>
                <input name="phone" type="tel" autoComplete="tel" placeholder="98xxxxxxxx" required />
              </label>
              <label>
                <span>Email <i>Optional</i></span>
                <input name="email" type="email" autoComplete="email" placeholder="you@example.com" />
              </label>
              <label>
                <span>What do you need?</span>
                <select name="requestType" defaultValue="" required>
                  <option value="" disabled>Select a service</option>
                  <option value="Laboratory visit">Laboratory visit</option>
                  <option value="Home sample collection">Home sample collection</option>
                  <option value="Test or package guidance">Test or package guidance</option>
                </select>
              </label>
            </div>
            <div className="appointment-contact-submit-row">
              <button type="submit">Submit appointment <span aria-hidden="true">→</span></button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
