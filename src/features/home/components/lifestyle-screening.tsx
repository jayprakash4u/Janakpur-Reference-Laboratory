import Image from "next/image";
import Link from "next/link";

const screeningAreas = [
  { title: "Blood Count", description: "Complete blood count", image: "/images/screening/blood-count.png" },
  { title: "Diabetes", description: "Blood sugar monitoring", image: "/images/screening/diabetes.png" },
  { title: "Heart", description: "Heart health tests", image: "/images/screening/heart.png" },
  { title: "Thyroid", description: "Thyroid function tests", image: "/images/screening/thyroid.png" },
  { title: "Kidney", description: "Kidney function tests", image: "/images/screening/kidney.png" },
] as const;

export function LifestyleScreening() {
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

        <div className="lifestyle-screening-grid">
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
      </div>
    </section>
  );
}
