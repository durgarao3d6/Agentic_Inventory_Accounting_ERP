# Inventory + Accounting ERP

Build a system for *Sri Sai Office Supplies*, a fictional Indian trading business, that answers two questions about every purchase and sale. **What moved in the warehouse? What changed in the books?**

Buy 10 notebooks at ₹40 each and deliver 3 on credit at ₹60 each. The warehouse has 7 left, valued at ₹280. The customer owes ₹180 and gross profit is ₹60. Collecting the payment changes Bank and Receivables while stock and profit stay the same.

| Inventory | Accounting | Shared check |
| --- | --- | --- |
| Receive goods | Record the purchase and payment or payable | Receipt cost matches the increase in Inventory |
| Deliver goods | Recognise revenue and cost of goods sold | Stock issued at cost matches the credit to Inventory |
| Count and value stock | Review the Inventory account | Explain any difference by business event |

**Status** — Educational project in development. The examples and architecture describe planned behaviour. Keep real accounting and tax decisions with qualified professionals. All exercises use fictional INR data. AI is optional and comes after the core workflows.

## Learning goals

Work through each business event on paper or in Excel, compare it with an established product, then build a small tested change. Practise SQL directly alongside C#, ASP.NET Core and React. Change one assumption and explain which results should stay the same.

## Start here — the learning loop

For every issue:
1. **Learn** a single accounting rule or business term.
2. **Practise manually** using 3–5 transactions in paper/Excel; keep the expected result.
3. **Research** how a mature product handles the same concept.
4. **Implement** the smallest usable slice in SQL, ASP.NET Core or React (or a documentation/console-only exercise when appropriate).
5. **Test** normal, boundary and invalid cases; no floating-point currency arithmetic.
6. **Reflect:** explain the accounting rule, query, endpoint or component learned and screenshots/sample requests in the PR.
7. **Close the issue** after merging and record learning evidence. Move to the next issue only when comfortable.

Issue size target: one small learning outcome, one diagram, SQL exercise, API or React component, 1–3 focused tests; split anything larger. Do not build a full module in one issue.

## First issues

See [GitHub Issues](../../issues) for the current work queue; start with the **lowest-numbered open issue**. Each issue contains a concept to learn, small practical exercise, implementation steps, acceptance criteria, and PR evidence. Future issues should be created **just in time**, not all at once.

## SQL and database architecture

Start with the [accounting equation](../../issues/1). After the initial API and React exercises, [work out the notebook sale by hand](../../issues/11). Then tackle one SQL issue at a time. Use a disposable PostgreSQL database and keep exercise scripts separate from future EF Core migrations.

### Proposed schema

| Schema | Tables | Responsibility |
| --- | --- | --- |
| `core` | `company` | Identify the business that owns each record |
| `inventory` | `item`, `stock_movement` | Record receipts and issues using signed quantities and unit cost |
| `accounting` | `account`, `journal_entry`, `journal_line` | Group debit and credit lines by business event |

One ASP.NET Core application coordinates both modules in one PostgreSQL database. A sale writes stock movements and a balanced journal in a single transaction. A failed write rolls back both. A unique journal key on `(company_id, event_ref)` guards against posting the same sale twice.

- **Ownership** — Include the company in foreign keys to prevent cross-company references.
- **Valuation** — For this single-cost exercise, sum signed quantity × unit cost. Use exact decimals for money. Later exercises can introduce multiple purchase costs.
- **Reconciliation** — Aggregate each ledger by company and event before joining. Compare stock value changes with debits less credits on the Inventory account. Flag missing events on either side.

### SQL issues in learning order

| Issue | Exercise |
| --- | --- |
| [#12](https://github.com/durgarao3d6/Agentic_Inventory_Accounting_ERP/issues/12) | Map the business events to a relational schema |
| [#13](https://github.com/durgarao3d6/Agentic_Inventory_Accounting_ERP/issues/13) | Create company and item tables with constraints |
| [#14](https://github.com/durgarao3d6/Agentic_Inventory_Accounting_ERP/issues/14) | Record signed stock movements and practise joins |
| [#15](https://github.com/durgarao3d6/Agentic_Inventory_Accounting_ERP/issues/15) | Model journal headers and debit or credit lines |
| [#16](https://github.com/durgarao3d6/Agentic_Inventory_Accounting_ERP/issues/16) | Reconcile the stock ledger with the inventory account |
| [#17](https://github.com/durgarao3d6/Agentic_Inventory_Accounting_ERP/issues/17) | Post one sale atomically and handle a retry |
| [#18](https://github.com/durgarao3d6/Agentic_Inventory_Accounting_ERP/issues/18) | Calculate running stock and as-of balances |
| [#19](https://github.com/durgarao3d6/Agentic_Inventory_Accounting_ERP/issues/19) | Measure an index for item history and document the trade-off |

Bring the predicted result, actual result and one design decision to each PR. After #19, optionally read [The sale succeeded. The invoice PDF failed. What now?](docs/sale-and-invoice-retries.md) for [#20](../../issues/20), then return to the product roadmap.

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
- **Architecture:** modular monolith with one transactional inventory and accounting database; avoid premature microservices.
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
