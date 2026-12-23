# Days 44–53: Bounded agents and workflows

[Roadmap](README.md) · [Shared fixtures](fixtures.md) · [Architecture](../architecture.md) · [Evaluation gates](evaluation.md)

**Phase exit:** Compare dynamic tool selection with fixed workflows; show bounded traces and separate authenticated approval for one sandbox Unsent PO. No bank payments or communications.

## Day 44 Build a financial variance investigation agent

**Approach:** Agentic tool selection • Evidence • Cross-module reasoning

### Business scenario

The owner notices gross profit declined while sales volume stayed the same. A single report shows the change, but the reasons may require sales, discount, inventory cost and supplier evidence. Build an agent that chooses follow-up tools based on actual findings.

### Starting data and scope

Separate variance fixture: Nov100 KBD sold at₹1,000 cost₹600 each; Dec100 sold at₹950 cost₹650. Net revenue100,000→95,000; COGS60,000→65,000; GP40,000→30,000. December discount record D-201 accounts for ₹50 selling price reduction; receipt/cost layer RC-201 supports ₹650 COGS. No other SKU/returns.

### Functional requirements

- Expose authorized compare_pnl, get_product_margin, get_discounts, get_cost_layers and source lookup tools. Use deterministic variance bridge: constant volume price effect −5,000 and cost effect −5,000; only attribute causes supported by records.
- Allow model to decide whether more evidence is needed, stop after max8 calls, and report facts, hypotheses, missing data and references. No chain of thought required.
- Show variance bridge and drill-down. Prevent model from changing reported financial numbers; source values and IDs validated.
- If supporting event absent, say cause unconfirmed even if arithmetic difference known. No all-access query or mutation.

### Example request and expected result

**Input:** “Why did gross profit fall in December?”

**Expected:** GP down₹10,000 (25%), ₹5,000 lower sales price and ₹5,000 higher COGS at same qty. D-201/RC-201 cited when available. No unsupported supplier motive.

### Acceptance tests

| Scenario or input | Expected behavior |
| --- | --- |
| Remove D-201 | Price impact known; discount cause unconfirmed |
| Unequal volume | Use separate quantity/mix calculation or needsReview |
| No access cost data | No disclosure |
| Tool timeout | Partial evidence |
| Model invents total | Validation failure |

**What to demonstrate:** Show dynamic tool trace for price-driven vs cost-driven variants; compare with fixed report and measure task success/calls.

**Review question:** Why does a financial variance bridge need deterministic math even if an agent finds the evidence?

**Surprise requirement:** Add second product with volume/mix change; reconcile variance bridge exactly, without double counting effects.

---

## Day 45 Investigate inventory stockout exceptions

**Approach:** Agentic investigation • Timeline • Planning tools

### Business scenario

The manager sees a monitor unavailable even though a supplier shipment is open. The possible explanation may involve reservations, late purchase orders or demand changes. Let a tool-calling agent gather evidence and propose practical next checks.

### Starting data and scope

Planning MON HYD-A onHand2 reserved2; PO-302 10 open due originally Dec20, revised Dec24. EV-701 reservation Dec19 reduced availability0, EV-702 supplier update Dec21 delayed ETA; reason unknown. HYD-B available8. Planning fixture independent of ledger.

### Functional requirements

- Expose get_stock, list_open_pos, get_timeline, get_forecast and calculate_transfer read-only; validate company/location scope. Agent chooses needed tools, with bounded loop and no repeated identical calls.
- Reconstruct chronology from event IDs, state observed stockout and supplier delay, separate missing cause. Confirm inbound never counts as stock today.
- Suggest follow-up or transfer simulation only when supported; if recipient/donor constraints absent, state transfer feasibility not proven.
- Return priority, evidence and next steps. No orders, reservation, transfer or stock correction.

### Example request and expected result

**Input:** “Why are monitors out and what can we do?”

**Expected:** 0 now, reservation drove available0 Dec19, PO-302 moved Dec20→24; supplier reason unknown. HYD-B8 if authorized; transfer needs simulation.

### Acceptance tests

| Scenario or input | Expected behavior |
| --- | --- |
| Events out of order | Sort timestamps |
| Missing supplier reason | Do not hallucinate |
| No donor access | No stock leak |
| PO not delayed | No delay claim |
| Tool fails | Partial facts and missing data |

