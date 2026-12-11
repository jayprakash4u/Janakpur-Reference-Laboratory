"use client";

import { useEffect, useMemo, useState } from "react";
import { useMobileFilterDrawer } from "@/hooks/use-mobile-filter-drawer";
import { tests } from "./test-data";
import styles from "./page.module.css";
import clean from "./clean.module.css";
import { ItemDetailsButton } from "@/components/details/item-details-button";
import { AppointmentBookingButton } from "@/components/booking/appointment-booking";

const filters = [
  ["all", "All tests"],
  ["blood", "Blood health"],
  ["diabetes", "Diabetes"],
  ["thyroid", "Thyroid"],
  ["heart", "Heart health"],
  ["organ", "Organ function"],
  ["vitamin", "Vitamins"],
] as const;

type Filter = (typeof filters)[number][0];

export function TestCatalogue() {
  const [q, setQ] = useState("");
  const [f, setF] = useState<Filter>("all");
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);
  const filterDrawer = useMobileFilterDrawer();

  useEffect(() => {
    const initialQuery = new URLSearchParams(window.location.search).get("q");
    if (initialQuery) setQ(initialQuery);
  }, []);

  const visible = useMemo(
    () =>
      tests.filter(
        (t) =>
          (f === "all" || t.category === f) &&
          `${t.name} ${t.code}`.toLowerCase().includes(q.trim().toLowerCase()),
      ),
    [q, f],
  );

  const pageCount = Math.max(1, Math.ceil(visible.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const paginated = visible.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <>
      <div className={clean.catalogueToolbar}>
        <div className={clean.entriesToolbar}>
          <label>
            Show
            <select
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setPage(1);
              }}
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
            entries
          </label>
        </div>
        <div className={clean.searchControls}>
          <div className={`${styles.search} ${clean.search}`}>
            <label>
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
              </svg>
              <input
                type="search"
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setPage(1);
                }}
                placeholder="Search tests"
              />
              {q && (
                <button
                  onClick={() => {
                    setQ("");
                    setPage(1);
                  }}
                  type="button"
                >
                  Clear
                </button>
              )}
            </label>
          </div>
          <button
            className={`${styles.mobileFilterToggle} ${clean.mobileFilterToggle}`}
            type="button"
            aria-label={f !== "all" ? "Filters, 1 active" : "Filters"}
            aria-expanded={filterDrawer.isOpen}
            aria-controls="test-filter-panel"
            onClick={filterDrawer.open}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M4 7h9m4 0h3M4 17h3m4 0h9" />
              <circle cx="15" cy="7" r="2" />
              <circle cx="9" cy="17" r="2" />
            </svg>
            {f !== "all" && <span aria-hidden="true">1</span>}
          </button>
        </div>
      </div>

      <div className={`${styles.layout} ${clean.layout}`}>
        {filterDrawer.isOpen && (
          <button
            className={styles.filterOverlay}
            type="button"
            aria-label="Close test filters"
            onClick={filterDrawer.close}
          />
        )}
        <aside
          id="test-filter-panel"
          className={`${styles.filterPanel} ${filterDrawer.isOpen ? styles.filterPanelOpen : ""}`}
          role={filterDrawer.isOpen ? "dialog" : undefined}
          aria-modal={filterDrawer.isOpen ? true : undefined}
          aria-label="Test filters"
        >
          <div className={styles.filterHead}>
            <strong>Filters</strong>
            <button
              className={styles.filterClose}
              type="button"
              aria-label="Close test filters"
              onClick={filterDrawer.close}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            </button>
            {f !== "all" && (
              <button
                onClick={() => {
                  setF("all");
                  setPage(1);
                }}
                type="button"
              >
                Clear
              </button>
            )}
          </div>
          <div className={`${styles.filters} ${clean.filters}`}>
            {filters.map(([v, l]) => (
              <button
                key={v}
                onClick={() => {
                  setF(v);
                  setPage(1);
                  filterDrawer.close();
                }}
                aria-pressed={f === v}
                type="button"
              >
                <i />
                {l}
              </button>
            ))}
          </div>
        </aside>

        <div className={styles.results}>
          {paginated.length ? (
            <div className={`${styles.list} ${clean.testGrid}`}>
              {paginated.map((t) => (
                <article className={clean.testCard} key={t.code}>
                  <div className={clean.cardHeading}>
                    <h3>{t.name}</h3>
                  </div>
                  <p className={clean.turnaround}>Reports in <strong>{t.time}</strong></p>
                  <div className={clean.sampleDetails}>
                    <div className={clean.sampleType}>
                      <span>Sample type</span>
                      <strong>{t.sampleType}</strong>
                    </div>
                    <div className={clean.gender}>
                      <span>Gender</span>
                      <strong>{t.gender}</strong>
                    </div>
                  </div>
                  <div className={clean.testDetails}>
                    <div className={clean.parameters}>
                      <small>Test</small>
                      <span>{t.code}</span>
                    </div>
                  </div>
                  <div className={clean.price}>Rs. {t.price}</div>
                  <div className={clean.cardFooter}>
                    <ItemDetailsButton
                      title={t.name}
                      price={t.price}
                      label="View details"
                      item={{ id: t.code.toLowerCase(), kind: "test", name: t.name, price: t.price, code: t.code }}
                      facts={[
                        { label: "Test code", value: t.code },
                        { label: "Sample type", value: t.sampleType },
                        { label: "For", value: t.gender },
                        { label: "Report time", value: t.time },
                      ]}
                    />
                    <AppointmentBookingButton item={{ id: t.code.toLowerCase(), kind: "test", name: t.name, price: t.price, code: t.code }}>
                      <span>Book test</span>
                      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </AppointmentBookingButton>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className={styles.empty}>
              <strong>No tests found</strong>
              <button
                onClick={() => {
                  setQ("");
                  setF("all");
                  setPage(1);
                }}
                type="button"
              >
                Show all tests
              </button>
            </div>
          )}

          {visible.length > 0 && (
            <nav className={clean.pagination} aria-label="Test catalogue pages">
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() => setPage(currentPage - 1)}
              >
                Prev
              </button>
              {Array.from({ length: pageCount }, (_, i) => i + 1).map((number) => (
                <button
                  type="button"
                  key={number}
                  className={number === currentPage ? clean.activePage : undefined}
                  aria-current={number === currentPage ? "page" : undefined}
                  onClick={() => setPage(number)}
                >
                  {number}
                </button>
              ))}
              <button
                type="button"
                disabled={currentPage === pageCount}
                onClick={() => setPage(currentPage + 1)}
              >
                Next
              </button>
            </nav>
          )}
        </div>
      </div>
    </>
  );
}
