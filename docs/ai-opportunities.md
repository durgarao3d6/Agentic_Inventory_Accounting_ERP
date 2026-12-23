# AI and automation opportunity register

**Status:** planned capabilities and experiments, not deployed product features. Keep the underlying workflow operational without AI. Choose based on business value, accuracy, costs, maintenance and consequences of error.

| Business problem | Preferred initial solution | Escalate when | Evaluation |
| --- | --- | --- | --- |
| Stock balance, taxes (future), ledger, financial reports | C#/SQL rules | Do not replace authoritative accounting math with model generation | Exact reconciled values, invariants, repeatability |
| Low stock, known bank references, duplicate transaction IDs | Rules / matching | ML may help ambiguity only | Precision, review capacity, no duplicate writes |
| Demand forecasting | Naive/seasonal baseline then ML | DL on richer time series only if it wins | MAE/WAPE, leakage-free temporal test, cost |
| Late payments, predicted lead times | Logistic/tree or simple statistical models | More complex model only with improvement | Precision/recall/calibration or lead-time MAE |
| Anomalous stock or expenses | Threshold + isolation forest experiment | Labeled data or better recall supports change | Review precision, false positives, no fraud verdict |
| Scan vendor invoices, categorize product photos | Parser / OCR, optional DL | Multimodal extraction if field-level gain | Exact fields and review rate, cost/document |
| Duplicate invoice candidates | Unique key, normalized hash, similarity model | Embeddings only if beneficial | Candidate recall/precision, no automatic merge |
| Reorder/allocate purchases and transfers | Formula, heuristic, integer optimization | Add model predictions as inputs, not LLM arithmetic | Objective, independent constraints, feasibility |
| Explain P&L | Template then one LLM call | Agent only if investigation requires new evidence | Exact numeric agreement and grounded citations |
| Answer company policy | Keyword retrieval then RAG | Iterative investigation if necessary | Retrieval/source recall, abstention, access controls |
| Investigate declining profit, stockouts, AP discrepancies | Fixed drill-down/workflow baseline | Bounded agent when next evidence/tool varies per case | Exact fact trace, alternative explanations, success/cost |
| Collections, ambiguous bank allocation | Rules and reviewed drafts | Bounded investigation for case-specific evidence | False match rate, reduced review effort, no contact/posting |
| Procurement/cash planning exceptions | Deterministic solver and simulation | Agent selects tools, proposes next step for review | Feasible proposal, stale-data check, no auto PO/payment |
| Financial close | Deterministic checklist | Agent investigates open exceptions, not close/lock | Checklist coverage, evidence, authorization |

## Selection checklist

1. Define the business decision and a manual ground truth, including consequences of a wrong answer.
2. Build the simplest adequate solution. For fixed steps, use code/workflow; for a prediction, use statistical baselines; for a defined objective and constraints, use a solver.
3. Test on representative, versioned scenarios with leakage-free evaluation and comparable latency/cost. ML and DL are optional experiments, not mandatory winners.
4. Only use LLM/RAG for language, or a bounded agent where dynamic multi-step investigation adds value. Show sources, abstain when evidence is missing and preserve deterministic business operations.
5. Require scoped authorization, no raw SQL, no model-controlled write tools, separate human approval, traceability, timeout/fallback and regression tests.
6. Remove complexity if it does not outperform the simpler baseline. Record evidence rather than claiming market ROI from synthetic data.

See the [60-session roadmap](roadmap/README.md), [evaluation gates](roadmap/evaluation.md) and [market/technical references](roadmap/references.md).
