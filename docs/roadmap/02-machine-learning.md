# Days 11–20: Machine learning

[Roadmap](README.md) · [Shared fixtures](fixtures.md) · [Architecture](../architecture.md) · [Evaluation gates](evaluation.md)

**Phase exit:** Freeze data splits; measure baseline versus trained models on identical holdouts, document leakage checks and model version; ordinary ERP remains operational if model fails.

## Day 11 Create reproducible model training datasets

**Approach:** ML data engineering • Temporal splits • Leakage prevention

### Business scenario

The company has a transactional ERP but little historical data. Build a reproducible synthetic dataset so forecasting, delay prediction and anomaly detection can be tested against known labels before any real customer data is used.

### Starting data and scope

Generate 180 consecutive days for KBD, MSE and CAB, seed42. Demand base 4/2/1, weekend +1, promo every 14th day +2, random integer noise −1..1; clip at0. On every 20th day simulate availability cap0; observed sales=min(demand,cap) and mark stockout. Use exact demand only for simulated validation; never expose future actuals as features.

### Functional requirements

- Export rows with day, date, sku, warehouse, past sales, promotion, availability/stockout and observed sales. Create reproducible generation and data dictionary; preserve actual synthetic demand in separate label file.
- Split chronologically days1–120 train, 121–150 validation, 151–180 holdout. No random split for forecasting.
- Build profiling report for missing days, duplicates, zeros, censored stockout days and distributions. Distinguish missing and zero sales.
- Version dataset and code; write tests for dates and split boundaries. Establish identical inputs for all future forecasting models.

### Example request and expected result

**Input:** Generate data twice with seed42, then inspect day20.

**Expected:** 540 SKU-day rows; 360 train,90 validation,90 test. Day20 observed sales0 with stockout flag true; reproducible data hash in chosen runtime.

### Acceptance tests

| Scenario or input | Expected behavior |
| --- | --- |
| Duplicate SKU/date | Rejected or explicitly deduped |
| Missing date | Flag, not silent zero |
| Holdout rows in training | Test fails |
| Seed unchanged | Identical data |
| Stockout day | Mark censoring; no false true-demand assumption |

**What to demonstrate:** Show sample CSV, split manifest, and data quality report. Explain why real demand is not always observable.

**Review question:** How can using stockout-censored sales as demand mislead a model?

**Surprise requirement:** Add another warehouse with differing weekday demand and confirm grouped chronological splits.

---

## Day 12 Compare simple sales forecasting baselines

**Approach:** Statistics • Backtesting • Forecast metrics

### Business scenario

A buyer wants a forecast before choosing expensive ML or deep learning. Establish transparent baselines that every later model must beat under the same time split.

### Starting data and scope

Toy KBD training seven days [3,4,5,4,4,3,5]; test actual [4,6,2]. Generate three fixed-horizon predictions using mean and last-value baselines. On Day 11 data also compare seasonal naive (same weekday last week). No training on test actuals.

### Functional requirements

- Implement methods and store forecast origin, horizon, model version and predicted units. Use nonnegative outputs; do not round error calculations.
- MAE = mean absolute error; WAPE = sum absolute errors / sum actuals; return undefined if actual sum is zero. Record bias and per-SKU metrics.
- Use rolling-origin validation and report holdout separately. Exclude/flag censored labels consistently; on synthetic data optionally evaluate against known latent demand and label that experiment.
- Display actual and predicted chart and a comparison table. Do not use LLM for numerical predictions.

### Example request and expected result

**Input:** Seven-day mean and last-value for toy test above.

**Expected:** Mean predicts [4,4,4], MAE1.33/WAPE33.33%; last value [5,5,5], MAE1.67/WAPE41.67%. Tiny case checks math only.

### Acceptance tests

| Scenario or input | Expected behavior |
| --- | --- |
| All targets zero | WAPE undefined |
| Negative predicted units | Reject or documented clipping |
| Missing history | Insufficient data |
| Future actual added | Old forecast unchanged |
| Split date repeated | No leakage |

