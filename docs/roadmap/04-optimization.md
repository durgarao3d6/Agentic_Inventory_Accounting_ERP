# Days 28–35: Operations research and optimization

[Roadmap](README.md) · [Shared fixtures](fixtures.md) · [Architecture](../architecture.md) · [Evaluation gates](evaluation.md)

**Phase exit:** Validate constraints independently, show feasibility/status and objective, compare simple heuristics; recommendations never mutate stock or books.

## Day 28 Calculate an economical purchase quantity

**Approach:** Operations research • EOQ • Cost modelling

### Business scenario

A buyer places many small orders, increasing ordering costs; large orders may tie up stock and increase holding cost. Learn a classical economic order quantity model, then test its assumptions rather than letting an LLM suggest arbitrary order sizes.

### Starting data and scope

Isolated annual scenario KBD demand D=1,200 units; fixed order cost S=₹500/order; annual holding cost H=₹40/unit/year. Assume steady demand, instantaneous replenishment at order arrival, no shortages or discounts. Pack size10, MOQ10.

### Functional requirements

- Use EOQ=sqrt(2×D×S/H). Cost for candidate Q = D/Q×S + Q/2×H (annual ordering + holding costs only). Validate nonnegative demand and positive cost/holding inputs.
- Calculate feasible pack multiples nearest EOQ, plus MOQ when binding; choose lowest evaluated cost. Clearly label exclusions and assumptions.
- Represent the model as a reusable deterministic service and show sensitivity to ordering/holding costs.
- Return recommendation and cost breakdown; no order commit, no AI call, no claim of production optimum when assumptions fail.

### Example request and expected result

**Input:** Calculate EOQ and compare Q170 and Q180.

**Expected:** Continuous EOQ≈173.21; nearest feasible optimum170 units, cost≈₹6,929.41 versus Q180≈₹6,933.33 annually under assumptions.

### Acceptance tests

| Scenario or input | Expected behavior |
| --- | --- |
| Demand0 | Recommend0; no divide by zero |
| Holding cost0 | No finite classic EOQ optimum; needs review |
| Pack0 | Invalid |
| MOQ200 | Choose feasible minimum or evaluate candidates |
| Double holding cost | EOQ decreases |

**What to demonstrate:** Show cost curve, formula, test results and limitations. Explain difference between EOQ and reorder timing.

**Review question:** Which EOQ assumptions break when lead time is uncertain or quantity discounts apply?

**Surprise requirement:** Add quantity price breaks; enumerate feasible candidates instead of using classic EOQ blindly.

---

## Day 29 Calculate reorder point and service safety stock

**Approach:** Operations research • Inventory position • Business constraints

### Business scenario

A buyer knows how much is currently available and what is arriving soon, but must decide when and how much to replenish. Create a deterministic target-stock calculator using demand and lead time, with explicit safety input.

### Starting data and scope

Planning KBD HYD-A: onHand12, reserved4, confirmed open inbound5 ETA Dec24; daily demand4, lead3 days, review2 days, safety5, MOQ10, pack5. Horizon lead+review=5 days. No backorders in fixture; draft/unsent orders are not confirmed inbound.

### Functional requirements

- Available=8; reorder point = demand×lead + safety; target = ceil(demand×(lead+review)+safety). Position=available+eligible confirmed inbound within horizon.
- Raw shortage=max(0,target−position). If positive, round max(raw,MOQ) up to pack multiple; if zero recommend0. Do not add unconfirmed or closed POs.
- Return calculation, inputs, supplier terms and time. Validate missing/negative inputs; outcome needsReview if data absent.
- Compare sensitivity to larger safety stock and lead time. Numerical rule must be tested before an agent tool calls it.

### Example request and expected result

**Input:** Calculate for default S1 KBD001.

**Expected:** ROP17, target25, position13, raw12, recommendation15. At ₹850 per unit estimated₹12,750, no PO created.

### Acceptance tests

| Scenario or input | Expected behavior |
| --- | --- |
| Inbound outside horizon | Position8 raw17 recommend20 |
| Position≥target | Recommend0 |
| Raw1 MOQ10 pack5 | 10 |
| Pack0 | Invalid |
| Unknown demand | Needs review |

