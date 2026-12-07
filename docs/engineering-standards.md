# JRL Senior Next.js Engineering Standard

Status: approved baseline for all implementation work. These rules apply unless an architecture decision record documents a justified exception.

## 1. Project foundation

- [ ] Next.js App Router with the current approved stable release
- [ ] Strict TypeScript; no unjustified `any`
- [ ] ESLint and Prettier configured with non-conflicting rules
- [ ] Path aliases such as `@/components` and `@/features`
- [ ] Typed, schema-validated environment configuration
- [ ] Separate `.env.example`; never commit secrets or patient data
- [ ] Husky and lint-staged for fast pre-commit checks
- [ ] Lockfile committed and Node/package-manager versions pinned
- [ ] GitHub Actions for type-checking, linting, testing, and production builds
- [ ] Dependabot or equivalent dependency-update policy

## 2. Architecture

- [ ] Feature-based architecture with clear ownership boundaries
- [ ] Server Components by default
- [ ] Client Components only at the smallest interactive boundary
- [ ] Business rules separated from rendering and transport concerns
- [ ] Shared primitives centralized; feature-specific UI stays with its feature
- [ ] No duplicated business logic or validation contracts
- [ ] Dependency direction is explicit and free of circular imports
- [ ] External systems are accessed through adapters/services
- [ ] Architecture decisions recorded in `docs/decisions/`
- [ ] Prefer a modular monolith until scale proves another architecture is needed

## 3. Standard source structure

```text
src/
├── app/                 # routes, layouts, metadata, route handlers
├── features/            # domain-oriented feature modules
├── components/
│   └── ui/              # shared design-system primitives
├── hooks/               # truly shared React hooks
├── services/            # integrations and application services
├── lib/                 # configured libraries and infrastructure helpers
├── utils/               # small pure utilities
├── types/               # cross-feature types only
├── constants/           # stable shared constants
├── validations/         # shared validation schemas
├── i18n/                # locale config, dictionaries, translation utilities
└── styles/              # global styles and design tokens
```

Each feature may contain its own `components`, `actions`, `queries`, `schemas`, `types`, and tests. Avoid dumping unrelated code into global folders.

## 4. Design system

- [x] Brand color tokens defined
- [x] Typography, spacing, radius, and shadow scales defined
- [x] Motion durations and reduced-motion behavior defined
- [x] Responsive breakpoints finalized
- [ ] Component variants use tokens rather than arbitrary values
- [ ] Component documentation and usage examples maintained
- [ ] Dark mode is added only if approved as a product requirement
- [ ] Visual regression checks cover critical shared components

## 5. Core UI library

- [ ] Button and icon button
- [ ] Input, textarea, select, checkbox, and radio
- [ ] Field wrapper, label, description, and validation message
- [ ] Badge and status indicator
- [ ] Card
- [ ] Dialog, alert dialog, and drawer
- [ ] Dropdown and tooltip
- [ ] Table and responsive data presentation
- [ ] Pagination
- [ ] Tabs
- [ ] Skeleton and loader
- [ ] Empty, error, and permission-denied states
- [ ] Toast or non-blocking notification
- [ ] Accessible language switcher

Use accessible primitives from shadcn/ui/Radix where appropriate, but keep JRL styling and APIs under project control.

## 6. Component rules

- [ ] One clear responsibility per component
- [ ] Prefer composition to deeply nested conditionals
- [ ] Treat 150 lines as a review signal, not an arbitrary correctness rule
- [ ] Extract behavior based on cohesion, not line count alone
- [ ] Strong, narrow TypeScript props
- [ ] Avoid boolean-prop explosions; use explicit variants
- [ ] Avoid prop drilling through several unrelated layers
- [ ] No side effects during render
- [ ] Names describe domain intent rather than implementation detail
- [ ] Accessibility is part of the component contract

## 7. State management

- [ ] URL state for filters, pagination, search, and shareable views
- [ ] Local UI state with React state when possible
- [ ] React Hook Form for non-trivial forms
- [ ] Server state remains on the server by default
- [ ] TanStack Query only for genuinely client-driven server state
- [ ] Zustand only for justified cross-tree client state
- [ ] Avoid unnecessary Context providers and duplicated cached state
- [ ] Never place secrets or sensitive report contents in persistent browser storage

## 8. Forms and mutations