**What to demonstrate:** Show reproducible metric report and explain whether baseline wins on each SKU. Baseline remains available for fallback.

**Review question:** Why should every forecasting model compete against seasonal naive on identical origins?

**Surprise requirement:** Add Croston-style intermittent demand method later; compare with the seasonal baseline on zero-heavy series.

---

## Day 13 Train a gradient boosted demand forecast

**Approach:** ML • Feature engineering • LightGBM or ML.NET

### Business scenario

Promotions and calendar patterns affect demand. Test whether a tree-based ML model improves over the simple baselines rather than assuming it does. This will serve as a numerical component for future inventory tools.

### Starting data and scope

Use Day 11 chronological data. Candidate features: lag1/7/14 observed sales, trailing7 mean computed only from prior days, weekday, known future promotion flag, SKU category, prior stockout flag. Use LightGBM or a compatible boosted regression learner. Predict next-day/rolling horizon consistently with Day 12.

### Functional requirements

- Build lag features with group by SKU then shift. Never include today's target or actual future stock availability; fit preprocessing on train.
- Train on days1–120, tune on121–150, freeze settings before holdout151–180. Compare same forecast horizons against naive and moving average.
- Report MAE, WAPE, bias, inference time and train size. Clip negative predictions with documented policy. Inspect feature importance without claiming causation.
- Expose forecast artifact metadata and test reproducibility. If simpler baseline wins, keep it as champion.

### Example request and expected result

**Input:** Forecast held-out days for KBD001 using only permitted features.

**Expected:** A report comparing each method with actuals and error; no prescribed winning accuracy because model and random fixture vary. Select champion based on predeclared metric and cost.

### Acceptance tests

| Scenario or input | Expected behavior |
| --- | --- |
| Lag7 on early dates | Missing history handled |
| Today's observed sales in feature list | Leakage test fails |
| Train/test shuffled | Reject |
| Missing promotion flag | Defined unknown/default strategy |
| Model fails | Baseline available |

**What to demonstrate:** Show feature sample, hyperparameters and holdout report; explain why this is predictive ML rather than an AI agent.

**Review question:** Which features are known at prediction time, and which would create look-ahead leakage?

**Surprise requirement:** Use one pooled model across all SKUs versus one per SKU; compare generalization and operational cost.

---

## Day 14 Forecast uncertain demand and service levels

**Approach:** ML • Quantile forecasts • Calibration

### Business scenario

A single expected demand value can conceal risk of stockouts. Generate a demand range and measure whether it covers actual sales sufficiently often. The inventory planner will use this information to choose service targets later.

### Starting data and scope

Use rolling-origin residuals from Day 12/13. For a toy illustrative run forecast4 units/day with held-out interval [2,6] for actuals [4,6,2]. Use empirical residual quantiles or quantile regression (e.g., P10/P50/P90), trained without holdout data. Distinguish prediction intervals from model accuracy.

### Functional requirements

- Produce nonnegative lower/median/upper predictions with monotonic order and forecast origin. Calculate interval coverage and width on untouched holdout; use pinball loss for quantile model if implemented.
- Choose nominal P10–P90 interval (80%) and evaluate calibration per SKU, not claim guaranteed exact coverage.
- Keep point estimate and interval separate; explain small dataset limitations. Do not describe forecast intervals as commitments.
- Store forecast version and expose read-only service. Compare interval method cost and quality to residual baseline.

### Example request and expected result

**Input:** Toy interval [2,6] for three actuals [4,6,2].

**Expected:** All three actuals covered (100% on tiny sample), width4 each. This is not proof of 80% calibration on future data.

### Acceptance tests

| Scenario or input | Expected behavior |
| --- | --- |
| Lower>upper | Validate/reorder with documented policy |
| Actual beyond upper | Coverage miss recorded |
| Zero history | Needs review |
| Holdout residual used for fitting | Leakage test fails |
| Censored sales | Explain exclusion policy |

