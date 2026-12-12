# AI opportunity register — deferred

**Status: research only.** Accounting correctness and complete manual workflows take precedence over AI implementation.

| Business friction | Baseline, no AI | Possible AI option | Risks / controls |
| --- | --- | --- | --- |
| Manually keying invoices | Manual form, CSV templates | OCR / multimodal extraction | Wrong amounts/GST; human review |
| Bank transaction matching | Reference/amount/date rule matcher | Probabilistic suggestions | False matches; review and traceability |
| Searching policies | Curated help / indexed docs | RAG with cited current sources | Outdated law and fabricated answers |
| Describing financial results | Reliable reports | Language-based report explanation | Inaccurate claims; cite audited figures |
| Detecting unusual postings | Deterministic exception rules | Anomaly detection | Bias, false positives and explainability |
| Closing checklists | Explicit workflow engine | Agent to suggest next action | Permission limits, approval gates |

## Decision gate for any AI issue
1. Does the baseline work correctly without AI?
2. Is there measured user friction and a representative evaluation dataset?
3. Would simple deterministic logic solve this more safely?
4. Can the assistant abstain, show evidence and support a human approval?
5. Are permissions, privacy, logs, costs and failure paths documented?

No AI issue should precede a dependable version of the underlying accounting module.