- [ ] Shared Zod schema for authoritative input validation
- [ ] Validate again on the server regardless of client validation
- [ ] Accessible field-level and form-level errors
- [ ] Pending, success, failure, and retry states
- [ ] Prevent accidental duplicate submissions
- [ ] Idempotency for bookings and other sensitive mutations
- [ ] CSRF protection where the authentication model requires it
- [ ] Rate limits and bot protection on public forms
- [ ] Consent language and privacy notice where personal data is collected

## 9. Data fetching and caching

- [ ] Fetch on the server when possible
- [ ] Explicit caching and revalidation policy per data source
- [ ] Loading, error, empty, stale, and unavailable states
- [ ] Timeouts and bounded retries for integrations
- [ ] No silent infinite retries
- [ ] Avoid waterfalls; parallelize independent requests
- [ ] Invalidate cached data after relevant mutations
- [ ] Sensitive patient data must never enter shared/public caches

## 10. Database and persistence

- [ ] PostgreSQL with Prisma or Drizzle selected through an architecture decision
- [ ] UUID or another non-enumerable identifier for externally referenced records
- [ ] Foreign keys and database-level constraints
- [ ] Indexes justified by real query patterns
- [ ] Transactions for multi-step consistency
- [ ] Cursor pagination for large or frequently changing datasets
- [ ] Migration files reviewed and tested before production
- [ ] Forward and rollback/recovery plan for risky migrations
- [ ] Seed data contains no real patient information
- [ ] Automated backups and regularly tested restoration
- [ ] Audit logs for report access and sensitive administrative changes
- [ ] Retention and deletion policies implemented, not merely documented

## 11. API and server-action design

- [ ] Consistent success and error model
- [ ] Input validation at every trust boundary
- [ ] Authentication and authorization are separate checks
- [ ] Object-level authorization prevents cross-patient access
- [ ] Stable error codes; do not expose stack traces or internals
- [ ] Appropriate HTTP status codes for route handlers
- [ ] Idempotency for externally retried operations
- [ ] Rate limits by operation and risk
- [ ] Version public/external APIs when compatibility matters
- [ ] OpenAPI or equivalent documentation for integration-facing endpoints

## 12. Internationalization

- [ ] English, Nepali, and Maithili routing strategy defined
- [ ] Stable translation keys; no hard-coded user-facing copy in components
- [ ] Locale-aware metadata, dates, numbers, and currency
- [ ] Language selection persists without trapping users in redirects
- [ ] Missing translations fail visibly during development
- [ ] Medical translations receive human review
- [ ] Fonts and layouts tested with Devanagari content
- [ ] Locale-specific sitemap and canonical/hreflang metadata

## 13. Tailwind CSS standards

- [ ] Mobile-first styling
- [ ] Use project tokens and consistent spacing
- [ ] Avoid arbitrary values unless documented by a genuine design need
- [ ] Avoid unmaintainable class strings; use variants/composition helpers
- [ ] Keep responsive breakpoints consistent
- [ ] Do not hide semantic problems behind utility classes
- [ ] Remove unused legacy styles when components change

## 14. Responsive behavior

- [ ] Mobile, tablet, desktop, and wide-desktop layouts defined
- [ ] Touch targets are at least 44×44px
- [ ] Responsive typography preserves readable line lengths
- [ ] Tables have an intentional small-screen alternative
- [ ] Forms work with mobile keyboards and autofill
- [ ] Test common low-cost Android viewport sizes
- [ ] No horizontal page scrolling at supported widths

## 15. Performance

- [ ] Performance budgets defined before implementation
- [ ] `next/image` for appropriate raster images
- [ ] `next/font` or equivalent optimized local font delivery
- [ ] Minimal client JavaScript and hydration
- [ ] Lazy-load genuinely heavy, below-the-fold features
- [ ] Avoid premature memoization; measure before optimizing
- [ ] Monitor route and component bundle sizes
- [ ] Prevent layout shift with reserved media dimensions
- [ ] Optimize Core Web Vitals on representative mobile networks
- [ ] Database queries and third-party calls have observable latency

## 16. Accessibility