**What to demonstrate:** Show calibration table and band chart; discuss uncertainty and asymmetric costs.

**Review question:** How does interval coverage differ from point forecast error, and why does sample size matter?

**Surprise requirement:** Compare P90 demand-based stocking with mean-based stocking using Day 35 simulation.

---

## Day 15 Handle intermittent demand and dormant products

**Approach:** Statistics and ML • Segmentation • Zero-heavy series

### Business scenario

Accessories may sell irregularly, while some SKUs are discontinued. Averages or percentage forecast errors can mislead the buyer. Build a separate demand strategy for intermittent and dormant products.

### Starting data and scope

Create a 14-day intermittent example [0,0,2,0,0,0,3,0,0,1,0,0,0,0]. Another SKU has all zero recorded sales with known availability. Use a documented mean baseline and optionally Croston/SBA. Keep out-of-stock days flagged separately.

### Functional requirements

- Calculate zero-day fraction and average inter-demand interval from known available days. Mark items with insufficient history rather than infer zero demand.
- Compare average-demand baseline with intermittent forecasting method on chronological held-out data. Use MAE and bias; WAPE undefined when total actual demand0.
- Distinguish dormant/discontinued from intermittent using explicit product status, not model guess. No automatic delisting.
- Return recommended forecast method and warning fields. Do not let the model mutate purchasing policy.

### Example request and expected result

**Input:** For 14-day list, total demand6 and 3 nonzero days.

**Expected:** Mean 6/14 ≈0.429 units/day; zero fraction11/14≈78.6%. Flag intermittent under exercise rule nonzero days <50%, no proof of discontinuation.

### Acceptance tests

| Scenario or input | Expected behavior |
| --- | --- |
| All zero, availability known | Dormant candidate, not automatic delete |
| All zero due to stockout | Unknown demand |
| Missing dates | Flag |
| No holdout positives | WAPE undefined |
| Nonzero fraction exactly50% | Not intermittent under rule |

**What to demonstrate:** Show segmentation and backtest; explain why one model may not fit every SKU.

**Review question:** Why can WAPE be undefined, and what does sparse demand mean for reorder decisions?

**Surprise requirement:** Add service-level sensitivity for high-margin intermittent SKU versus low-margin one.

---

## Day 16 Predict late customer payments

**Approach:** ML classification • Accounts receivable • Calibration

### Business scenario

An accountant cannot manually prioritize every outstanding invoice. Build a model that predicts whether a new invoice may be paid late, while preserving due dates and ledger balances as authoritative facts.

### Starting data and scope

Generate synthetic 300 invoices over 12 months with known due dates, payment dates, customer historical average days late, invoice amount, payment terms and dispute flag only if known at scoring. Label late if paid after due date; exclude open invoices without observed outcome from supervised labels (or explicitly use censoring strategy). Fixed chronological train/val/test. Use logistic regression baseline, compare tree classifier.

### Functional requirements

- Calculate past customer features only from previously settled invoices. No future payment date or later dispute results in features.
- Train and evaluate precision, recall, PR-AUC and probability calibration; choose threshold on validation based on review capacity, not arbitrary accuracy.
- Return invoiceId, risk probability, model version, scoredAt and review category; do not alter ageing, credit limit or send reminders.
- Include unknown/new customer handling and compare with simple overdue/history rule; show confusion matrix and limitations.

### Example request and expected result

**Input:** Toy model returns 0.82 for invoice X; review threshold0.70.

**Expected:** X is flagged high-risk for human review, not declared unpaid or overdue. Original due date and amount remain unchanged.

### Acceptance tests

| Scenario or input | Expected behavior |
| --- | --- |
| Probability exactly0.70 | Flag under ≥ threshold |
| Open unknown outcome | Not treated as negative label |
| Unseen customer | Fallback or missing-history marker |
| Future outcome feature | Leakage test fails |
| Uncalibrated probability | Report limitation |

**What to demonstrate:** Show data generation, evaluation table, threshold tradeoff and prediction endpoint. Compare false positives against staff review time.

