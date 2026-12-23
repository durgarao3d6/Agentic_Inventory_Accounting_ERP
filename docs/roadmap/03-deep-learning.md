# Days 21–27: Deep learning

[Roadmap](README.md) · [Shared fixtures](fixtures.md) · [Architecture](../architecture.md) · [Evaluation gates](evaluation.md)

**Phase exit:** Demonstrate measured comparisons with ML or parsers. Keep neural models only if benefit justifies cost and complexity; not beating a baseline is a valid outcome.

## Day 21 Compare a small neural network with tabular ML

**Approach:** Deep learning • MLP • Controlled comparison

### Business scenario

Deep learning may learn complex feature interactions but can cost more and overfit limited ERP data. Train a small neural network for invoice delay prediction and test whether it beats the simpler logistic or tree model from Day 16.

### Starting data and scope

Use the same Day 16 synthetic dataset and chronological partitions, same available features, labels and threshold-selection rules. Scale numerical features using training fit only, encode categories, use a small MLP with sigmoid output. PyTorch or TensorFlow optional.

### Functional requirements

- Fix seeds, training epochs, early stopping on validation and record parameter count. Do not tune after seeing final test scores.
- Evaluate PR-AUC, calibrated probabilities, recall/precision at chosen threshold, inference latency and model size against both simpler models.
- Separate predicted risk from real payment events. No invoice changes, decisions or messages directly from neural output.
- Select champion by validation/test evidence and cost. If MLP loses, clearly retain simpler solution.

### Example request and expected result

**Input:** Score the identical held-out invoices with MLP and logistic model; one fixture output risk0.82.

**Expected:** Same label definitions and metrics; score is model estimate. Outcome is a comparison report, not a required win for the neural network.

### Acceptance tests

| Scenario or input | Expected behavior |
| --- | --- |
| Training loss falls but validation worsens | Early stop/overfit recorded |
| Scaling includes test | Leakage fail |
| Class imbalance | PR metrics included |
| New category | Unknown encoding |
| No measurable benefit | Reject added complexity |

**What to demonstrate:** Show architecture, training curve, model comparison and reproducible run commands. Explain data size constraints.

**Review question:** What evidence would justify deploying an MLP over logistic regression?

**Surprise requirement:** Run three seeds and report score variation rather than selecting the luckiest run.

---

## Day 22 Build a sequence model for demand forecasting

**Approach:** Deep learning • LSTM or GRU • Rolling backtests

### Business scenario

Historical sales have temporal patterns. Test whether a recurrent neural network learns these better than a simple baseline and LightGBM under the same forecast horizon. The practice dataset is intentionally small, so poor results are acceptable evidence.

### Starting data and scope

Use Day 11 demand data. Construct 14-day lookback windows with prior sales, stockout flags and known calendar features. Predict next day recursively or direct multi-step consistently with baseline; choose one method and document it. Train an LSTM/GRU small network.

### Functional requirements

- Build windows by SKU chronological order; avoid target in features and any validation/test period targets in training. Fit scalers on train only.
- Use early stopping, fixed seeds, validation selection and untouched test. Record train time, parameter count and inference time.
- Report MAE, WAPE, bias, per-SKU errors, stockout limitations and compare with Day 12/13 same evaluation origins.
- Publish model only if benefit justifies cost; keep baseline fallback. Do not use LLM forecasts as numerical labels.

### Example request and expected result

**Input:** Predict days151–180 on the same SKU test cohort as previous models.

**Expected:** Forecast predictions, plot and comparable metric table. No target accuracy asserted; select simpler method if it wins.

### Acceptance tests

| Scenario or input | Expected behavior |
| --- | --- |
| Window includes future demand | Leakage fail |
| Less than14 days history | Fallback |
| Negative output | Nonnegative policy |
| Missing input day | Explicit mask/handling |
| Model exceeds latency budget | Baseline chosen or optimized |

**What to demonstrate:** Show sequence shape, train curve and holdout performance. Explain teacher forcing versus real multi-step inference if applicable.

**Review question:** How could a sequence model accidentally use future target data when generating its windows?

**Surprise requirement:** Compare recursive prediction with direct seven-day output on matched forecast origins.

---

## Day 23 Evaluate advanced time-series deep learning

**Approach:** Deep learning • Temporal convolution or transformer • Baseline-first

### Business scenario

The ERP may eventually have years of data across thousands of product/location pairs. Learn when a higher-capacity temporal architecture is appropriate, rather than deploying a transformer simply because it is newer.

### Starting data and scope

