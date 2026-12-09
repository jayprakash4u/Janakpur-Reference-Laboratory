"use client";

import { useMemo, useState } from "react";
import { packages } from "./package-data";
import styles from "./page.module.css";
import { useMobileFilterDrawer } from "@/hooks/use-mobile-filter-drawer";
import { ItemDetailsButton } from "@/components/details/item-details-button";
import { AppointmentBookingButton } from "@/components/booking/appointment-booking";

const filters = [
  ["all", "All packages"], ["complete", "Complete health"], ["diabetes", "Diabetes"], ["heart", "Heart health"], ["women", "Women’s health"],
] as const;

type Filter = (typeof filters)[number][0];

function SearchIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>;
}

function CheckIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 4 4L19 6" /></svg>;
}

export function PackageCatalogue() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);
  const filterDrawer = useMobileFilterDrawer();

  const visiblePackages = useMemo(() => {
    const search = query.trim().toLowerCase();
    return packages.filter((pkg) => {
      const matchesFilter = filter === "all" || pkg.category === filter;
      const searchable = `${pkg.name} ${pkg.eyebrow} ${pkg.features.join(" ")}`.toLowerCase();
      return matchesFilter && (!search || searchable.includes(search));
    });
  }, [filter, query]);

  const pageCount = Math.max(1, Math.ceil(visiblePackages.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const paginatedPackages = visiblePackages.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <>
      <div className={styles.finder}>
        <div className={styles.entriesToolbar}>
          <label>
            Show
            <select
              value={pageSize}
              onChange={(event) => {
                setPageSize(Number(event.target.value));
                setPage(1);
              }}
            >
              <option value={2}>2</option>
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
            entries
          </label>
        </div>
        <div className={styles.searchControls}>
          <label className={styles.searchField}>
            <span className="sr-only">Search health packages</span>
            <SearchIcon />
            <input value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} type="search" placeholder="Search package or included test" />
            {query && <button type="button" onClick={() => { setQuery(""); setPage(1); }} aria-label="Clear package search">Clear</button>}
          </label>
          <button
            className={styles.mobileFilterToggle}
            type="button"
            aria-label={filter !== "all" ? "Filters, 1 active" : "Filters"}
            aria-expanded={filterDrawer.isOpen}
            aria-controls="package-filter-panel"
            onClick={filterDrawer.open}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M4 7h9m4 0h3M4 17h3m4 0h9" />
              <circle cx="15" cy="7" r="2" />
              <circle cx="9" cy="17" r="2" />
            </svg>
            {filter !== "all" && <span aria-hidden="true">1</span>}
          </button>
        </div>
      </div>

      <div className={styles.catalogueLayout}>
        {filterDrawer.isOpen && (
          <button
            className={styles.filterOverlay}
            type="button"
            aria-label="Close package filters"
            onClick={filterDrawer.close}
          />
        )}
        <aside
          id="package-filter-panel"
          className={`${styles.filterPanel} ${filterDrawer.isOpen ? styles.filterPanelOpen : ""}`}
          aria-label="Package filters"
          role={filterDrawer.isOpen ? "dialog" : undefined}
          aria-modal={filterDrawer.isOpen ? true : undefined}
        >
          <div className={styles.filterPanelHeading}>
            <strong>Filters</strong>
            <button
              className={styles.filterClose}
              type="button"
              aria-label="Close package filters"
              onClick={filterDrawer.close}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            </button>
            {filter !== "all" && <button type="button" onClick={() => { setFilter("all"); setPage(1); }}>Clear</button>}
          </div>
          <div className={styles.filterGroup}>
            {filters.map(([value, label]) => <button key={value} type="button" onClick={() => { setFilter(value); setPage(1); filterDrawer.close(); }} aria-pressed={filter === value}><span aria-hidden="true" />{label}</button>)}
          </div>
        </aside>

        <div className={styles.resultsArea}>
          {visiblePackages.length ? (
            <div className={styles.grid}>
              {paginatedPackages.map((pkg) => (
                <article className={styles.card} id={pkg.id} key={pkg.id}>
                  <div className={styles.packageHeading}>
                    <h3>{pkg.name}</h3>
                    <span className={styles.packageEyebrow}>{pkg.eyebrow}</span>
                    <div className={pkg.discountPrice ? `${styles.packagePriceBadge} ${styles.packageDiscountBadge}` : styles.packagePriceBadge}>
                      {pkg.discountPrice ? (
                        <>
                          <span><small>Current price</small><s>Rs. {pkg.price}</s></span>
                          <strong>Discounted price: Rs. {pkg.discountPrice}</strong>
                        </>
                      ) : (
                        <>Rs. {pkg.price}</>
                      )}
                    </div>
                  </div>
                  <ul>{pkg.features.map((feature) => <li key={feature}><span><CheckIcon /></span>{feature}</li>)}</ul>
                  <div className={styles.cardFooter}>
                    <ItemDetailsButton className={styles.detailsButton} title={pkg.name} price={pkg.discountPrice ?? pkg.price} features={pkg.features} label="View details" item={{ id: pkg.id, kind: "package", name: pkg.name, price: pkg.discountPrice ?? pkg.price }} />
                    <AppointmentBookingButton className={styles.bookButton} item={{ id: pkg.id, kind: "package", name: pkg.name, price: pkg.discountPrice ?? pkg.price }}>Book package <span aria-hidden="true">→</span></AppointmentBookingButton>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className={styles.emptyState}><strong>No matching packages</strong><p>Try another test name or clear the selected filter.</p><button type="button" onClick={() => { setQuery(""); setFilter("all"); setPage(1); }}>Show all packages</button></div>
          )}
          {visiblePackages.length > 0 && (
            <nav className={styles.pagination} aria-label="Health package pages">
              <button type="button" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}>Prev</button>
              {Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => (
                <button
                  type="button"
                  key={number}
                  className={number === currentPage ? styles.activePage : undefined}
                  aria-current={number === currentPage ? "page" : undefined}
                  onClick={() => setPage(number)}
                >
                  {number}
                </button>
              ))}
              <button type="button" disabled={currentPage === pageCount} onClick={() => setPage(currentPage + 1)}>Next</button>
            </nav>
          )}
        </div>
      </div>

    </>
  );
}
