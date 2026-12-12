# Accounting-First Inventory & Accounting ERP

> **Learning priority 1:** understand accounting through examples and manual practice.  
> **Priority 2:** build a reliable accounting product with **ASP.NET Core Web API + React**.  
> **Priority 3:** investigate AI only after a real accounting/business workflow exists and its pain points are understood.

**Status:** educational, incremental product under development; not production-ready accounting/tax software. This repository starts from an empty baseline. The project name is aspirational: "Agentic" does **not** mean AI is a prerequisite.

## Why we are building this

Learn accounting like an accountant; practise transactions in Excel; observe TallyPrime, ERPNext and Zoho Books; turn each concept into a **tiny, testable GitHub issue**; revise C#/.NET APIs and React while implementing; then evaluate if automation or AI adds value. **No time pressure and no AI-first deadlines.**

**Initial business case:** a fictional Indian trading business, *Sri Sai Office Supplies*, with INR books. India/GST-specific examples are **learning scenarios**, not filing guidance. Validate real compliance against current official guidance and a qualified CA.

## Start here — the learning loop

For every issue:
1. **Learn** a single accounting rule or business term.
2. **Practise manually** using 3–5 transactions in paper/Excel; keep the expected result.
3. **Research** how a mature product handles the same concept.
4. **Implement** the smallest usable slice in ASP.NET Core + React (or a documentation/console-only exercise when appropriate).
5. **Test** normal, boundary and invalid cases; no floating-point currency arithmetic.
6. **Reflect:** explain the accounting rule, endpoint/component learned and screenshots/sample requests in the PR.
7. **Close the issue** after merging and record learning evidence. Move to the next issue only when comfortable.

Issue size target: one small learning outcome, one API or React component, 1–3 focused tests; split anything larger. Do not build a full module in one issue.

## First issues

See [GitHub Issues](../../issues) for the current work queue; start with the **lowest-numbered open issue**. Each issue contains a concept to learn, small practical exercise, implementation steps, acceptance criteria, and PR evidence. Future issues should be created **just in time**, not all at once.

## Product scope & feature roadmap (milestones, NOT deadlines)

| Stage | Accounting to master | Product capabilities | Minimum learning demonstration |
| --- | --- | --- | --- |
| 0. Foundations | Accounting equation; asset, liability, equity, income, expense; debit/credit | Repo workflow, basic .NET API, React scaffold | Explain 5 sample transactions and render a static accounting equation |
| 1. Company setup | Legal entity, financial year, books and base currency | Company profile, INR settings, accounting periods | Create fictional company and identify its financial year |
| 2. Chart of accounts | Classification, normal balances, account hierarchy | Account types, groups, account list, validation | Categorise Cash, Bank, Capital, Sales, Rent |
| 3. Journal vouchers | Double entry, debit and credit, narration | Draft journal, lines, balanced-entry validation, posting | Record capital introduction and rent paid |
| 4. General ledger | Posting, running balances, opening balances | GL entries, account ledger, audit references | Reconcile journal with individual ledgers |
| 5. Trial balance | Total debits and credits; limitations of TB | As-of-date trial balance; period checks | Sum debits equals sum credits |
| 6. Cash & bank | Cash book, bank book, receipts, payments, contra | Cash/bank masters, receipts, payments | Record supplier payment and customer receipt |
| 7. Parties / AR / AP | Credit sales/purchases, advances, settlement, ageing | Customer/supplier, invoices, allocation, ageing | Trace an unpaid invoice until settled |
| 8. Sales | Quotes, orders, invoicing, returns, discounts | Sales orders/invoices, credit notes | Derive journal effects from a sale |
| 9. Purchases | Procurement, receipt, invoices, returns | Supplier invoice, purchase order, receipt, debit note | Match supplier invoice to receipt |
| 10. Inventory | Units, warehouses, valuation, stock and COGS | Item master, stock ledger, FIFO or weighted average | Reconcile quantity/value with accounting ledger |
| 11. Banking | Bank statements, reconciliation, unmatched items | CSV import, matching, reconciliation | Explain why bank and books differ |
| 12. India taxation | GST, place of supply, ITC, TDS/TCS | Effective-dated tax settings, registers, reports, integrations | Simulate intra/inter-state examples; CA review |
| 13. Fixed assets | Capitalisation, depreciation, disposal | Fixed asset register and schedules | Prepare depreciation journal |
| 14. Statements | P&L, balance sheet, cash flow | Drill-down reports, exports | Reconcile reports with trial balance |
| 15. Controls | Approvals, period closure, reversals, traceability | RBAC, immutable audit events, close/reopen workflow | Explain corrections without deleting posted history |
| 16. ERP expansion | Cost centres, budgeting, POS, manufacturing, payroll | Only after core accounting is dependable | End-to-end trading company scenario |
| 17. AI opportunity evaluation | Domain process improvement, control risk | Optional OCR, suggestions, search/RAG, anomaly detection | Compare with deterministic rules and approve before posting |