**Review question:** When is recall more important than precision, and how does review capacity affect the threshold?

**Surprise requirement:** Calibrate probabilities on validation set and test Brier score before/after.

---

## Day 17 Predict supplier delivery lead times

**Approach:** ML regression • Purchasing risk • Time-aware features

### Business scenario

A purchase order promises a delivery in three days, but previous shipments often arrive late. Estimate actual supplier lead time and risk of late arrival using historical received orders rather than letting an LLM guess.

### Starting data and scope

Generate 240 received synthetic PO lines across S1/S2/S3 and multiple months; features order date, supplier, SKU, quantity, stated lead days, prior lead statistics available at order time, known seasonal flag. Target = receipt date − order date in days. Keep open POs out of regression labels. Use median-by-supplier and gradient boosted regression baselines.

### Functional requirements

- Use chronological splits; compute historical aggregates strictly from receipts known before order time. Validate nonnegative lead durations.
- Report MAE in days, bias, p90 absolute error and per-supplier performance. Optionally estimate probability receipt exceeds promised date with separate classifier.
- Expose prediction as estimate with model ID and timestamp; never change confirmed supplier ETA. Distinguish expected ETA from promised ETA.
- Use fallback median/history for sparse suppliers and flag unknown. Do not send reminders automatically.

### Example request and expected result

**Input:** S1 PO promised3 days, model estimates5 days.

**Expected:** Risk indicator: estimated lead5, promised3, potential gap2 days; current confirmed date is unchanged. This is a forecast, not proof delay occurred.

### Acceptance tests

| Scenario or input | Expected behavior |
| --- | --- |
| Negative target | Rejected |
| Open PO | No target used |
| Unknown supplier | Insufficient history/fallback |
| Receipt exactly promised | Not late |
| Large error on new supplier | Reported separately |

**What to demonstrate:** Show held-out baseline comparison and inference output. Explain how purchasing decisions would use estimates cautiously.

**Review question:** Why is a predicted arrival date different from a supplier commitment?

**Surprise requirement:** Compare lead prediction with separate late-delivery classifier and choose based on business decision need.

---

## Day 18 Detect unusual stock movements and expenses

**Approach:** Unsupervised ML • Anomaly detection • Human investigation

### Business scenario

A stock adjustment of fifty units or a large expense may warrant review but is not necessarily fraud. Build an anomaly detector to prioritize investigation, without changing ledger or inventory records.

### Starting data and scope

Create 300 synthetic movements with SKU/site, signed quantity, type, actor role, time and known cost; inject 15 labelled unusual cases (large adjustments, rare reversals). Create expense sample with amounts/category. Define a simple threshold baseline before trying Isolation Forest or robust z-score. Labels are only for evaluation.

### Functional requirements

- Normalize quantities relative to product/site history; encode categories and fit only training data. Do not train on evaluation labels.
- Produce anomaly scores and top-K review queue; report precision@K, recall of injected cases, alert volume and false positives. Compare against deterministic thresholds.
- Return evidence fields and score, not a fraud judgment. Restrict access to source records; use no personal employee profiling or automated sanction.
- Retain alert acknowledgement/dedup and no financial/stock changes.

### Example request and expected result

**Input:** Adjust KBD by −50 when typical absolute adjustment is ≤3; threshold10.

**Expected:** Flag unusual quantity under baseline; ML score may vary. Evidence states size and comparison, not that theft occurred.

### Acceptance tests

| Scenario or input | Expected behavior |
| --- | --- |
| Normal adjustment2 | Not flagged by threshold |
| Amount exactly10 | Not flagged if strict >10 |
| Repeated event | One review alert |
| Missing history | Flag limited evidence |
| Injected case missed | Count false negative |

**What to demonstrate:** Show score histogram, comparison table, reviewed false positives and data assumptions. Explain why anomaly detection is not root-cause analysis.

**Review question:** What would cause an anomaly detector to flag a legitimate transaction and how would you verify it?