Extend Day 11 generator to at least 1,000 days × 30 synthetic SKU series (same seeded rules with varying base, season, promotions). Use chronological 70/15/15 split. Compare seasonal naive, LightGBM and one TCN or small transformer-like forecasting model on identical horizons. Avoid paid training infrastructure unless needed.

### Functional requirements

- Choose architecture and feature set in a short design note. Fit scaling and model on train only; tune using validation.
- Backtest by origin and SKU, report MAE/WAPE, bias, P95 batch inference latency, model artifact size and training time.
- Test sparse new SKU separately and explain distribution shift. Do not claim synthetic results generalize to production.
- Record learning decision: retain advanced model only if predefined accuracy/cost tradeoff beats baseline (e.g., materially lower WAPE without violating serving budget).

### Example request and expected result

**Input:** Evaluate all three on the last 15% of dates for the same products.

**Expected:** Reproducible comparison including cost, accuracy and limitations; no predetermined winner. A simpler model is valid.

### Acceptance tests

| Scenario or input | Expected behavior |
| --- | --- |
| Unequal forecast horizons | Invalid comparison |
| Train on full data | Leakage test fails |
| New SKU unknown | Separate evaluation |
| OOM/cost limit | Reduce model or skip with evidence |
| Marginal gain at 10× latency | Document tradeoff |

**What to demonstrate:** Show architecture diagram, benchmark and conclusion. Explain when more training data might justify deep learning.

**Review question:** When might a transformer outperform a tree model, and what extra cost would need justification?

**Surprise requirement:** Try a pretrained forecasting model only if its license, data requirements and inference cost are acceptable; compare on same holdout.

---

## Day 24 Recognize product categories from images

**Approach:** Computer vision • Transfer learning • Image quality

### Business scenario

A warehouse employee receives products whose descriptions are incomplete. Test whether an image classifier can suggest a product category to reduce manual search, without claiming exact SKU or price based only on appearance.

### Starting data and scope

Create or collect at least 30 licensed or personally created photos for each of Keyboard, Mouse, Cable (more if practical); avoid copying private customer content. Use device identity/group splits so near-duplicate photos of the same item don't leak across splits. Compare filename-free baseline to pretrained image encoder/classifier.

### Functional requirements

- Normalize/rescale image, train a small classifier or freeze pretrained embeddings; fit using training data and choose confidence threshold from validation.
- Evaluate accuracy, macro-F1 and per-class errors on held-out physical items, plus blurred/unknown image set; low-confidence input returns Unknown.
- Return suggested category and reviewRequired, never inventory quantity, model, SKU or price as fact. Restrict uploaded file types and size.
- Show image upload preview and manual correction. Keep product creation separate and use synthetic/test content only.

### Example request and expected result

**Input:** Upload recognizable keyboard image and then blurred unknown item.

**Expected:** Keyboard category suggestion when confident; blurry input marked Unknown or review. No catalogue write.

### Acceptance tests

| Scenario or input | Expected behavior |
| --- | --- |
| Unsupported image format | Rejected |
| Duplicate photo across split | Leakage check fails |
| Large file | Rejected |
| Out-of-category image | Review case |
| Prediction wrong | Recorded; user may correct |

**What to demonstrate:** Show confusion matrix, example errors, inference latency and photo provenance. Compare against simpler barcode/metadata lookup.

**Review question:** Why shouldn't visually similar products be assigned an exact SKU solely from a classifier?

**Surprise requirement:** Add barcode scan fallback and compare exact identifier lookup versus image model categories.

---

## Day 25 Extract invoice fields using OCR and document models

**Approach:** Document AI • Deep learning application • Field accuracy

### Business scenario

Supplier bills arrive as PDFs and scanned photos. Accountants need the values copied accurately but cannot trust extracted totals before checking the original. Compare a text-based parser and OCR/document model for dirty scans.

### Starting data and scope

Create 10 synthetic invoices with templates and known labels: PO ref, supplier, currency, line SKU, quantity, unit price, total, due date. Include a clean PDF, tilted/blurred scan and missing value. Use text extraction for digital PDFs and local OCR or approved document model for scans.

### Functional requirements

- Extract fields into typed DTO with source page or text span. Preserve null for missing fields; do not invent invoice details.
- Compute field exact-match accuracy, numeric tolerance only when explicitly allowed (currency exact cents), and review rate on held-out templates. Compare simple regex/parser vs OCR/model.
- Validate document size/type, amount consistency and currency; human reviews original before saving extracted data. No supplier bill or financial posting.
- Keep extraction outputs and ground truth separate, with model/parser version and latency.

### Example request and expected result

**Input:** Synthetic bill PO-1, KBD qty20 × ₹650, INR total₹13,000.

