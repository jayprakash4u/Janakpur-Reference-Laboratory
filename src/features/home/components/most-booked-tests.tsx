import Link from "next/link";

type TestIconName = "blood" | "glucose" | "thyroid" | "lipid" | "kidney" | "vitamin";

function TestIcon({ name }: { name: TestIconName }) {
  const paths = {
    blood: <><path d="M13 7h10M15 7v25.5a6 6 0 0 0 12 0V7M15 16h12M18 3h7" /><path d="M16 26h10v6.5a5 5 0 0 1-10 0Z" /></>,
    glucose: <><circle cx="12" cy="12" r="8" /><path d="M12 16v-4M12 8v-4M16 12h4M8 12h4" /></>,
    thyroid: <><path d="M18 9c0 6-7 7.5-7 16 0 6 3.8 10 8 10 3.2 0 5-2 5-5V18M30 9c0 6 7 7.5 7 16 0 6-3.8 10-8 10-3.2 0-5-2-5-5V18" /></>,
    lipid: <><circle cx="12" cy="12" r="7" /><path d="M5 12a7 7 0 1 0 7 7h0a7 7 0 0 0-7-7Z" /><path d="M12 12l3-3M12 12l-3 3" /></>,
    kidney: <><path d="M7 14c7-5 17-6 25-2" /><path d="M24 13v20M24 21c4-2 8-2 12-.5" /></>,
    vitamin: <><circle cx="12" cy="12" r="8" /><path d="M12 4v16M4 12h16M12 4l-4 4M12 20l4-4" /></>,
  };

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}

type BookedTest = {
  name: string;
  price: string;
  turnaround: string;
  icon: TestIconName;
  href: string;
};

const bookedTests: BookedTest[] = [
  { name: "Complete Blood Count", price: "NPR 600", turnaround: "6 hrs", icon: "blood", href: "/tests?search=cbc" },
  { name: "Fasting Blood Sugar", price: "NPR 300", turnaround: "4 hrs", icon: "glucose", href: "/tests?search=fbs" },
  { name: "Thyroid Profile", price: "NPR 1,800", turnaround: "24 hrs", icon: "thyroid", href: "/tests?search=thyroid" },
  { name: "Lipid Panel", price: "NPR 1,200", turnaround: "6 hrs", icon: "lipid", href: "/tests?search=lipid" },
  { name: "Kidney Function", price: "NPR 1,500", turnaround: "6 hrs", icon: "kidney", href: "/tests?search=kft" },
  { name: "Vitamin D Test", price: "NPR 2,000", turnaround: "24 hrs", icon: "vitamin", href: "/tests?search=vitamin-d" },
] as const;

export function MostBookedTests() {
  return (
    <section className="most-booked-tests" aria-labelledby="most-booked-tests-title">
      <div className="most-booked-tests-inner">
        <div className="section-heading">
          <span className="section-eyebrow">Trending tests</span>
          <span className="section-decor" aria-hidden="true" />
          <h2 id="most-booked-tests-title">Most booked tests</h2>
          <p className="section-lead">
            The tests our patients book most often. Quick, reliable, and affordably priced.
          </p>
        </div>

        <div className="booked-tests-grid" role="list">
          {bookedTests.map((test) => (
            <article key={test.name} className="booked-test-card" role="listitem">
              <Link href={test.href} className="booked-test-link" aria-label={`Book ${test.name}`}>
                <div className="booked-test-top">
                  <span className="booked-test-icon"><TestIcon name={test.icon} /></span>
                  <span className="booked-test-price">{test.price}</span>
                </div>
                <h3 className="booked-test-name">{test.name}</h3>
                <p className="booked-test-turnaround">
                  <span className="turnaround-label">Results in</span>
                  <span className="turnaround-value">{test.turnaround}</span>
                </p>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