**What to demonstrate:** Show service, formula breakdown, boundary tests and comparison with Day 28 EOQ. Explain why target differs from continuous review ROP.

**Review question:** Why separate reorder point from target position, and when is confirmed inbound eligible?

**Surprise requirement:** Use quantile forecast over lead/review horizon as alternate target and compare using Day35 simulation; avoid double safety counting.

---

## Day 30 Optimize sourcing across approved suppliers

**Approach:** Integer programming • OR-Tools • Hard constraints

### Business scenario

No single eligible supplier can supply the required quantity at the cheapest price. Build an allocation model that minimizes landed purchase cost while meeting shortage quantity, capacity, lead-time and order-pack requirements.

### Starting data and scope

Need exactly15 KBD001 within4 days. Synthetic offers: S1 ₹850/unit, cap10, lead3; S2 ₹800, cap50, lead7 (ineligible); S3 ₹900, cap20, lead2. All approved, MOQ5 and pack5 for this isolated optimization. No fixed order fees. Use OR-Tools MIP/CP-SAT or enumerate small case as reference.

### Functional requirements

- Variables integer pack counts per eligible supplier; each order if nonzero satisfies MOQ/capacity, lead≤4 and approval. Sum quantity=15.
- Minimize sum quantity×cost. Use integer paise or rupee values for solver; return feasible/optimal/infeasible status and allocations. Never silently relax hard constraints.
- Verify solution using independent validator and brute-force tiny test. Return alternatives and explain rejected offers.
- Do not generate a purchase order automatically; user reviews proposed allocations.

### Example request and expected result

**Input:** Optimize 15 units given offers above.

**Expected:** S1 10 and S3 5; total ₹13,000, versus S3 all15 ₹13,500. S2 excluded for lead7. Optimal for fixture.

### Acceptance tests

| Scenario or input | Expected behavior |
| --- | --- |
| S1 cap0 | S3 15 cost13,500 |
| S3 cap0 | Infeasible |
| Need16 and pack5 exact | Infeasible (change rule explicitly if overbuy allowed) |
| Unapproved offer | Excluded |
| Solver timeout | Return best feasible with status, never label optimal |

**What to demonstrate:** Show variables, constraints and solver result validated manually. Compare naive cheapest-first with constraints.

**Review question:** Why model integer pack counts instead of continuous quantities or LLM-generated recommendations?

**Surprise requirement:** Add fixed supplier ordering fee and allow bounded extra quantity with holding penalty.

---

## Day 31 Optimize transfers between warehouses

**Approach:** Network flow • Integer quantities • Cost minimization

### Business scenario

One store has a shortage while two other stores have excess stock. A transfer may solve it faster than a purchase, but donor locations must keep enough stock for their own demand. Minimize transfer cost while meeting the target.

### Starting data and scope

KBD HYD-A needs12 units to reach target20 from available8. HYD-B available35, donor min20, transferable15, cost₹20/unit; HYD-C available8, donor min4, transferable4, cost₹10/unit. Transit1 day for both. No warehouse C in accounting fixture; add only for scenario.

### Functional requirements

- Variables integer transfers B→A, C→A. Constrain each donor ≤max(0,available−min) and total=12; minimize total cost. Validate same SKU, distinct warehouses and permissions.
- Return projected availability after arrival, transfer costs and residual shortage if exact fulfillment impossible (report infeasible or explicit partial mode).
- Run deterministic independent solution checker and label scenario as hypothetical; no stock movement or journal.
- Compare suggested transfer with separate purchase alternative; transfer cost is not full purchase cost and does not increase total inventory.

### Example request and expected result

**Input:** Optimize 12 units with both donors.

**Expected:** C→A4 (₹40) and B→A8 (₹160): total₹200; A20, B27, C4 projected after arrival. No records changed.

### Acceptance tests

| Scenario or input | Expected behavior |
| --- | --- |
| C cap0 | B12, cost240 |
| B max5 C max4 | Infeasible exact12, partial9 if enabled |
| Unauthorized donor | Excluded/denied |
| Negative required | Invalid |
| Donor min exceeds available | Transferable0 |

