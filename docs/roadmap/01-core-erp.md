# Days 01–10: Core ERP and accounting

[Roadmap](README.md) · [Shared fixtures](fixtures.md) · [Architecture](../architecture.md) · [Evaluation gates](evaluation.md)

**Phase exit:** Complete prerequisite learning exercises; reconcile shared fixture, preserve manual screens, demonstrate company isolation and atomic/idempotent posting.

## Day 01 Create the ERP foundation and seed company

**Approach:** Conventional .NET • Modular monolith • Tenant scope

### Business scenario

A shop owner wants inventory and accounting in the same application. This repository currently contains planning documents, not a merged product catalogue or backend. Establish a working application foundation, existing learning endpoints and a reproducible demonstration company before adding AI.

### Starting data and scope

Complete the relevant preflight exercises first. Start from the reviewed ASP.NET Core API and React + TypeScript scaffold (or create it in a reviewed branch if still missing). Create demo company R1, warehouses HYD-A/HYD-B, the three SKUs and accounts in the shared fixtures. Fix the practice clock to Dec 22, 2026. Use local PostgreSQL and EF Core migration/seed scripts.

### Functional requirements

- Add CompanyId to all new business records; derive scope from authenticated context or restricted local test identity, never from a user prompt.
- Create repositories/services for inventory, sales, purchases and accounting. Use stable identifiers, decimal monetary amounts and integer units.
- Seed opening balance inputs and counts once; actual opening journal posts on Day4. rerunning seed must be idempotent. Add an independent test company R2 to detect leaks.
- Preserve reviewed learning endpoints and UI; add a minimal catalogue/list API and UI if not already built. Do not use a model.

### Example request and expected result

**Input:** Run seed twice, then open R1 company and list its warehouses/products.

**Expected:** Exactly two R1 warehouses, KBD001 100 units total, MSE001 50, CAB001 100. Opening stock cost ₹83,000 and bank ₹100,000. R2 data is not visible.

### Acceptance tests

| Scenario or input | Expected behavior |
| --- | --- |
| Seed twice | No duplicate records |
| Blank company name | 400 |
| R2 requests R1 balances | Denied |
| Learning endpoints and catalogue | Still work |
| Restart app | Data persists |

**What to demonstrate:** Show migration, entity diagram, seed/reset command and tests. Explain why an LLM cannot be responsible for tenancy.

**Review question:** Why must tenant identity come from the authenticated context, and how do you reset the fixture safely?

**Surprise requirement:** Add a third warehouse without modifying the product catalogue contract.

---

## Day 02 Build stock movements and reservation rules

**Approach:** Conventional .NET • Inventory ledger • Concurrency

### Business scenario

Two salespeople may try to reserve the same available items. A warehouse worker must also be able to see why stock changed. Create a repeatable inventory balance from a movement ledger rather than changing a product's stock field directly.

### Starting data and scope

Use isolated R1 fixture KBD001 HYD-A onHand 60, reserved0; HYD-B onHand40. Implement receive, reserve, release, dispatch and transfer simulation. Use operation IDs and timestamps. No financial entries in this isolated exercise; receipt/dispatch posting comes later.

### Functional requirements

- Available = onHand − reserved. A reserve increases reserved, dispatch consumes the reserved amount and stock; release only reduces reserved.
- Require positive whole units and valid source/location. Protect changes with a transaction or optimistic version. Prevent dispatch without sufficient reservation under this exercise policy.
- Store append-only movement/reservation events and derive or atomically maintain balance. Same operation ID with same payload is idempotent.
- Reject invalid or duplicate-conflicting operations and show a stock history screen. Financial posting from this test ledger remains disabled.

### Example request and expected result

**Input:** Reserve 10 KBD001 in HYD-A, then dispatch 6 against it.

**Expected:** After reserve: onHand60, reserved10, available50. After dispatch: onHand54, reserved4, available50. Two traceable operations.

### Acceptance tests

| Scenario or input | Expected behavior |
| --- | --- |
| Reserve 61 initially | Conflict, unchanged |
| Two parallel reservations of 40 | At most one succeeds |
| Release remaining 4 | Available54 |
| Replay dispatch ID | No double issue |
| Transfer same warehouse | Invalid |