**Surprise requirement:** Evaluate separate per-SKU models vs one global model using the same injected holdout.

---

## Day 19 Categorize bank statement entries

**Approach:** Supervised ML and rules • Text classification

### Business scenario

Bank statements contain inconsistent transaction descriptions. The accountant wants suggested categories so reconciliation is faster. Correct known supplier references should use deterministic mappings; unfamiliar descriptions should be suggested rather than posted.

### Starting data and scope

Generate 200 labeled synthetic bank narratives across CustomerReceipt, SupplierPayment, Rent, Utilities, BankFee, Unknown. Example “NEFT S1 PO-1” → SupplierPayment; “BANK SMS SERVICE FEE” → BankFee. Compare exact/reference rule, TF-IDF plus logistic classifier; group split by description template to reduce leakage.

### Functional requirements

- Normalize description without losing useful reference tokens; redact sensitive identifiers. Fit vocabulary on train only. Keep unknown class and minimum confidence threshold.
- Report macro-F1, per-category precision/recall and review rate; compare rules with model; document that low confidence is not necessarily wrong.
- Suggest category, evidence and confidence; accountant confirms before any posting. Do not generate journal automatically from prediction.
- Show source text and editable review field. Do not classify as payment match without amount/reference validation.

### Example request and expected result

**Input:** “BANK SMS SERVICE FEE”, known category mapping, amount₹300 debit.

**Expected:** Suggest BankFee with source evidence; unmatched statement remains unposted until accountant validates.

### Acceptance tests

| Scenario or input | Expected behavior |
| --- | --- |
| Known exact supplier reference | Rule wins |
| Ambiguous “TRANSFER” | Unknown/review |
| New unseen template | Measured on holdout |
| Duplicate row | No duplicate posting |
| Model uncertainty | Review; no auto-classification commit |

**What to demonstrate:** Show comparison confusion matrix and review form. Explain why classification is not accounting reconciliation.

**Review question:** Why should an exact supplier reference take precedence over a probabilistic text category?

**Surprise requirement:** Add human feedback labels and retrain offline with versioned approval of dataset.

---

## Day 20 Deploy a model inference service to the ERP

**Approach:** ML engineering • Model registry • Reliability

### Business scenario

Forecasting, risk and categorization experiments exist in notebooks or console programs. Make one selected model callable by the .NET app in a stable, observable way so later tools can reuse it without rerunning training for every request.

### Starting data and scope

Choose Day 13 demand champion and Day 16 risk model. Use ML.NET in-process or a small private Python HTTP inference service. Keep versioned model artifact plus preprocessing/schema manifest; preserve baseline and fixed test examples.

### Functional requirements

- Define typed forecast and risk DTOs including modelVersion, asOf, features/schema version, estimate and status. Validate input and reject unsupported horizons/features.
- Load approved artifact once, with health check, timeout and cancellation. Never train on operational request thread.
- Use fallback baseline or needsReview if model unavailable; log correlation, duration and model version without raw sensitive finance records.
- Integration tests compare known inputs with offline outputs within tolerance. Document deployment, rollback and resource costs.

### Example request and expected result

**Input:** Call forecast endpoint with valid known fixture input and then stop model service.

**Expected:** First returns stored model result plus model/version evidence. Failure returns explicit fallback baseline or unavailable; ordinary inventory and accounting reports still work.

### Acceptance tests

| Scenario or input | Expected behavior |
| --- | --- |
| Unsupported model version | 409/controlled error |
| Missing feature | Validation error |
| Cold start | Measured latency |
| Unavailable service | Baseline/fail safely |
| Deploy new version | Can roll back to prior approved artifact |

**What to demonstrate:** Show endpoint, offline equivalence, timing and rollback. Explain why inference should be separate from accounting writes.

**Review question:** How can you version preprocessing and model together while preserving API compatibility?

**Surprise requirement:** Add batch forecast endpoint for 100 SKU rows and compare overhead against per-row calls.

---