- [ ] Target WCAG 2.2 AA
- [ ] Semantic HTML before ARIA
- [ ] Full keyboard operation and logical focus order
- [ ] Visible focus states
- [ ] Programmatic labels and useful error associations
- [ ] Meaningful alternative text; decorative images ignored correctly
- [ ] Color is never the only carrier of meaning
- [ ] Dialog focus management and escape behavior tested
- [ ] Reduced-motion preferences respected
- [ ] Automated checks supplemented by manual keyboard and screen-reader testing

## 17. Security and privacy

- [ ] Threat model completed for booking, home collection, and reports
- [ ] Secrets remain server-side and are rotated safely
- [ ] Secure cookies, session expiry, and administrator MFA
- [ ] Role- and object-level authorization
- [ ] XSS, CSRF, injection, open-redirect, and upload defenses
- [ ] Strict security headers and Content Security Policy
- [ ] File type, size, and malware controls for uploads
- [ ] Reports use non-enumerable identifiers and short-lived access
- [ ] Sensitive values are redacted from logs, analytics, and error tools
- [ ] Dependency vulnerability scanning and patch policy
- [ ] Abuse prevention and incident-response procedure
- [ ] Security review before online report access is enabled

## 18. Code quality

- [ ] Meaningful domain-oriented naming
- [ ] No magic numbers or scattered business constants
- [ ] Small cohesive functions with explicit inputs and outputs
- [ ] Dead code and obsolete flags removed
- [ ] Comments explain why, not what the code already states
- [ ] No ignored TypeScript or lint errors without documented reasons
- [ ] Errors preserve useful context without leaking sensitive data
- [ ] Refactoring does not mix with unrelated feature changes

## 19. Testing strategy

- [ ] Unit tests for business rules and pure transformations
- [ ] Component tests for shared interactive components
- [ ] Integration tests for database and service boundaries
- [ ] API/server-action tests for validation and authorization
- [ ] End-to-end tests for critical flows
- [ ] Accessibility tests for critical components and routes
- [ ] Security regression tests for patient/report isolation
- [ ] Translation and locale-routing tests
- [ ] Tests remain deterministic and independent
- [ ] Test data is synthetic and privacy-safe

Critical flows include appointment booking, home-collection requests, test search, contact submission, administrator access, and secure report retrieval.

## 20. Observability and operations

- [ ] Structured logs with request correlation IDs
- [ ] Patient data and tokens excluded or redacted from logs
- [ ] Error monitoring with release/version context
- [ ] Uptime and synthetic critical-flow monitoring
- [ ] Health/readiness checks where appropriate
- [ ] Alerts are actionable and have an owner
- [ ] Deployment, migration, and security events are auditable
- [ ] Backup restoration and disaster recovery tested
- [ ] Domain, TLS certificate, and integration-expiry monitoring

## 21. Documentation

- [ ] README with prerequisites, setup, scripts, and troubleshooting
- [ ] Complete `.env.example` with safe descriptions
- [ ] Architecture overview and dependency boundaries
- [ ] Architecture decision records
- [ ] Database and migration notes
- [ ] External integration and API documentation
- [ ] Feature-level documentation for complex workflows
- [ ] Deployment, rollback, backup, and incident runbooks
- [ ] Content and translation maintenance guide

## 22. Definition of done

A feature is not complete until:

- [ ] Acceptance criteria are satisfied
- [ ] Types, lint, tests, and production build pass
- [ ] Loading, empty, error, and permission states exist where relevant
- [ ] Responsive and keyboard behavior are verified
- [ ] Authorization and privacy impact are reviewed
- [ ] Translatable copy and metadata are included
- [ ] Observability is sufficient to diagnose failures
- [ ] Documentation is updated
- [ ] No known critical or high-severity vulnerability remains
- [ ] Product owner or designated approver accepts the result

## 23. Approved default stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui with project-owned wrappers
- React Hook Form
- Zod
- TanStack Query when client server-state is justified
- Zustand when lightweight global client-state is justified
- PostgreSQL
- Prisma or Drizzle after an explicit decision
- Redis only when a measured use case requires it
- Docker for reproducible supporting services and deployment where appropriate
- GitHub Actions for continuous integration and deployment

## Engineering mindset

- Optimize for correctness, clarity, maintainability, and patient privacy.
- Prefer simplicity over cleverness.
- Build coherent systems rather than isolated pages.
- Make change safe through boundaries, tests, and observability.
- Design for likely growth without speculative overengineering.
- Reduce technical debt continuously.
- Leave every touched area easier to understand than before.
