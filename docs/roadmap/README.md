# 60-session hybrid AI engineering roadmap

**Status: planned, not implemented.** This is the canonical cumulative plan for this repository (updated 2026-12-23). The original accounting and SQL micro-issues are a preflight, not discarded or assumed complete. Sessions are checkpoints, not fixed deadlines; some warrant several smaller PRs. Work from the last passing commit.

Start with [preflight and existing issues](preflight.md), [architecture](../architecture.md), [technology decisions](../ai-opportunities.md) and [shared synthetic fixtures](fixtures.md). The roadmap is a repository-adapted version of the 60-day practice workbook, not a source-code solution.

## Phases and exit criteria

| Days | Phase | Deliverable | Exit gate |
| --- | --- | --- | --- |
| 1–10 | [Core ERP and accounting](01-core-erp.md) | Manual transactions, exact accounting and integrated stock workflows | Complete prerequisite learning exercises; reconcile shared fixture, preserve manual screens, demonstrate company isolation and atomic/idempotent posting. |
| 11–20 | [Machine learning](02-machine-learning.md) | Data engineering, model baselines and serving | Freeze data splits; measure baseline versus trained models on identical holdouts, document leakage checks and model version; ordinary ERP remains operational if model fails. |
| 21–27 | [Deep learning](03-deep-learning.md) | Neural models, OCR, representations and cost | Demonstrate measured comparisons with ML or parsers. Keep neural models only if benefit justifies cost and complexity; not beating a baseline is a valid outcome. |
| 28–35 | [Operations research and optimization](04-optimization.md) | Replenishment, supplier constraints, transfers and simulation | Validate constraints independently, show feasibility/status and objective, compare simple heuristics; recommendations never mutate stock or books. |
| 36–43 | [Generative AI and RAG](05-genai-rag.md) | Structured extraction, typed tools, report explanations and retrieval | Verify exact facts and sources, access-filter retrieval, defend against instructions in documents; provide abstention/fallback and no model-authorized writes. |
| 44–53 | [Bounded agents and workflows](06-agentic-workflows.md) | Cross-module investigation and reviewed actions | Compare dynamic tool selection with fixed workflows; show bounded traces and separate authenticated approval for one sandbox Unsent PO. No bank payments or communications. |
| 54–60 | [Production AI engineering](07-production-ai.md) | Evaluation, security, resilience, model monitoring and capstone | Pass all deterministic business and five security cases, zero unauthorized state changes/disclosures and at least 36/40 total evaluation cases; record actual metrics and limitations. |

## Detailed assignment index

### Days 01–10: Core ERP and accounting