**What to demonstrate:** Show timeline and concurrency tests. Compare ledger-derived balance against stored projection.

**Review question:** Why is a stock balance projection not a substitute for an immutable movement and reservation history?

**Surprise requirement:** Add a reservation expiry job and prove that cancellation and retry cannot release twice.

---

## Day 03 Create sales and purchase document workflows

**Approach:** Conventional .NET • State transitions • DTOs

### Business scenario

A store creates a customer order, while its buyer orders more stock from a supplier. Users need document status, line items and due dates, but a draft must not silently change stock, create revenue or create payable balances.

### Starting data and scope

Use C1 customer and S1 supplier. Create sales order SO-1 (10 KBD001 × ₹1,000) and PO-1 (20 KBD001 × ₹650). States Draft, Confirmed, Cancelled; later receipt, fulfillment and invoices have separate identities. Exclude tax and freight.

### Functional requirements

- Validate line SKU, currency, quantities, price source, dates and role. Use decimal totals and stable document/line IDs.
- Draft can be edited; confirmation freezes commercial terms for this exercise. Cancellation requires no dependent receipt/dispatch. Do not create ledger entries from mere confirmation.
- Allow separate operations to reference confirmed lines and remaining quantity; prevent over-receipt/over-fulfillment.
- Create a list/detail UI and show status history and validation errors. Preserve original confirmed terms for audit.

### Example request and expected result

**Input:** Create and confirm SO-1 and PO-1, without receipt, dispatch or invoice.

**Expected:** SO amount ₹10,000; PO amount ₹13,000; confirmed documents exist. No inventory, bank or GL movement from confirmation alone.

### Acceptance tests

| Scenario or input | Expected behavior |
| --- | --- |
| Quantity 0 | Rejected |
| Update confirmed price | Conflict or revision process |
| Cancel unused order | Cancelled |
| Cancel order with child receipt | Blocked |
| Duplicate confirmation | No extra state transition |

**What to demonstrate:** Show document lifecycle and test that confirmed amounts do not appear in actual AR/AP balances.

**Review question:** Which document states may change stock, revenue or a liability, and why?

**Surprise requirement:** Add partial fulfillment/receipt quantities and expose remaining open quantities.

---

## Day 04 Implement the double entry journal engine

**Approach:** Conventional .NET • Accounting invariants • Transactional posting

### Business scenario

An accountant needs all business transactions to produce balanced postings. The application must never record only one side of a transaction, allow duplicate financial entries, or silently rewrite a posted journal.

### Starting data and scope

Use the chart of accounts in the fixtures. Define JournalHeader (company, source type/ID, posting date, status) and JournalLine (account, debit, credit, currency, dimensions). Use a unique source-event key. Opening journal: debit Bank ₹100,000 and Inventory ₹83,000; credit Equity ₹183,000.

### Functional requirements

- Validate active accounts, open period, one currency (INR), nonnegative amounts, exactly one positive side per line, equality of total debits and credits.
- Write header and lines atomically with a unique posting key. Identical retries return existing journal; changed payload conflicts.
- Posted journal is immutable. To correct an error, record a new authorized reversal referencing original; do not delete posted lines.
- Build a journal explorer with source references. Do not accept LLM-generated postings or allow generic arbitrary write endpoints.

### Example request and expected result

**Input:** Post opening journal then repeat identical posting key.

**Expected:** One balanced journal: total debits/credits ₹183,000. Duplicate attempt returns original journal identity.

### Acceptance tests

| Scenario or input | Expected behavior |
| --- | --- |
| Debit 100 credit 99 | Reject; no rows |
| Negative debit | Reject |
| Account missing | Reject |
| Posting in locked period | Reject |
| DB interruption | No partial journal |

**What to demonstrate:** Show atomic integration test, journal drill-down and reversal test. Explain debit/credit invariants before adding automated business postings.

**Review question:** How do you guarantee the financial invariant under two concurrent requests and a partially failed transaction?

**Surprise requirement:** Add a separate posting period status and show why changing date cannot bypass lock.

---

