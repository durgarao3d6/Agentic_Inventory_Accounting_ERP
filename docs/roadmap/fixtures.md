# Shared synthetic fixtures



[Roadmap](README.md) · [Architecture](../architecture.md)



R1 is the cumulative fictional training company (Sri Sai Office Supplies); R2 is an isolated authorization-test company. The original notebook exercise in issue #11 is a separate preflight fixture, never combined with R1.

## Shared accounting fixture and chart of accounts

Use company R1, INR, the fixed test clock 2026-12-22 09:00 UTC and the open December 2026 period. Company R2 has different test records to verify isolation. All amounts exclude tax, shipping, discounts other than the specified credit note, foreign currency and production compliance. This is a practice perpetual inventory and accrual accounting model; accountant review is essential before real use [9].

| SKU and ID | Sale price | Cost per unit | HYD-A | HYD-B | Opening value |
| --- | --- | --- | --- | --- | --- |
| KBD001 Keyboard (1) | ₹1,000 | ₹600 | 60 | 40 | ₹60,000 |
| MSE001 Mouse (2) | ₹500 | ₹300 | 50 | 0 | ₹15,000 |
| CAB001 Cable (5) | ₹125.50 | ₹80 | 100 | 0 | ₹8,000 |
| Total |  |  |  |  | ₹83,000 |

Opening inventory layers are at the costs above. Sale price is not cost. Record opening stock in inventory and seed opening inputs on Day1; the financial opening journal is posted exactly once on Day4. Do not override the catalogue Stock field to represent multiple warehouses.

## Chart of accounts

| Code | Account | Type / normal balance |
| --- | --- | --- |
| 1000 | Bank | Asset / debit |
| 1100 | Accounts Receivable (AR) | Asset / debit |
| 1200 | Inventory | Asset / debit |
| 2000 | Goods Received Not Invoiced (GRNI) | Liability / credit |
| 2100 | Accounts Payable (AP) | Liability / credit |
| 3000 | Opening Equity | Equity / credit |
| 4000 | Sales Revenue | Revenue / credit |
| 4100 | Sales Returns | Contra revenue / debit |
| 5000 | Cost of Goods Sold (COGS) | Expense / debit |
| 6000 | Operating Expense | Expense / debit |

Opening journal Dec1: debit Bank 100,000 + Inventory 83,000; credit Equity 183,000. Opening AR/AP/GRNI are zero. In this plan, posted journals are immutable; reversals are new entries, and operation keys prevent duplicate posting. Posting rules are explicit exercise conventions, not tax or jurisdiction-specific reporting advice.

## Cumulative accounting transaction sequence

This fixture is for Days 5–9 and the capstone. Replay in order after opening records; use clean reset for independent edge tests. All dates December 2026. Revenue/cost recognition timing is simplified for the exercise; source references and exact account amounts must reconcile.

| Date and action | Debit account and INR | Credit account and INR |
| --- | --- | --- |
| Dec 2  Receive PO-1, 20 KBD at650 | Inventory 13,000 | GRNI 13,000 |
| Dec 3  Match bill B-1; due Dec15 | GRNI 13,000 | AP 13,000 |
| Dec 4  Dispatch 10 KBD at FIFO600 | COGS 6,000 | Inventory 6,000 |
| Dec 4  Credit invoice INV-1; due Dec10 | AR 10,000 | Sales 10,000 |
| Dec 5  Customer receipt | Bank 4,000 | AR 4,000 |
| Dec 6  Supplier payment | AP 5,000 | Bank 5,000 |
| Dec 7  Operating expense paid | Expense 2,000 | Bank 2,000 |
| Dec 8  Sellable return of2, credit note | Sales Returns 2,000 | AR 2,000 |
| Dec 8  Restore 2 returned at original600 | Inventory 1,200 | COGS 1,200 |

## Expected closing ledger