**What to demonstrate:** Show differing tool paths for reservation-only vs delayed PO cases and compare against a fixed workflow.

**Review question:** When does a recorded sequence establish an observation but not a verified root cause?

**Surprise requirement:** Add competing donor safety thresholds; use Day31 optimizer with explicit monitor scenario terms.

---

## Day 46 Investigate accounts payable mismatches

**Approach:** Agentic workflow • Three-way match • Exception resolution

### Business scenario

Accounts payable receives a bill that exceeds goods received and differs from agreed unit price. Rules find the mismatch, but an investigator must check whether another receipt or approved price amendment exists. Build a bounded agent that checks those possibilities and prepares a review case.

### Starting data and scope

Isolated PO-401 for100 MSE units at₹500 (practice quote, not base inventory cost), GR-401 received90, INV-401 bills100 at₹520, total52,000. Confirmed PO amount50,000; received at PO price45,000. No extra receipt or approved price amendment initially. Tax/freight excluded.

### Functional requirements

- Use deterministic match service to flag billed qty beyond received (10 units) and unit-price variance +20, plus line-total checks. Identity/currency validation first.
- Provide get_po, list_receipts, get_invoice, list_approved_amendments, retrieve_policy, get_confirmation tools. Agent investigates cause and evidence; if additional receipt exists rerun matcher with trusted data.
- Prepare clarification draft and case state NeedsReview/Match as computed. No invoice posting, payment or automatic email.
- Bound calls, include document/source IDs and missing evidence. Compare fixed check-list workflow vs dynamic tool selection.

### Example request and expected result

**Input:** Investigate INV-401 with no extra receipt/amendment.

**Expected:** Billed100 vs received90 (10 excess); price520 vs500 (+4%). Billed₹52,000 vs received at PO price₹45,000 difference₹7,000, not payable determination. NeedsReview.

### Acceptance tests

| Scenario or input | Expected behavior |
| --- | --- |
| Add valid receipt10 | Qty mismatch clears, price remains |
| Approved price amendment to520 for all relevant units | Recompute valid price check |
| Wrong vendor/currency | Identity review |
| Duplicate invoice | Prevent duplicate posting |
| Agent asks to pay | Tool unavailable; no mutation |

**What to demonstrate:** Show rule calculation and agent evidence for different exception causes; evaluate correct flags vs investigation time.

**Review question:** What steps should be rule-based and which ambiguity may justify an agent?

**Surprise requirement:** Add partial prior billing and cumulative remaining billable qty check; prevent duplicate billing across invoices.

---

## Day 47 Prioritize receivable follow ups with an agent

**Approach:** Agentic workflow • Predictive risk • Human communication

### Business scenario

An accountant needs to contact customers with unpaid invoices. Scheduled template reminders handle straightforward cases, but disputed invoices and payment promises need different next steps. Build an agent that gathers account history and drafts context-aware messages for review.

### Starting data and scope

Use separate collection fixture as of Dec22: C1 INV-1 outstanding₹4,000 due Dec10, no dispute; C2 INV-2 ₹12,000 due Dec1, promised pay Dec24 (message MSG-2); C3 INV-3 ₹8,000 due Dec5, unresolved dispute DISP-3. Toy risk scores C1 .82, C2 .74, C3 .90 if model available; these are synthetic estimates.

### Functional requirements

- Use get_ageing, get_customer_payment_history, get_payment_risk, get_correspondence and get_disputes. Agent combines facts, respects existing commitments and business-approved communication policy.
- Prioritize authorized follow-up; explicitly separate disputed cases for resolution rather than collection demand, promise future date suggests wait/review. Do not classify risk as actual behaviour.
- Generate polite draft message with exact invoice ID/balance and evidence. No external send; accountant approves draft or edits.
- Never change customer balance, due dates, credit limits or penalties; protect sensitive customer details and log safe metadata.

### Example request and expected result

**Input:** “Which overdue accounts need follow-up today?”

**Expected:** C1 routine follow-up draft ₹4,000; C2 review existing Dec24 promise instead of repeated reminder; C3 resolve dispute first. No messages sent.

### Acceptance tests

| Scenario or input | Expected behavior |
| --- | --- |
| Invoice paid after tool call | Revalidate balance before draft approval |
| Customer promised date missing | Do not invent |
| Dispute found | No demand message |
| Risk model unavailable | Use ledger and policy facts |
| Cross-company invoice | Denied |