## Day 05 Post goods receipts and supplier bills

**Approach:** Conventional .NET • Inventory to accounting • GRNI

### Business scenario

A vendor delivers goods before sending a bill. The business needs stock immediately, but the accountant cannot count an unreceived PO as inventory or create the payable twice. Connect purchasing to inventory and accounting through explicit events.

### Starting data and scope

Reset to opening fixture. PO-1: 20 KBD001 × ₹650, delivered Dec 2 to HYD-A; bill B-1 dated Dec 3 for exact receipt, due Dec 15. Under our simplified perpetual FIFO practice, goods receipt credits goods received not invoiced (GRNI); matching bill clears GRNI to AP.

### Functional requirements

- Post receipt with FIFO layer: Dr Inventory ₹13,000; Cr GRNI ₹13,000. Link receipt to PO line, add quantity20; no AP yet.
- On validated bill: Dr GRNI ₹13,000; Cr Accounts Payable ₹13,000. Bill must match received quantity/price in this task; discrepancies go to review.
- Use source event IDs and transactional state/posting consistency; retry cannot create duplicate receipt cost or liability.
- Show order, receipt, bill and ledger evidence. No payment and no tax calculations in scope.

### Example request and expected result

**Input:** Receive 20, then post matching B-1.

**Expected:** KBD total120; inventory ₹96,000; GRNI zero; AP ₹13,000. One receipt and one bill journal.

### Acceptance tests

| Scenario or input | Expected behavior |
| --- | --- |
| Receive 21 | Reject |
| Bill before receipt | Needs review; no posting under this simplified workflow |
| Bill price ₹660 | Mismatch review |
| Duplicate bill event | No duplicate liability |
| Receipt only | GRNI13,000; AP0 |

**What to demonstrate:** Show stock cost layer, receipt/bill journals and failed event consistency. Save this cumulative fixture for Day 6.

**Review question:** Why use GRNI between receipt and bill? What happens if the bill price is different?

**Surprise requirement:** Allow two partial receipts of 8 and 12; reconcile both against one supplier bill without overbilling.

---

## Day 06 Post customer sale and cost of goods sold

**Approach:** Conventional .NET • Revenue and FIFO • Source-linked journals

### Business scenario

The owner wants sales and actual gross profit, not revenue alone. When goods are dispatched and invoiced, the accounting module must record both the customer receivable and cost of the inventory consumed at its actual historical cost.

### Starting data and scope

Continue Day 5 fixture. SO-1 for 10 KBD001 at ₹1,000 each, fulfilled and credit-invoiced Dec 4, due Dec 10. HYD-A has old cost layer ₹600 and new layer ₹650. Use FIFO per warehouse and separate invoice/dispatch identities; no taxes.

### Functional requirements

- At fulfillment consume 10 from oldest HYD-A layer; Dr COGS ₹6,000, Cr Inventory ₹6,000. Reduce stock once.
- Post credit invoice separately: Dr AR ₹10,000, Cr Sales ₹10,000. Do not create revenue from quote or confirmation.
- Both operations must reference source lines, preserve costs and record idempotency; show order-level completion only when both relevant steps complete.
- Reject over-dispatch, stale version and duplicate invoice line posting. For independent failures use durable retry/reconciliation; never hide a partial workflow.

### Example request and expected result

**Input:** Fulfill and invoice SO-1 once, then retry.

**Expected:** KBD total110; inventory ₹90,000; AR ₹10,000; revenue ₹10,000; COGS ₹6,000; gross profit ₹4,000. No duplicate on replay.

### Acceptance tests

| Scenario or input | Expected behavior |
| --- | --- |
| Draft order | No journal |
| Dispatch before invoice | COGS/stock only under this fixture's explicit timing |
| Invoice existing ID twice | No duplicate AR |
| Requested dispatch exceeds stock | Reject |
| New cost ₹650 | Existing FIFO cost600 still used |

**What to demonstrate:** Show invoice, dispatch and ledger backlinks. Explain cost basis vs selling price; note timing policies require accountant review in production.

**Review question:** Why are selling price and FIFO cost separate, and how do you recover a failed posting without duplicating it?