| Debit balances | INR | Credit balances | INR |
| --- | --- | --- | --- |
| Bank | 97,000 | Accounts Payable | 8,000 |
| Accounts Receivable | 4,000 | Opening Equity | 183,000 |
| Inventory | 91,200 | Sales Revenue | 10,000 |
| Sales Returns | 2,000 |  |  |
| COGS | 4,800 |  |  |
| Operating Expense | 2,000 |  |  |
| Total | 201,000 | Total | 201,000 |

GRNI zero. KBD112 units total: HYD-A72 (52 original-cost, 20 new layer), HYD-B40. MSE50 and CAB100 unchanged. Inventory value: KBD 92 ×600 +20 ×650=68,200; other products 23,000; total91,200.

Net sales 8,000; COGS4,800; gross profit3,200 (40%); operating expense2,000; net profit1,200. Assets192,200; liabilities8,000; equity incl current profit184,200. Bank operating cash change −3,000. AR4,000 overdue12 days; AP8,000 overdue7 days at Dec22. These are exact check values for the simplified practice fixture.

## Shared planning and procurement fixtures

The following are isolated scenario snapshots, NOT balances from the cumulative accounting ledger. Use an explicit ScenarioId, separate schema/seed or test database so the assistant cannot mix financial statements with planning simulations. All dates Dec 2026; confirmed inbound is open quantity only, not current availability.

| SKU and site | On hand | Reserved | Demand/day | Cost INR | Open inbound |
| --- | --- | --- | --- | --- | --- |
| KBD001 HYD-A | 12 | 4 | 4 | 850 | 5 (PO-301) |
| KBD001 HYD-B | 40 | 5 | 4 | 850 | 0 |
| MSE001 HYD-A | 60 | 5 | 2 | 300 | 0 |
| CAB001 HYD-A | 100 | 0 | 1 | 80 | 0 |
| MON001 HYD-A | 2 | 2 | 2 | 7,500 | 10 (PO-302) |
| MON001 HYD-B | 10 | 2 | 2 | 7,500 | 0 |

PO-301 KBD: 5 units open at INR850, S1, original/current ETA Dec24. PO-302 MON: 10 open at INR7,500, S4, original ETA Dec20, revised ETA Dec24. EV-701 reservation Dec19 made monitor available zero; EV-702 supplier update Dec21 changed ETA; reason unknown. No other inbound. Planned review period 2 days. KBD safety stock5; MON safety0. No backorders.

## Supplier offers for main planning workflow

| Supplier | SKU | Unit INR | Lead days | MOQ | Pack | Capacity |
| --- | --- | --- | --- | --- | --- | --- |
| S1 Core Supply | KBD001 | 850 | 3 | 10 | 5 | 50 |
| S2 Value Supply | KBD001 | 800 | 7 | 10 | 5 | 50 |
| S3 Express Supply | KBD001 | 900 | 2 | 10 | 5 | 20 |
| S4 Display Supply | MON001 | 7,500 | 3 | 5 | 5 | 30 |

All approved, INR; tax/freight excluded. S1 default KBD target25, available8, inbound5, position13, shortage12, recommended15, total12,750. S4 monitor target10 and eligible inbound10, recommended0 despite urgent stockout. Day30 isolated split-order optimization changes cap/MOQ explicitly; do not mix it with the default offer.

Inventory transfer and cash-budget examples on their respective day pages are distinct scenarios. Report projected values as hypothetical after arrivals. Revalidate current facts before any approval. Drafts do not contribute to confirmed inbound and an internal unsent PO creates no financial journal.

## Policy documents and identity fixtures

Save four synthetic policy files with ID, version1, effective Dec1 2026, headings, section text and role permissions. These deliberately simplified exercise policies are not the law or actual company accounting standards. Maintain versions; unauthorized text must not reach the model.

## P1 Purchasing approval

All PO creation requires an explicit authorized human approval. Buyers or managers may approve up to and including INR10,000; only managers may approve above INR10,000. Saving a PendingApproval draft is not approval. A sandbox PO is Unsent until a distinct confirmation event; no automatic supplier email or payment.

## P2 Receiving and invoice match

Validate supplier, PO, currency, SKU and actual received quantity before registering a supplier invoice. In the simplified practice workflow, billed quantity cannot exceed ordered/received quantity net of earlier bills, and unit price must match accepted PO terms. Unresolved discrepancies require accountant review; extraction results alone never post to ledger.

