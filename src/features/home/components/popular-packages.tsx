import Link from "next/link";

type FeatureIconName = "clock" | "file" | "home" | "phone" | "check";

function FeatureIcon({ name }: { name: FeatureIconName }) {
  const paths = {
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    file: <><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v5h5M10 13h5M10 17h5" /></>,
    home: <><path d="m3 11 9-7 9 7" /><path d="M5.5 10v10h13V10M9 20v-6h6v6" /></>,
    phone: <path d="M7.1 3.5 9.2 8 6.8 9.4c1.4 3 3.8 5.4 6.8 6.8l1.4-2.4 4.5 2.1v2.2c0 1-.8 1.9-1.9 1.9C10.1 20 4 13.9 4 6.4c0-1 .8-1.9 1.9-1.9h1.2Z" />,
    check: <polyline points="20 6 9 17 4 12" />,
  };

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}

type Package = {
  name: string;
  price: string;
  period: string;
  href: string;
  badge?: string;
  features: string[];
  icon: FeatureIconName;
};

const packages: Package[] = [
  {
    name: "Full Body Checkup",
    price: "4,500",
    period: "/ year",
    href: "/packages/full-body",
    badge: "Most popular",
    features: ["Complete blood count", "Lipid profile", "Liver & kidney function", "Thyroid panel", "Blood sugar"],
    icon: "check",
  },
  {
    name: "Diabetes Care",
    price: "2,200",
    period: "/ year",
    href: "/packages/diabetes",
    features: ["Fasting blood sugar", "HbA1c", "Post-prandial glucose", "Kidney function"],
    icon: "clock",
  },
  {
    name: "Heart Health",
    price: "3,800",
    period: "/ year",
    href: "/packages/heart",
    features: ["Lipid profile", "Cardiac enzymes", "Blood pressure panel", "Electrolytes"],
    icon: "file",
  },
  {
    name: "Women’s Wellness",
    price: "3,200",
    period: "/ year",
    href: "/packages/women",
    badge: "Best value",
    features: ["Hormonal panel", "Thyroid function", "Complete blood count", "Vitamin D & B12"],
    icon: "home",
  },
] as const;

export function PopularPackages() {
  return (
    <section className="popular-packages" aria-labelledby="popular-packages-title">
      <div className="popular-packages-inner">
        <div className="section-heading">
          <span className="section-eyebrow">Health packages</span>
          <span className="section-decor" aria-hidden="true" />
          <h2 id="popular-packages-title">Most popular packages</h2>
          <p className="section-lead">
            Curated health screening bundles designed for complete peace of mind.
          </p>
        </div>

        <div className="package-row-wrap">
          <div className="package-row" role="list">
            {packages.map((pkg) => (
              <article key={pkg.name} className={`package-card${pkg.badge ? " featured" : ""}`} role="listitem">
                {pkg.badge && (
                  <span className="package-badge">{pkg.badge}</span>
                )}
                <div className="package-body">
                  <div className="package-pricing">
                    <span className="package-currency">NPR</span>
                    <span className="package-price">{pkg.price}</span>
                    <span className="package-period">{pkg.period}</span>
                  </div>
                  <h3 className="package-name">{pkg.name}</h3>
                  <ul className="package-features" role="list">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="package-feature">
                        <FeatureIcon name={pkg.icon} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href={pkg.href} className="package-book" aria-label={`Book ${pkg.name}`}>
                    Book package <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="package-row-footer">
          <Link href="/packages" className="view-all-packages">View all packages <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>
  );
}