**Surprise requirement:** Dispatch 55 from HYD-A remaining (50 at600 +5 at650); expect cost33,250.

---

## Day 07 Record payments expenses and sales returns

**Approach:** Conventional .NET • AR/AP • Reversals

### Business scenario

A customer pays only part of an invoice, a supplier receives a partial payment, the business pays an operating expense, and the customer returns two undamaged products. All changes should reconcile without overwriting the original documents.

### Starting data and scope

Continue Day 6. Customer receipt ₹4,000 Dec 5; supplier payment ₹5,000 Dec 6; bank expense ₹2,000 Dec 7; approved customer return of 2 KBD001 at original price/cost Dec 8, credit against remaining invoice. Return stock is sellable, restored at ₹600 each.

### Functional requirements

- Post customer receipt Dr Bank/Cr AR 4,000 and vendor payment Dr AP/Cr Bank 5,000. Allocate to correct invoices and disallow excess payments for this fixture.
- Post expense Dr Operating Expense/Cr Bank 2,000.
- Return separately credits AR 2,000 against Dr Sales Returns and restores stock Dr Inventory/Cr COGS 1,200. Reference original sold quantity and cost; preserve original invoice.
- Use explicit authorized actions; prevent double credit, wrong invoice, invalid return and repeat payment. Maintain transaction evidence and audit.

### Example request and expected result

**Input:** Execute four operations in order.

**Expected:** Bank ₹97,000; AR ₹4,000; AP ₹8,000; inventory ₹91,200; net sales ₹8,000; COGS ₹4,800; expense ₹2,000. KBD total112.

### Acceptance tests

| Scenario or input | Expected behavior |
| --- | --- |
| Pay more than balance | Reject under simplified policy |
| Return more than sold | Reject |
| Repeat receipt ID | No extra bank entry |
| Return damaged product | Separate review; no sellable restock |
| Reverse expense | New reversal, original persists |

**What to demonstrate:** Show allocation, return links and balances. Reconcile from opening journal to closing fixture.

**Review question:** Why use a credit note and reversal rather than editing the original posted invoice?

**Surprise requirement:** Add a refund for a paid return via a separate reviewed payment transaction.

---

## Day 08 Build trial balance profit and loss and balance sheet

**Approach:** Conventional reporting • Exact accounting • Drill-down

### Business scenario

A proprietor needs financial statements that agree with the underlying journal rather than numbers typed into a dashboard. Build three financial reports using posted journals, date and company scope; AI must not calculate official amounts.

### Starting data and scope

Use the complete cumulative fixture through Day 7, as of Dec 22. No depreciation, taxes, other balances or closing journals. Opening equity ₹183,000; current-period profit is shown separately in equity. Currency INR.

### Functional requirements

- Trial balance groups posted journal lines by account; debit/credit balance columns must sum equally. Include period opening/current movement as needed.
- P&L shows sales less returns, COGS and expense. Gross profit and operating profit calculated in services.
- Balance sheet reports assets, liabilities and equity including current profit; verify Assets = Liabilities + Equity.
- All reports must filter source posting date, organization and posted status. Provide drill-down to journal and source transaction; no model call.

### Example request and expected result

**Input:** Run reports as of Dec 22 2026 for R1.

**Expected:** Trial balance debits = credits ₹201,000. Net sales ₹8,000; COGS ₹4,800; GP ₹3,200; net profit ₹1,200. Assets ₹192,200; liabilities ₹8,000; equity incl profit ₹184,200.

### Acceptance tests

| Scenario or input | Expected behavior |
| --- | --- |
| As-of Dec 1 before operations | Opening assets/equity183,000 |
| Exclude draft journals | Numbers unchanged |
| R2 report | No R1 data |
| Return reversed in isolated fixture | Reports follow reversal date |
| Unbalanced input | Posting rejected, reports remain consistent |

**What to demonstrate:** Show formulas, account mapping, drill-down and automated assertions. Ask accountant to validate mapping before real production use.

**Review question:** Why can a balanced trial balance still contain wrong account classifications?

**Surprise requirement:** Add departmental dimensions to expense reporting while preserving totals across departments.