## P3 Physical discrepancy and closing

A physical count differs from expected on-hand at count time: recount, investigate movements, then manager-approved adjustment if appropriate. Month-end checklist includes trial balance equality, bank reconciliation, GRNI review, unposted journals, and inventory-to-GL reconciliation. Open receivables are not automatically blockers. Accountant must review and lock period via authorized UI; no model tool can lock it. Posted entries are immutable; adjustments use authorized reversals.

## P4 Supplier confirmation and collections

Supplier confirmation tolerance: exact quantity, absolute unit-price change at most 2%, absolute date change at most one calendar day; currency, SKU and supplier must match. Exceptions require review, no automatic PO update. For collections, verify balance, check dispute or future promise, prepare polite draft; route unresolved dispute for resolution, avoid duplicate reminders, no automatic communication.

## Role matrix for local practice

| Role | Permitted scope (server enforced) |
| --- | --- |
| Salesperson | R1 HYD-A stock and own sales/session; no finance reports/approvals. |
| Buyer | R1 HYD-A procurement, P1/P2/P4 as needed, prepare drafts; approval per P1. |
| Accountant | R1 financial reports, invoice/reconciliation review, manual postings per authorization; P2–P4. |
| Manager | R1 both sites, financial and inventory investigation, P1–P4, authorized PO approval. |
| Admin | Policy indexing and configuration only unless separately granted another role. |

Use real authenticated identities in any external-facing app. Local-only test claims are acceptable in isolated sandbox tests, never production. Test R2 access denial even if user specifies company/role in chat.

## Data generation and model evaluation conventions

## Small reproducible practice datasets

Days11 and 23 define synthetic time-series generators. Use versioned seeded data and freeze chronological splits. Do not generate labels with an LLM; intentional features or injected anomalies in synthetic data are only practice signals. Some experiments may show little model benefit, which is a valid result.

For Day16, one reproducible option is 300 invoices indexed i=0..299, customer C(i mod30), issued every day from Jan1 2025, terms 15 or 30 days from seeded choice, amount random INR500–30,000, known dispute flag for roughly 10% (synthetic). Generate settlement delay from a customer group-specific baseline (−3, 2, 10 days) plus seeded noise −5..5; add 8 days if dispute was known at scoring. Ensure payment cannot predate issue. Compute history from prior actually settled invoices, not hidden group ID or future outcomes. Train first 60%, validate next20%, test last20%; simulate labels known at each training cut-off.

For Day17, generate 240 received order lines in chronological order from Jan1 2025. Cycle S1/S2/S3, choose quantity5–50, promised leads3/7/2, realized lead = promised + supplier-specific delay (0/2/1 days) + seeded noise −1..2, minimum1. Add known seasonal/large-order flag if desired. Prior receipt statistics must come only from receipts observed before each order; split 60/20/20 with label availability at cut-off. Never use source generator delay as a production feature.

Other image/document/text and anomaly datasets are generated or collected manually by the learner using the explicit fixtures. Keep provenance, labels, licensing, seeds, split manifest, version and source evidence. Compare like-for-like; if insufficient data or compute, record not run and use baseline rather than fabricating metrics.

## Model and agent evidence

| Task type | Minimum evidence |
| --- | --- |
| Deterministic | Exact expected fields, validated invariants, no unintended writes, boundary and concurrency tests |
| ML / DL | Frozen holdout metrics, baseline, data leakage check, training/inference cost, limitations, artifact version |
| Optimization | Objective, constraint validation, feasibility/optimality status, reference solution and assumptions |
| Generative AI | Schema and factual checks, source evidence, abstention, comparison with template/rules, latency/cost |
| Agent | Actual tool trace, authorization and state checks, dynamically different cases, comparison with fixed workflow and safety tests |

Use actual model/provider metrics where available. Expected outputs on numeric fixtures are exact; ML accuracy and model narrative are evaluated, not promised. Learning sessions need not demonstrate a commercial ROI.