- [ ] [Day 01 — Create the ERP foundation and seed company](01-core-erp.md#day-01-create-the-erp-foundation-and-seed-company)
- [ ] [Day 02 — Build stock movements and reservation rules](01-core-erp.md#day-02-build-stock-movements-and-reservation-rules)
- [ ] [Day 03 — Create sales and purchase document workflows](01-core-erp.md#day-03-create-sales-and-purchase-document-workflows)
- [ ] [Day 04 — Implement the double entry journal engine](01-core-erp.md#day-04-implement-the-double-entry-journal-engine)
- [ ] [Day 05 — Post goods receipts and supplier bills](01-core-erp.md#day-05-post-goods-receipts-and-supplier-bills)
- [ ] [Day 06 — Post customer sale and cost of goods sold](01-core-erp.md#day-06-post-customer-sale-and-cost-of-goods-sold)
- [ ] [Day 07 — Record payments expenses and sales returns](01-core-erp.md#day-07-record-payments-expenses-and-sales-returns)
- [ ] [Day 08 — Build trial balance profit and loss and balance sheet](01-core-erp.md#day-08-build-trial-balance-profit-and-loss-and-balance-sheet)
- [ ] [Day 09 — Create ageing cash flow and bank matching](01-core-erp.md#day-09-create-ageing-cash-flow-and-bank-matching)
- [ ] [Day 10 — Build inventory coverage and replenishment dashboard](01-core-erp.md#day-10-build-inventory-coverage-and-replenishment-dashboard)

### Days 11–20: Machine learning

- [ ] [Day 11 — Create reproducible model training datasets](02-machine-learning.md#day-11-create-reproducible-model-training-datasets)
- [ ] [Day 12 — Compare simple sales forecasting baselines](02-machine-learning.md#day-12-compare-simple-sales-forecasting-baselines)
- [ ] [Day 13 — Train a gradient boosted demand forecast](02-machine-learning.md#day-13-train-a-gradient-boosted-demand-forecast)
- [ ] [Day 14 — Forecast uncertain demand and service levels](02-machine-learning.md#day-14-forecast-uncertain-demand-and-service-levels)
- [ ] [Day 15 — Handle intermittent demand and dormant products](02-machine-learning.md#day-15-handle-intermittent-demand-and-dormant-products)
- [ ] [Day 16 — Predict late customer payments](02-machine-learning.md#day-16-predict-late-customer-payments)
- [ ] [Day 17 — Predict supplier delivery lead times](02-machine-learning.md#day-17-predict-supplier-delivery-lead-times)
- [ ] [Day 18 — Detect unusual stock movements and expenses](02-machine-learning.md#day-18-detect-unusual-stock-movements-and-expenses)
- [ ] [Day 19 — Categorize bank statement entries](02-machine-learning.md#day-19-categorize-bank-statement-entries)
- [ ] [Day 20 — Deploy a model inference service to the ERP](02-machine-learning.md#day-20-deploy-a-model-inference-service-to-the-erp)

### Days 21–27: Deep learning

- [ ] [Day 21 — Compare a small neural network with tabular ML](03-deep-learning.md#day-21-compare-a-small-neural-network-with-tabular-ml)
- [ ] [Day 22 — Build a sequence model for demand forecasting](03-deep-learning.md#day-22-build-a-sequence-model-for-demand-forecasting)
- [ ] [Day 23 — Evaluate advanced time-series deep learning](03-deep-learning.md#day-23-evaluate-advanced-time-series-deep-learning)
- [ ] [Day 24 — Recognize product categories from images](03-deep-learning.md#day-24-recognize-product-categories-from-images)
- [ ] [Day 25 — Extract invoice fields using OCR and document models](03-deep-learning.md#day-25-extract-invoice-fields-using-ocr-and-document-models)
- [ ] [Day 26 — Find potential duplicate invoices with embeddings](03-deep-learning.md#day-26-find-potential-duplicate-invoices-with-embeddings)
- [ ] [Day 27 — Benchmark ML and DL inference cost](03-deep-learning.md#day-27-benchmark-ml-and-dl-inference-cost)

### Days 28–35: Operations research and optimization

- [ ] [Day 28 — Calculate an economical purchase quantity](04-optimization.md#day-28-calculate-an-economical-purchase-quantity)
- [ ] [Day 29 — Calculate reorder point and service safety stock](04-optimization.md#day-29-calculate-reorder-point-and-service-safety-stock)
- [ ] [Day 30 — Optimize sourcing across approved suppliers](04-optimization.md#day-30-optimize-sourcing-across-approved-suppliers)
- [ ] [Day 31 — Optimize transfers between warehouses](04-optimization.md#day-31-optimize-transfers-between-warehouses)
- [ ] [Day 32 — Optimize purchases within a cash budget](04-optimization.md#day-32-optimize-purchases-within-a-cash-budget)
- [ ] [Day 33 — Optimize shelf allocation under product constraints](04-optimization.md#day-33-optimize-shelf-allocation-under-product-constraints)
- [ ] [Day 34 — Allocate scarce stock across competing orders](04-optimization.md#day-34-allocate-scarce-stock-across-competing-orders)
- [ ] [Day 35 — Simulate inventory policies and measure business value](04-optimization.md#day-35-simulate-inventory-policies-and-measure-business-value)

### Days 36–43: Generative AI and RAG

- [ ] [Day 36 — Connect a provider neutral generative AI client](05-genai-rag.md#day-36-connect-a-provider-neutral-generative-ai-client)
- [ ] [Day 37 — Extract structured product catalogue suggestions](05-genai-rag.md#day-37-extract-structured-product-catalogue-suggestions)
- [ ] [Day 38 — Build read only accounting and inventory tools](05-genai-rag.md#day-38-build-read-only-accounting-and-inventory-tools)
- [ ] [Day 39 — Explain financial reports without an agent loop](05-genai-rag.md#day-39-explain-financial-reports-without-an-agent-loop)
- [ ] [Day 40 — Ingest policy and accounting procedure documents](05-genai-rag.md#day-40-ingest-policy-and-accounting-procedure-documents)
- [ ] [Day 41 — Answer policy questions with verifiable sources](05-genai-rag.md#day-41-answer-policy-questions-with-verifiable-sources)
- [ ] [Day 42 — Extract supplier invoice fields with an LLM](05-genai-rag.md#day-42-extract-supplier-invoice-fields-with-an-llm)
- [ ] [Day 43 — Interpret supplier emails as untrusted data](05-genai-rag.md#day-43-interpret-supplier-emails-as-untrusted-data)

### Days 44–53: Bounded agents and workflows

- [ ] [Day 44 — Build a financial variance investigation agent](06-agentic-workflows.md#day-44-build-a-financial-variance-investigation-agent)
- [ ] [Day 45 — Investigate inventory stockout exceptions](06-agentic-workflows.md#day-45-investigate-inventory-stockout-exceptions)
- [ ] [Day 46 — Investigate accounts payable mismatches](06-agentic-workflows.md#day-46-investigate-accounts-payable-mismatches)
- [ ] [Day 47 — Prioritize receivable follow ups with an agent](06-agentic-workflows.md#day-47-prioritize-receivable-follow-ups-with-an-agent)
- [ ] [Day 48 — Investigate ambiguous bank reconciliation](06-agentic-workflows.md#day-48-investigate-ambiguous-bank-reconciliation)
- [ ] [Day 49 — Explore cash flow planning scenarios](06-agentic-workflows.md#day-49-explore-cash-flow-planning-scenarios)
- [ ] [Day 50 — Prepare a procurement recommendation and draft](06-agentic-workflows.md#day-50-prepare-a-procurement-recommendation-and-draft)
- [ ] [Day 51 — Build a financial close investigation assistant](06-agentic-workflows.md#day-51-build-a-financial-close-investigation-assistant)
- [ ] [Day 52 — Approve and commit only explicit human reviewed actions](06-agentic-workflows.md#day-52-approve-and-commit-only-explicit-human-reviewed-actions)
- [ ] [Day 53 — Integrate a role based business assistant and MCP](06-agentic-workflows.md#day-53-integrate-a-role-based-business-assistant-and-mcp)

### Days 54–60: Production AI engineering

- [ ] [Day 54 — Build a business centric AI evaluation harness](07-production-ai.md#day-54-build-a-business-centric-ai-evaluation-harness)
- [ ] [Day 55 — Threat model and secure financial AI tools](07-production-ai.md#day-55-threat-model-and-secure-financial-ai-tools)
- [ ] [Day 56 — Make model workflows resilient](07-production-ai.md#day-56-make-model-workflows-resilient)
- [ ] [Day 57 — Measure AI cost and compare simpler workflows](07-production-ai.md#day-57-measure-ai-cost-and-compare-simpler-workflows)
- [ ] [Day 58 — Monitor predictive models and data drift](07-production-ai.md#day-58-monitor-predictive-models-and-data-drift)
- [ ] [Day 59 — Operationalize tracing CI and auditability](07-production-ai.md#day-59-operationalize-tracing-ci-and-auditability)
- [ ] [Day 60 — Deliver the intelligent ERP capstone](07-production-ai.md#day-60-deliver-the-intelligent-erp-capstone)

## Execution and release

- Each session starts with a manual example or a non-AI baseline. Turn the assignment into small GitHub issues only when the prior gate is met; do not flood the queue.
- Use a branch such as `practice/day-01-company-seed` or `practice/day-44-variance-investigation`, split if needed. Link the existing issue if applicable. Keep earlier working features and regression tests.
- Update checkboxes only with merged implementation and test evidence. No session is marked complete merely because the plan exists.
- See [daily evidence and capstone checklist](evaluation.md) and [market/technical reading](references.md).