---

## Day 09 Create ageing cash flow and bank matching

**Approach:** Conventional reports • Reconciliation • Rules

### Business scenario

The owner needs to know which customers owe money, which suppliers must be paid and why cash changed. Bank statement matching should be transparent before considering AI. Build exact account-based reports and an initial reconciliation screen.

### Starting data and scope

Use closing Day 7 data. Outstanding INV-1 ₹4,000 due Dec 10; B-1 ₹8,000 due Dec 15. As-of Dec 22. Bank transactions: +4,000, −5,000, −2,000; assume operating cash activities only and opening bank100,000. Statement includes these three and a separate unmatched debit ₹300.

### Functional requirements

- Age by due date and remaining amount, with not-due, 1–30, 31–60, 61+ buckets. Report AR and AP separately; do not net customers and suppliers.
- Build direct-method practice cash flow: inflows4,000, outflows7,000, net −3,000; opening100,000 ending97,000.
- Match statement rows by exact reference and amount with unique one-to-one allocation; duplicate/ambiguous rows require review. Never create bank journals from imported data automatically.
- Show unreconciled difference and references; drill down to original payments.

### Example request and expected result

**Input:** Run ageing, cash flow and import the four statement rows.

**Expected:** AR ₹4,000 overdue12 days; AP ₹8,000 overdue7 days; cash change −₹3,000, book ending₹97,000. 3 rows matched; unmatched debit ₹300 remains for review.

### Acceptance tests

| Scenario or input | Expected behavior |
| --- | --- |
| Due date equals as-of | Not overdue |
| Partial receipt already applied | Only remaining balance aged |
| Duplicate statement row | No double match |
| Ambiguous same amount | Manual review |
| Cash flow totals | Tie to book bank balance |

**What to demonstrate:** Show three reports and reconciliation list. Explain why outstanding receivables are not cash.

**Review question:** Why is a positive profit not the same as positive cash flow? What makes a bank match ambiguous?

**Surprise requirement:** Add several invoices and a single bank receipt; leave many-to-one matching for a later controlled investigation.

---

## Day 10 Build inventory coverage and replenishment dashboard

**Approach:** SQL and rules • Planning foundations

### Business scenario

Warehouse staff currently review stock manually. Create actionable alerts and exact inventory metrics before applying any AI. The same dashboard should support finance by showing inventory value at cost rather than selling price.

### Starting data and scope

Use isolated planning snapshot in fixtures, not the accounting ledger: KBD001 HYD-A onHand12 reserved4 inbound5, demand4/day; MSE001 onHand60 reserved5 demand2; CAB001 onHand100 reserved0 demand1. Monitor out-of-stock and pair with separate historical PO fixture if used. Use stored cost values.

### Functional requirements

- Compute available = onHand−reserved; coverage = available/daily demand; OUT at0, LOW at ≤3 days, EXCESS at >30 days, HEALTHY otherwise. Unknown or zero demand is separate review.
- Compute excess units above 30 days demand and cost valuation. Build simple alert job with dedup key and resolution on condition clear.
- Show confirmed open inbound separately from available stock, and do not auto-create orders.
- Return reason code, calculation inputs and as-of; display a dashboard and filter warehouses. No LLM.

### Example request and expected result

**Input:** Inspect KBD001, MSE001 and CAB001 at HYD-A.

**Expected:** KBD 8 available, 2 days LOW; MSE55, 27.5 days HEALTHY; CAB100, 100 days EXCESS; extra CAB70 at ₹80 = ₹5,600.

### Acceptance tests

| Scenario or input | Expected behavior |
| --- | --- |
| Coverage3 | LOW |
| Coverage30 | HEALTHY |
| Demand0 | NO_DEMAND, no divide by zero |
| Run scanner twice | No duplicate active alert |
| Inbound5 | Not counted as currently available |

**What to demonstrate:** Show health dashboard, unit tests, dedup and metric definitions. This is a non-AI feature with direct operational value.

**Review question:** Why should coverage and an alert threshold be computed by rules instead of an agent?

**Surprise requirement:** Add category-specific coverage thresholds and compare number of alerts.

---
