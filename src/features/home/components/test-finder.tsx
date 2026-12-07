import Link from "next/link";

type TestIconName = "blood" | "diabetes" | "thyroid" | "heart" | "liver" | "women";

function TestIcon({ name }: { name: TestIconName }) {
  const paths = {
    blood: <><path className="medical-primary" d="M13 7h10M15 7v25.5a6 6 0 0 0 12 0V7M15 16h12M18 3h7" /><path className="medical-accent" d="M16 26h10v6.5a5 5 0 0 1-10 0Z" /><path className="medical-primary" d="M32 13h5M34.5 10.5v5M32 22c0-2.2 2.5-5 2.5-5s2.5 2.8 2.5 5a2.5 2.5 0 0 1-5 0Z" /></>,
    diabetes: <><path className="medical-primary" d="M9 30c4-5 8-8 13-8 6.5 0 8.5-4 14-4 3.5 0 5.5 2 5.5 5 0 4.5-4 7.5-9 7.5-4.5 0-6 3.5-11.5 3.5-5 0-9-1.2-12-4Z" /><path className="medical-primary" d="M12 27c4 1 6.5 1 9-.5M29 24c2.5-2 5-2.7 8-2" /><path className="medical-accent" d="M15 14c0-3.2 4-7.5 4-7.5s4 4.3 4 7.5a4 4 0 0 1-8 0Z" /></>,
    thyroid: <><path className="medical-primary" d="M18 9c0 6-7 7.5-7 16 0 6 3.8 10 8 10 3.2 0 5-2 5-5V18M30 9c0 6 7 7.5 7 16 0 6-3.8 10-8 10-3.2 0-5-2-5-5V18" /><path className="medical-accent" d="M20 22c1.2-1 2.5-1.5 4-1.5s2.8.5 4 1.5M20 29c1.3 1.1 2.6 1.6 4 1.6s2.7-.5 4-1.6" /></>,
    heart: <><path className="medical-primary" d="M24 40S8 31 8 19c0-6 4-10 9.5-10 3.3 0 5.3 1.5 6.5 4 1.2-2.5 3.2-4 6.5-4C36 9 40 13 40 19c0 12-16 21-16 21Z" /><path className="medical-accent" d="M11 24h7l3-7 5 14 3-7h8" /><path className="medical-primary" d="M29 10V5M26.5 7.5h5" /></>,
    liver: <><path className="medical-primary" d="M7 14c7-5 17-6 25-2 4 2 7 2.5 10 2.5-.5 10-5.5 17-15 19-8 1.8-15-1.7-18.5-7C6 22.5 5.8 18 7 14Z" /><path className="medical-primary" d="M24 13v20M24 21c4-2 8-2 12-.5" /><path className="medical-accent" d="M29 29c0-2.3 2.7-5.5 2.7-5.5s2.8 3.2 2.8 5.5a2.8 2.8 0 0 1-5.5 0Z" /></>,
    women: <><path className="medical-primary" d="M18 15c-4-5-9-4-11-1-2.5 4 1 9 6 9 3 0 4.5-2 5-5v9c0 5 2 8 6 8s6-3 6-8v-9c.5 3 2 5 5 5 5 0 8.5-5 6-9-2-3-7-4-11 1" /><path className="medical-primary" d="M18 15c1.8 2 3.8 3 6 3s4.2-1 6-3M24 35v7M20 39h8" /><circle className="medical-accent" cx="24" cy="25" r="3.5" /></>,
  };

  return <svg aria-hidden="true" className="icon" fill="none" viewBox="0 0 48 48" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

const categories = [
  { name: "Blood Tests", icon: "blood", href: "/tests?category=blood" },
  { name: "Diabetes", icon: "diabetes", href: "/tests?category=diabetes" },
  { name: "Thyroid", icon: "thyroid", href: "/tests?category=thyroid" },
  { name: "Heart Health", icon: "heart", href: "/tests?category=heart" },
  { name: "Liver & Kidney", icon: "liver", href: "/tests?category=organ-health" },
  { name: "Women’s Health", icon: "women", href: "/tests?category=womens-health" },
] as const;

export function TestFinder() {
  return (
    <section className="test-finder" aria-labelledby="test-finder-title">
      <div className="test-finder-inner">
        <div className="test-finder-heading">
          <div>
            <span className="section-eyebrow">Tests & diagnostics</span>
            <h2 id="test-finder-title">Find the right test for your health needs.</h2>
            <span className="section-decor" aria-hidden="true" />
          </div>
        </div>

        <div className="diagnostic-navigator">
          <div className="navigator-search">
            <span className="navigator-index">JRL / TEST NAVIGATOR</span>
            <h3>What test are you looking for?</h3>
            <form className="test-search-panel" action="/tests" method="get" role="search">
              <span className="test-search-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
              </span>
              <label htmlFor="test-search" className="sr-only">Search laboratory tests</label>
              <input id="test-search" name="q" type="search" placeholder="Test name or health concern" />
              <button type="submit" aria-label="Search tests">Search</button>
            </form>
            <a className="navigator-help" href="tel:+97741523450">Need guidance? <strong>Talk to JRL</strong></a>
          </div>

          <div className="navigator-categories">
            <div className="navigator-categories-heading">
              <span>Explore by health focus</span>
              <Link href="/tests">All tests</Link>
            </div>
            <div className="test-category-grid">
              {categories.map((category) => (
                <Link className="test-category-card" href={category.href} key={category.name}>
                  <span className="test-category-icon"><TestIcon name={category.icon} /></span>
                  <strong>{category.name}</strong>
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="test-finder-footer">
          <Link href="/tests" className="test-finder-link">View complete test catalogue</Link>
        </div>
      </div>
    </section>
  );
}
