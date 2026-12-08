"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { tests } from "../tests/test-data";
import styles from "./page.module.css";
import { useMobileFilterDrawer } from "@/hooks/use-mobile-filter-drawer";

type ServiceCategory = "laboratory" | "collection" | "packages" | "reports";

const filters: { id: "all" | ServiceCategory; label: string }[] = [
  { id: "all", label: "All services" },
  { id: "laboratory", label: "Laboratory tests" },
  { id: "collection", label: "Home collection" },
  { id: "packages", label: "Health packages" },
  { id: "reports", label: "Report support" },
];

const testDetails = {
  blood: {
    label: "Blood testing",
    description: "Complete blood count test.",
    image: "/images/screening/blood-count.png",
  },
  diabetes: {
    label: "Diabetes testing",
    description: "Fasting test to measure blood glucose.",
    image: "/images/screening/diabetes.png",
  },
  thyroid: {
    label: "Thyroid testing",
    description: "Thyroid profile for evaluating thyroid function.",
    image: "/images/screening/thyroid.png",
  },
  heart: {
    label: "Heart health",
    description: "Lipid panel related to heart health.",
    image: "/images/screening/heart.png",
  },
  organ: {
    label: "Kidney testing",
    description: "Kidney function blood test.",
    image: "/images/screening/kidney.png",
  },
  vitamin: {
    label: "Vitamin testing",
    description: "Blood test to measure vitamin D levels.",
    image: "/images/screening/vitamin-d.png",
  },
} satisfies Record<(typeof tests)[number]["category"], { label: string; description: string; image: string }>;

const laboratoryServices = tests.map((test) => {
  const details = testDetails[test.category];
  return {
    id: test.code,
    category: "laboratory" as const,
    title: test.name,
    label: details.label,
    description: details.description,
    image: details.image,
    imageFit: "contain" as const,
    details: `${test.sampleType} · ${test.time}`,
    href: "/tests",
    action: "Browse tests",
  };
});

const otherServices = [
  {
    id: "home-collection",
    category: "collection" as const,
    title: "Home sample collection",
    label: "Home collection",
    description: "Arrange a convenient at-home sample collection with our team.",
    image: "/images/jrl-hero-home-collection.png",
    imageFit: "cover" as const,
    href: "/home-collection",
    action: "Request collection",
  },
  {
    id: "health-packages",
    category: "packages" as const,
    title: "Health packages",
    label: "Preventive screening",
    description: "Compare JRL packages designed around common health needs.",
    image: "/images/screening/health-package.png",
    imageFit: "contain" as const,
    href: "/packages",
    action: "View packages",
  },
  {
    id: "report-support",
    category: "reports" as const,
    title: "Digital report support",
    label: "Patient support",
    description: "Contact our team for help accessing an available report.",
    image: "/images/jrl-hero-digital-reports.png",
    imageFit: "cover" as const,
    href: "/contact",
    action: "Get report help",
  },
];

const services = [...laboratoryServices, ...otherServices];