**What to demonstrate:** Show optimized allocations and before/after projections, not immediate availability. Explain why donor constraints matter.

**Review question:** How do donor safety limits and delivery deadlines affect transfer feasibility?

**Surprise requirement:** Add lane capacity and transit time deadline with a min-cost flow solver.

---

## Day 32 Optimize purchases within a cash budget

**Approach:** Knapsack • Integer optimization • Finance constraints

### Business scenario

The owner has limited cash and several shortages. Buying every desired item is infeasible. Build an optimization experiment that selects purchase packs to maximize a business-approved shortage benefit under a strict budget. Benefits are illustrative scores, not guaranteed sales or profit.

### Starting data and scope

Budget₹12,000. KBD pack5 costs₹4,250, benefit1,500 points, maximum2 packs. MON one unit costs₹7,500, benefit4,000 points, maximum1. All approved supplier terms; no tax/freight. Compare options by total benefit, then lower cost for ties.

### Functional requirements

- Define integer quantities/pack decisions and budget inequality; maximize benefit subject to capacities and known cash budget. Use exact integer currency values.
- Enumerate small fixture and compare solver result. If budget excludes all items, choose zero if allowed. Include remaining cash and rejected alternatives.
- Input budget must come from authorized user or cash planning service, not from predicted receivables counted as certain.
- Display proposal only; no invoice, purchase order, payment or loan. Revalidate if cash/terms change.

### Example request and expected result

**Input:** Optimize packs for ₹12,000.

**Expected:** One KBD pack + one MON = cost₹11,750, benefit5,500, remaining₹250. Two KBD packs cost8,500 benefit3,000; not chosen.

### Acceptance tests

| Scenario or input | Expected behavior |
| --- | --- |
| Budget₹7,000 | One KBD pack (benefit1,500) |
| Budget0 | No purchase |
| Budget₹8,500 | One MON benefit4,000 beats two KBD packs |
| Negative cost or unknown benefit | Invalid/review |
| Budget changes before review | Recompute |

**What to demonstrate:** Show solution checker and compare with greedy ordering. Explain how benefit estimates and cash constraints affect choices.

**Review question:** Why is a synthetic benefit score not a guaranteed profit, and what must be revalidated?

**Surprise requirement:** Add mandatory critical item constraint and infeasible-budget warning instead of reducing safety arbitrarily.

---

## Day 33 Optimize shelf allocation under product constraints

**Approach:** Integer optimization • Merchandising • Explainable objectives

### Business scenario

A store has limited display space. It wants to allocate units to products with higher expected contribution, while retaining a minimum assortment of everyday accessories. Model the decision explicitly rather than ask generative AI to allocate shelves.

### Starting data and scope

10 identical shelf slots. Each unit uses1 slot. KBD contribution₹400/unit max6, MSE₹200 max6, CAB₹45.50 max10 min2. Assume all displayed units sell for this toy model; real demand and margin uncertainty require later validation. Use integer paise objective.

### Functional requirements

- Choose integer display units satisfying total≤10, per-product limits and minimum CAB2. Maximize total assumed contribution.
- Solve and independently verify all constraints and objective. Compare heuristic highest margin first while reserving minimum assortment.
- Return suggested units, occupied slots and assumptions. Do not change actual planograms, prices or inventory.
- If minimums cannot fit, return infeasible and do not silently violate them.

### Example request and expected result

**Input:** Optimize the ten slots.

**Expected:** KBD6, MSE2, CAB2; assumed contribution₹2,891, 10 slots. No guarantees of actual sales.

### Acceptance tests

| Scenario or input | Expected behavior |
| --- | --- |
| Shelf slots1 with CAB min2 | Infeasible |
| KBD max0 | Choose other products within caps |
| Negative contribution input | Handle explicitly, don't force extras |
| Equal contribution | Stable tie rule |
| Constraint cap exceeded | Independent validator rejects |

**What to demonstrate:** Show solver result and manual expected value. Explain why a sales forecast should inform realistic contribution.

**Review question:** Why do deterministic constraints matter more than a language model's suggestion of a shelf layout?

**Surprise requirement:** Add differing shelf space per product and compare to simple ranking.