**Roadmap is exploratory:** each stage will be broken into micro-issues when the preceding concepts are understood. Feature-level commercial readiness requires much more than these lessons.

## Suggested technical architecture (decisions can change)

- **Backend:** C# / ASP.NET Core Web API; controllers/minimal APIs are both fine; layered modules, dependency injection, validation and OpenAPI.
- **Frontend:** React + TypeScript + Vite; small accessible components, API client, forms, tables and loading/error states.
- **Persistence (later):** PostgreSQL + EF Core migrations; an in-memory data store is fine for initial exercises, but never mistake it for production persistence.
- **Tests:** xUnit for backend; React Testing Library + Vitest for frontend; add integration tests when persistence arrives.
- **Architecture:** modular monolith with one transactional accounting database; avoid premature microservices.
- **Financial invariants:** balanced postings, decimal currency amounts, company isolation, period controls, no posting to group accounts, draft vs posted distinction, immutable audit/history, safe reversals, idempotent API operations.
- **AI rule:** no model output ever bypasses deterministic validation, permissions or human approval for financial postings.

## Business model and reference data

Use *Sri Sai Office Supplies* (fictional) for a consistent sequence of examples:
- Capital invested: INR 100,000 into Bank.
- Rent paid from Bank: INR 10,000.
- Computer purchased in cash: INR 30,000.
- Credit sale: INR 5,000 to Customer A (ignore tax initially).
- Supplier purchase on credit: INR 2,000 (ignore tax initially).

Use this deliberately simplified training data first; GST/stock/recognition specifics come in later milestones. Keep solutions in tests, not guessed from model output.

## Research sources

| Software | What to observe |
| --- | --- |
| [TallyPrime](https://help.tallysolutions.com/) | Indian ledgers/groups, voucher UX, reporting |
| [ERPNext](https://docs.frappe.io/erpnext) / [GitHub source](https://github.com/frappe/erpnext) | Accounting entities and posting, integrated operations |
| [Zoho Books India](https://www.zoho.com/in/books/help/) | Modern cloud UX and business flows |
| [BUSY](https://busy.in/) | Indian trading and GST workflow |
| [Marg ERP](https://margcompusoft.com/) | Retail and distribution |
| [Vyapar](https://vyaparapp.in/) | Simple invoicing and onboarding |
| [GST Portal](https://www.gst.gov.in/), [CBIC](https://cbic-gst.gov.in/), [Income Tax](https://www.incometax.gov.in/) | Current statutory source material |

Do not reproduce proprietary code, screen designs or paid course content. Study behaviour and build independently. Validate product assumptions through real users before claiming market fit.

## Learning and documentation library

- [Product vision & scope](docs/product-vision.md)
- [Accounting learning syllabus](docs/accounting-learning-path.md)
- [Domain glossary and business rules](docs/domain-glossary.md)
- [Architecture and decisions](docs/architecture.md)
- [How to write tiny issues & PR evidence](docs/contributing-learning.md)
- [AI opportunity backlog (deferred)](docs/ai-opportunities.md)

## Progress & working agreement

- **Done:** issue closed **and** learning evidence attached to a merged PR, with manual accounting exercise verified.
- **In progress:** at most one main learning issue at a time.
- **Planned:** README stages are *not* claims of implemented functionality.
- Track actual progress in [Issues](../../issues) and merged [Pull requests](../../pulls), not by marking roadmap milestones complete ahead of evidence.
- A small learning change is preferable to a large incomplete feature. **No deadlines.**