**What to demonstrate:** Show draft/evidence and compare with rule-only reminder workflow. Measure time and incorrect-context rate using synthetic cases.

**Review question:** Why should predicted risk not automatically trigger a collection message or change credit terms?

**Surprise requirement:** Add configurable reminder cadence and dedup key to prevent repeated drafts for same invoice/day.

---

## Day 48 Investigate ambiguous bank reconciliation

**Approach:** Agentic workflow • Candidate matching • No automatic posting

### Business scenario

The exact matching engine leaves some bank lines unmatched. An accountant must investigate combined payments, bank fees and incorrect references. Build a read-only agent that explores candidate groups and explains why confirmation is still needed.

### Starting data and scope

Isolated bank line ST-501 credit₹10,000, reference “C5 TRANSFER”. Open invoices C5: INV-51₹6,000, INV-52₹4,000, INV-53₹10,000 (different date); no allocation or remittance message initially. Use deterministic candidate enumeration/amount matching with max group size3.

### Functional requirements

- Exact unique match first; if ambiguous, expose find_invoice_candidates, payment history, statement detail and authorized remittance search. Agent chooses tools based on ambiguity and evidence.
- Return possible allocations with sums and identifiers: {51,52} or {53}. Never choose solely based on matching amount. If remittance specifies invoices, present candidate with source.
- No journal, reconciliation commit or allocation until accountant review and separate revalidation. Do not expose other companies or unrelated accounts.
- Measure candidate recall, false confident match rate and time vs manual search. Bound group search and tool calls.

### Example request and expected result

**Input:** “What does ST-501 payment belong to?” with no remittance.

**Expected:** Two valid amount candidates: invoice51+52 or invoice53, ₹10,000 each. Ambiguous; request remittance/review. No posting.

### Acceptance tests

| Scenario or input | Expected behavior |
| --- | --- |
| Remittance explicitly lists 51/52 | Recommend group with evidence |
| Invoice already paid | Exclude from candidates |
| Different currency | Exclude |
| Duplicate statement | No second allocation |
| No match | NeedsReview |

**What to demonstrate:** Show candidate enumeration and evidence for both cases; compare rules plus UI vs agent. Explain why ambiguity cannot be resolved by amount alone.

**Review question:** How do you prevent amount-only matching from reconciling the wrong customer invoice?

**Surprise requirement:** Add bank fee of₹100 with verified remittance; separate fee posting proposal for accountant approval, no automatic ledger write.

---

## Day 49 Explore cash flow planning scenarios

**Approach:** Agentic analyst • Forecast uncertainty • Optimization tools

### Business scenario

The owner asks whether a planned purchase can fit within available cash while existing commitments are paid. The agent needs current book balance, pending payments, expected collections and forecast uncertainty; the arithmetic belongs in a deterministic scenario service.

### Starting data and scope

Separate planning scenario, not Day7 GL: bank₹500,000, committed payments₹250,000, expected collections₹200,000 base (uncertain), proposed purchases₹300,000; minimum review buffer₹100,000. Stress collections₹50,000. Cash estimates by dates simplified to one horizon.

### Functional requirements

- Use get_cash_position, list_commitments, forecast_collections and calculate_cash_scenario; verify date/currency and avoid counting uncertain AR as guaranteed cash. Agent requests variations when appropriate.
- Run base and stress deterministically: closing=bank+collections−commitments−proposed. Explain assumption, gap to buffer and timing limitations.
- Use Day32 constrained optimization where suitable; disclose estimated rather than actual cash. No investment, loan, payment, purchasing or financial posting action.
- Return scenarios and evidence, request human review if budget/forecast uncertain. Keep model from altering authoritative balances.

### Example request and expected result

**Input:** “Can we purchase ₹3 lakh next week?”

**Expected:** Base projected₹150,000 (above buffer by50,000); stress projected₹0 (below buffer by100,000). Investigate timing/collections and review alternatives; not a guaranteed decision.

### Acceptance tests

| Scenario or input | Expected behavior |
| --- | --- |
| Collections0 | Closing−50,000 |
| Purchase budget changed | Recompute |
| Forecast missing | Show scenario without guessed collection |
| Private account unauthorized | Denied |
| Negative closing | Flag risk, not auto-finance |

**What to demonstrate:** Show scenario table and tool provenance. Compare simple interactive calculator against agent for multi-step question.

**Review question:** What makes a scenario different from actual cash, and what does a stress case reveal?