---

## Day 34 Allocate scarce stock across competing orders

**Approach:** Allocation optimization • Priority policy • Fairness

### Business scenario

Two customer orders require more stock than the warehouse can fulfill immediately. Build transparent allocation rules that reflect an approved priority policy, not a model's arbitrary preference or hidden personal profiling.

### Starting data and scope

Available8 KBD units. Order A needs6 priority weight3; Order B needs6 weight1. Allow partial fulfillment for this exercise. Maximize weighted fulfilled units under available stock. Weights assigned from documented service agreements, not customer sensitive characteristics.

### Functional requirements

- Choose nonnegative integer allocation per order, ≤ requested remaining qty and total≤8. Optimize weighted units; tie-break by earlier confirmed time then ID if same weights.
- Return allocated, remaining and objective with reason policy. Use a deterministic greedy baseline and compare for this simple case; note more constraints may require solver.
- Validate orders and permission; do not reserve or dispatch automatically. Revalidate at explicit reservation in business service.
- Include scenario where full-order-only rule makes partial allocations invalid; handle infeasible status or alternative explicitly.

### Example request and expected result

**Input:** Allocate eight units with given priorities.

**Expected:** A6, B2, remaining B4; weighted score20. No reservation changed.

### Acceptance tests

| Scenario or input | Expected behavior |
| --- | --- |
| Available0 | Both0 |
| Equal priority | Earlier order first under tie-break |
| Cancelled order | Excluded |
| Full-order only | A6, B0 under weights |
| Race changes available | Revalidate before commit |

**What to demonstrate:** Show mathematical policy, baseline equivalence and constraints. Explain why business-approved priority must be auditable.

**Review question:** How do priorities become a documented business policy rather than an arbitrary model decision?

**Surprise requirement:** Add urgent orders with promised date and compare priority policy consequences with business stakeholders.

---

## Day 35 Simulate inventory policies and measure business value

**Approach:** Simulation • Stockout and holding costs • Policy selection

### Business scenario

A replenishment formula may improve stock availability but tie up extra capital. Compare simple policy and optimizer/forecast-driven policy under the same demand path; measure trade-offs before adding a recommendation agent.

### Starting data and scope

Toy daily demand [4,4,4,4], opening stock8, lost sales (no backorder), no inbound. Policy A no reorder. Policy B orders8 end of day1, arrives start day3. Unit acquisition cost₹600; optional ordering fee₹100, daily holding charge₹1/unit end-of-day, lost-sale proxy₹200 per unit. Apply same timing to larger synthetic Days11/23 data.

### Functional requirements

- Simulate receipts at start of day, then demand fulfillment, then orders. Track ordered/received, end stock, lost units, fill rate, holding and ordering cost; do not double count sale revenue or acquisition as profit.
- Compare policies using identical demand/lead scenarios. Calculate per-SKU and aggregate results; report assumptions for lost-sale proxy and use repeated seeded simulations for generalization.
- Keep simulation separate from real balances. No policy auto-deployment based on synthetic results.
- Expose results to future AI tools as typed scenario outputs, with scenario ID and parameters.

### Example request and expected result

**Input:** Run both policies on four-day toy path.

**Expected:** A fulfills8/16, lost8, end stocks[4,0,0,0], fill50%; B fulfills16, lost0, end[4,0,4,0], fill100%. Proxy cost A=4+1600=1604; B=8+100=108 (purchase acquisition excluded from these policy proxy costs).

### Acceptance tests

| Scenario or input | Expected behavior |
| --- | --- |
| Zero demand | Fill rate undefined/label |
| Delayed receipt past demand | Lost sales recorded |
| No negative stock | Invariant |
| Same scenario seed | Same outcomes |
| Use future demand in policy | Leakage / unfair comparison flagged |

**What to demonstrate:** Show day timeline and metrics; compare 3 policies on held-out demand scenarios. Explain why proxy costs are not actual profit.

**Review question:** Why is a simulated policy-cost win not a real business ROI claim?

**Surprise requirement:** Add backorder scenario, uncertain demand and supplier disruptions; compare sensitivity without promising ROI.

---