**Expected:** Extracted fields match source; total validation agrees 13,000. A missing date stays null with reviewRequired.

### Acceptance tests

| Scenario or input | Expected behavior |
| --- | --- |
| Blurred quantity | Review, not guess |
| Wrong total ₹12,000 | Mismatch |
| Duplicate document hash | Flag for review |
| Unknown currency | Validation error |
| Unreadable PDF | Controlled failure |

**What to demonstrate:** Show five extracted examples, field accuracy and cost/latency. Explain why OCR and LLM extraction are different tools.

**Review question:** Why are extracted totals not authoritative until checked against document line items?

**Surprise requirement:** Compare a multimodal document model with OCR+parser on the same ten files.

---

## Day 26 Find potential duplicate invoices with embeddings

**Approach:** ML and deep learning representations • Similarity • Review

### Business scenario

Suppliers sometimes resend an invoice with slight wording or filename changes. Exact duplicate checks may miss near-duplicates, but similar amounts alone cannot prove two bills are the same. Build a candidate retrieval tool for manual review.

### Starting data and scope

Create 40 synthetic invoices with labeled pairs: exact duplicate, changed whitespace, similar supplier/amount but different invoice, credit note with same reference, different currency. Compare normalized IDs/hash, TF-IDF similarity and optional pretrained text embeddings/vector retrieval.

### Functional requirements

- First enforce exact unique company+supplier+invoice reference where applicable; use similarity to find candidates, not to override identity or accounting constraints.
- Use held-out templates, evaluate precision@K and recall of known duplicate pairs, latency and false positives. Choose threshold on validation.
- Return top candidates with source IDs, matched fields and similarity. Never delete, merge or reject financial documents solely by similarity score.
- Add human review and logging of final decision; do not index unnecessary bank or personal data.

### Example request and expected result

**Input:** Two records share S1 invoice number INV-77, currency INR, amount13,000, differing whitespace.

**Expected:** Exact normalized identity flags duplicate candidate or blocks duplicate posting under invariant. Similarity can support review, not authorize merge.

### Acceptance tests

| Scenario or input | Expected behavior |
| --- | --- |
| Same amount different invoice number | Possible similarity only |
| Different company | Never compared |
| Same reference credit note | Different type; review |
| Missing ID | Review rather than fabricate |
| Embedding provider fails | Exact rules still run |

**What to demonstrate:** Show candidate retrieval results and threshold tradeoffs. Compare whether embeddings improve enough over rules.

**Review question:** Why can cosine similarity support duplicate review but not authorize merging financial documents?

**Surprise requirement:** Measure precision when top-K changes from 3 to 10; avoid sending full documents to remote model unnecessarily.

---

## Day 27 Benchmark ML and DL inference cost

**Approach:** Model serving • Quantization optional • Champion selection

### Business scenario

The owner wants predictions quickly and cheaply. Model quality alone is insufficient if a deep network is slow or costly to serve. Benchmark models under identical conditions and choose a production-like candidate.

### Starting data and scope

Use Day 13/22/23 forecasting artifacts, Day 16/21 payment classifiers, and Day 24 image classifier if available. Run fixed 100 input cases single-thread plus a batch test; separate warmup and timed results. Optional ONNX or quantization test with compatible runtimes.

### Functional requirements

- Measure accuracy metrics on same holdout, model size, CPU memory if available, P50/P95 latency and throughput. Report hardware and runtime; no invented price estimates.
- Measure quantized/exported model output deviation and re-run accuracy before selection. If unsupported, report not run.
- Define selection rule with measurable thresholds (e.g., latency P95≤200ms for local numeric forecast, no material WAPE deterioration); choose baseline if needed.
- Record champion/challenger, rollback and known limitations. Do not introduce an LLM or GPU solely for branding.

### Example request and expected result

**Input:** Run 100 identical held-out forecast requests through each candidate.

**Expected:** Comparable metrics and cost/latency table; choose evidence-based champion. If hardware not comparable, explicitly label measurements.

### Acceptance tests

| Scenario or input | Expected behavior |
| --- | --- |
| Warmup included | Separate from measured latency |
| Quantized accuracy drops | Reject or document justified tradeoff |
| Timeout | Count failure, not ignore |
| Batch size change | Compare equivalent load |
| Unavailable runtime | Not run, never fabricated |

**What to demonstrate:** Show benchmark script, raw results and model decision. Explain how scaling to 10,000 SKUs changes architecture.

**Review question:** What deployment tradeoff do you make if accuracy improves slightly but latency triples?

**Surprise requirement:** Test CPU vs optional accelerator; include actual infrastructure cost assumptions and utilization.

---
