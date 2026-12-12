# Architecture notes and early decision record

## Proposed stack (not yet implemented)
- ASP.NET Core Web API, C#, .NET version supported at implementation time.
- React + TypeScript + Vite with accessible semantic HTML.
- Later: EF Core, PostgreSQL, migrations, transactional posting.
- xUnit for backend tests; Vitest + React Testing Library for frontend.
- API descriptions using OpenAPI; request validation and structured problem responses.

## Decisions
**ADR-001: accounting-first.** Build conventional, deterministic accounting rules before AI.

**ADR-002: modular monolith.** Begin in a single backend process and database to simplify consistent posting; consider distribution only after usage demands it.

**ADR-003: small vertical slices.** Every issue is 1 learning concept + 1 small engineering outcome + tests. Pure learning/documentation issues are valid.

**ADR-004: no premature persistence.** Start with illustrative DTOs, pure functions and in-memory examples. Introduce real persistence in dedicated small issues; label demo-only behaviour clearly.

**ADR-005: security by design.** Later enforce tenant boundaries, authentication, authorisation, immutable audit logging and period locking. The initial demo must not be exposed as a live financial service.

## Candidate modules
Company; Financial Periods; Chart of Accounts; Journals; GL; Trial Balance; Parties; Sales; Purchases; Inventory; Banking; Taxes; Reporting; Controls; optional AI.

## Initial API illustrations
- GET /api/learning/account-types — static catalog (educational)
- GET /api/learning/accounting-equation — static example
- GET /api/accounts — account list (future)
- POST /api/journal-vouchers — draft journal (future)

## Quality controls before any real posting
- Dr = Cr, transaction scope, correct account types, valid periods.
- Currency-safe decimals, transaction rollback and idempotency.
- Audit logs, authorisation, clear correction/reversal rules.
- GL integration tests, and independent spreadsheet reconciliation.

## Design notes
Do not represent issue examples as finished tax/accounting software. Decide when to introduce a domain model, EF Core, API contracts and React routing as focused issues; record each major choice here.