export function ServicesDirectory() {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<"all" | ServiceCategory>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);
  const filterDrawer = useMobileFilterDrawer();

  const filteredServices = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return services.filter((service) => {
      const matchesFilter = activeFilter === "all" || service.category === activeFilter;
      const matchesQuery =
        !normalizedQuery ||
        `${service.title} ${service.label} ${service.description}`.toLowerCase().includes(normalizedQuery);
      return matchesFilter && matchesQuery;
    });
  }, [activeFilter, query]);
  const totalPages = Math.max(1, Math.ceil(filteredServices.length / pageSize));
  const activePage = Math.min(currentPage, totalPages);
  const visibleServices = filteredServices.slice((activePage - 1) * pageSize, activePage * pageSize);
  const firstResult = filteredServices.length === 0 ? 0 : (activePage - 1) * pageSize + 1;
  const lastResult = Math.min(activePage * pageSize, filteredServices.length);

  return (
    <section className={styles.directory} aria-label="Services directory">
      <div className={styles.directoryInner}>
        <div className={styles.directoryToolbar}>
          <label className={styles.entriesToolbar}>
            Show
            <select
              aria-label="Services per page"
              value={pageSize}
              onChange={(event) => {
                setPageSize(Number(event.target.value));
                setCurrentPage(1);
              }}
            >
              <option value={6}>6</option>
              <option value={9}>9</option>
              <option value={12}>12</option>
            </select>
            entries
          </label>
          <div className={styles.searchControls}>
            <label className={styles.searchField}>
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <circle cx="10.8" cy="10.8" r="6.8" />
                <path d="m16 16 4.5 4.5" />
              </svg>
              <span className="sr-only">Search services</span>
              <input
                type="search"
                placeholder="Search services..."
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setCurrentPage(1);
                }}
              />
            </label>
            <button
              className={styles.mobileFilterToggle}
              type="button"
              aria-label={activeFilter !== "all" ? "Filters, 1 active" : "Filters"}
              aria-expanded={filterDrawer.isOpen}
              aria-controls="service-filter-panel"
              onClick={filterDrawer.open}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M4 7h9m4 0h3M4 17h3m4 0h9" />
                <circle cx="15" cy="7" r="2" />
                <circle cx="9" cy="17" r="2" />
              </svg>
              {activeFilter !== "all" && <span aria-hidden="true">1</span>}
            </button>
          </div>
        </div>

        <div className={styles.catalogueLayout}>
          {filterDrawer.isOpen && (
            <button
              className={styles.filterOverlay}
              type="button"
              aria-label="Close service filters"
              onClick={filterDrawer.close}
            />
          )}
          <aside
            id="service-filter-panel"
            className={`${styles.filterPanel} ${filterDrawer.isOpen ? styles.filterPanelOpen : ""}`}
            aria-label="Service filters"
            role={filterDrawer.isOpen ? "dialog" : undefined}
            aria-modal={filterDrawer.isOpen ? true : undefined}
          >
            <div className={styles.filterPanelHeading}>
              <strong>Filters</strong>
              <button
                className={styles.filterClose}
                type="button"
                aria-label="Close service filters"
                onClick={filterDrawer.close}
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="m6 6 12 12M18 6 6 18" />
                </svg>
              </button>
              {activeFilter !== "all" && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveFilter("all");
                    setCurrentPage(1);
                  }}
                >
                  Clear
                </button>
              )}
            </div>
            <div className={styles.filterList} role="group" aria-label="Filter services">
              {filters.map((filter) => (
                <button
                  type="button"
                  className={`${styles.filterButton} ${activeFilter === filter.id ? styles.filterActive : ""}`}
                  aria-pressed={activeFilter === filter.id}
                  key={filter.id}
                  onClick={() => {
                    setActiveFilter(filter.id);
                    setCurrentPage(1);
                    filterDrawer.close();
                  }}
                >
                  <span aria-hidden="true" />
                  {filter.label}
                </button>
              ))}
            </div>
          </aside>

          <div className={styles.resultsArea}>
            <p className={styles.resultCount} aria-live="polite">
              Showing {firstResult}–{lastResult} of {filteredServices.length}{" "}
              {filteredServices.length === 1 ? "service" : "services"}
            </p>

            {filteredServices.length > 0 ? (
              <>
                <div className={styles.serviceGrid}>
                  {visibleServices.map((service) => (
                    <article className={styles.serviceCard} key={service.id}>
                      <div className={`${styles.serviceImage} ${service.imageFit === "contain" ? styles.serviceImageContain : ""}`}>
                        <Image
                          src={service.image}
                          alt=""
                          fill
                          sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 33vw"
                        />
                      </div>
                      <div className={styles.serviceContent}>
                        <span className={styles.serviceLabel}>{service.label}</span>
                        <h3>{service.title}</h3>
                        <p>{service.description}</p>
                        {"details" in service && <small className={styles.serviceDetails}>{service.details}</small>}
                        <Link className={styles.cardLink} href={service.href}>
                          {service.action} <span aria-hidden="true">→</span>
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
                {totalPages > 1 && (
                  <nav className={styles.pagination} aria-label="Service pages">
                    <button
                      type="button"
                      onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                      disabled={activePage === 1}
                    >
                      Previous
                    </button>
                    {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
                      <button
                        type="button"
                        className={activePage === page ? styles.activePage : ""}
                        aria-current={activePage === page ? "page" : undefined}
                        aria-label={`Page ${page}`}
                        key={page}
                        onClick={() => setCurrentPage(page)}
                      >
                        {page}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
                      disabled={activePage === totalPages}
                    >
                      Next
                    </button>
                  </nav>
                )}
              </>
            ) : (
              <div className={styles.emptyState}>
                <strong>No matching services</strong>
                <p>Try a different search or select another category.</p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setActiveFilter("all");
                    setCurrentPage(1);
                  }}
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