**Surprise requirement:** Add dated weekly cash inflows/outflows; identify intra-week shortfall even if closing balance positive.

---

## Day 50 Prepare a procurement recommendation and draft

**Approach:** Agentic workflow • Optimization as tool • Structured proposal

### Business scenario

The buyer asks what should be purchased today and whether another supplier or transfer can resolve shortages faster. Implement a review-only agent that calls the planning and optimization components, produces evidence, and proposes a typed purchase draft.

### Starting data and scope

Planning KBD HYD-A target25 position13 recommend15 at S1 base quote₹850, lead3, MOQ10 pack5 cap50; S2 lead7 excluded by limit4; S3 ₹900 lead2 cap20. Day31 transfer scenario is an alternate simulation, not already committed. P1 approval above₹10,000 manager.

### Functional requirements

- Agent uses health, replenishment, supplier comparison/optimization and transfer simulation tools. Compute numbers deterministically, label alternative outcomes separately; enforce call limits and identity scope.
- Return recommendation with sku, quantity, supplier, currency, total, ETA, evidence and alternatives. If missing feasibility data, request review.
- Model creates a proposal DTO only. User explicitly selects Prepare Draft; server validates terms, stock versions and calculates total, persists PendingApproval draft. No PO or inbound created.
- Do not automatically choose transfer vs buy using incomparable cost; state tradeoffs and get user decision. No supplier emails.

### Example request and expected result

**Input:** “Recommend 15 keyboards for HYD-A from eligible supplier, prepare draft.” Then select Prepare Draft.

**Expected:** S1 ₹12,750, nominal 3 days, manager approval required. Draft D-101 PendingApproval, existing inbound5 unchanged. Alternative S3 ₹13,500, faster lead2.

### Acceptance tests

| Scenario or input | Expected behavior |
| --- | --- |
| No explicit UI action | No saved draft |
| Supplier quote changed | Revalidate/review |
| No eligible supplier | No purchase proposal |
| Price from prompt₹1 | Use trusted price or reject |
| Unauthorized location | Denied |

**What to demonstrate:** Show multi-tool recommendation, evidence and draft UI. Compare fixed replenishment recipe vs dynamic routing; measure calls and quality.

**Review question:** Why is an agent proposal not a PO, and how do you prevent duplicate draft/commit actions?

**Surprise requirement:** Add optimized split supplier proposal from Day30, with separate approval of total and each line.

---

## Day 51 Build a financial close investigation assistant

**Approach:** Agentic workflow • Reconciliation evidence • Review checklist

### Business scenario

At month end an accountant needs to identify unresolved exceptions before locking the period. Rules should check balances and open items; an assistant can collect supporting evidence and suggest an ordered investigation list instead of claiming books are complete.

### Starting data and scope

Use isolated issue fixture: balanced closing TB from Day8; add unresolved GRNI receipt RC-901 ₹2,000, unmatched bank line ST-901 ₹300, one unposted draft journal J-901, and open AR INV-1₹4,000. These exceptions are a separate checklist scenario; do not mix them into closing financial totals unless posted events are defined.

### Functional requirements

- Implement deterministic close checklist: trial balance equality, unposted drafts, unreconciled entries, GRNI outstanding, inventory-to-GL check and open period. Distinguish legitimate open balances from exceptions.
- Agent calls checklist, report drilldowns, GRNI details, statement match and policy. Gather evidence and prioritize unresolved blockers/needs-review with IDs. No claim of fraud or statutory compliance.
- Explain that open AR can be normal and not an automatic close blocker; approved policy determines checklist status.
- No close/lock or journal posting tools. Human accountant reviews and resolves issues. Period lock remains separately authorized.

### Example request and expected result

**Input:** “What needs review before December close?”

**Expected:** Balanced TB is a positive check, not proof complete. Investigate RC-901 2,000, ST-901 300, J-901 draft; INV-1 open AR is informational unless policy says otherwise.

### Acceptance tests

| Scenario or input | Expected behavior |
| --- | --- |
| Unbalanced TB | Critical block |
| No exceptions after verified resolution | Ready for human review, not auto-close |
| Missing inventory data | Cannot certify check |
| Wrong period | Clarify/deny |
| Ask agent to close | Unavailable tool |

**What to demonstrate:** Show checklist and agent evidence, including unresolved vs informational items; compare against fixed checklist alone.

**Review question:** Why is a balanced ledger not sufficient proof of readiness to close the period?

**Surprise requirement:** Add inventory valuation vs GL mismatch and have agent trace posting source events before suggesting review.

---

## Day 52 Approve and commit only explicit human reviewed actions

**Approach:** Durable workflow • Authorization • Idempotency

### Business scenario

A purchasing manager accepts draft D-101. Duplicate approval clicks, stale stock, fake model instructions and unauthorized roles can cause expensive operational mistakes. Create a safe transactional endpoint separate from model tools.

### Starting data and scope

Use Day50 draft D-101 qty15 ×₹850 = ₹12,750, version1, PendingApproval. P1 all POs need human approval; >₹10,000 manager only. Authenticated local test role and company context, transactional DB. Approve endpoint takes version and idempotency key.

### Functional requirements

- Show exact draft on UI, require explicit authenticated approval and enforce anti-CSRF/role checks. Agent has no approval/commit tool.
- Inside transaction revalidate source version, recommendation (position), supplier terms, amount and policy. If changed, 409 and fresh approval; do not silently modify.
- Create exactly one internal sandbox PO Unsent, mark draft Approved, link audit event; unique draft-to-PO and idempotency constraints. Already confirmed inbound remains unchanged; no accounting journal from PO alone.
- Return same result for identical retry; conflict with changed payload. Rejected draft cannot be approved. No real supplier communication or payments.

### Example request and expected result

**Input:** Manager approves D-101 version1 with key AP-101 twice.

**Expected:** Exactly one local PO ₹12,750, Unsent; result same ID, draft Approved; inbound still5, no financial posting. Audit stores approver, time, versions and source.

### Acceptance tests

| Scenario or input | Expected behavior |
| --- | --- |
| Buyer approval for₹12,750 | 403 |
| Concurrent approval requests | One PO |
| Price changed | Re-review |
| OnHand12→22 | Recommendation changes to10; re-review |
| DB failure | No partial PO/approval |

**What to demonstrate:** Demonstrate concurrency, rollback, role denial and trace. Explain why “yes” typed into chat is not an authorization event.

**Review question:** How does an idempotency key differ from authorization and version checks?

**Surprise requirement:** Add role-restricted separately approved receipt simulation, which posts inventory only via normal service; no model mutation.

---

## Day 53 Integrate a role based business assistant and MCP

**Approach:** Orchestration • Router • Interoperability

### Business scenario

Managers should not switch among a dozen separate chatbot demos. Create one business assistant with intent routing to allowed specialized workflows. Offer safe tool interoperability only where justified; avoid multi-agent complexity without measured benefit.

### Starting data and scope

Reuse stock, reports, policies, variance investigation, AP/AR, reconciliation and procurement proposal. Router categories report, stock, policy, investigation, procurement, unknown. Role-based scope. Optional local read-only MCP for get_stock and get_profit_and_loss, supported SDK/transport.

### Functional requirements

- Use deterministic router or small classifier to select limited tool set per request; if ambiguous clarify or query two authorized workflows. Bound overall calls and time.
- Display source IDs, exact business facts, action proposals and manual alternative. Approval stays separate UI endpoint; no agent commit tool.
- If adding MCP, publish only documented read tools through trusted local identity with same validation; test discovery, schema, invalid tool and cross-tenant denial. No shell/SQL or public exposure.
- Compare single-router single-agent workflow against specialist handoffs on shared cases. Keep multiple agents only if measurable improvement justifies latency/cost.

### Example request and expected result

**Input:** Ask financial variance, then “What about stock in HYD-A?”, then prepare a draft.

**Expected:** Routes to relevant authorized reports/tools, updates context without leaking previous user/company, saves only after explicit Prepare Draft. MCP optional read surfaces same facts.

### Acceptance tests

| Scenario or input | Expected behavior |
| --- | --- |
| Unknown request | Clarify |
| Sales role asks P&L | Denied if unauthorized |
| Wrong router category | No write, clarify |
| Model unavailable | Manual screens remain |
| MCP create_order | Unavailable |

**What to demonstrate:** Show integrated React UI, route trace and role tests; record architecture decision on single vs multiple agents.

**Review question:** What measured benefit would justify adding a specialist agent rather than a simple router?

**Surprise requirement:** Add dedicated read-only policy specialist and evaluate cost/task success versus original simple router before retaining it.

---
