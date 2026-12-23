# Inventory + Accounting ERP — hybrid AI engineering

Build a single working inventory and accounting application for **Sri Sai Office Supplies**, a fictional Indian trading business. Learn the business first, implement correct transactional workflows, then add the simplest intelligence that measurably improves the workflow. The repository name does not require every feature to be an agent.

Buy 10 notebooks at ₹40 each and deliver 3 on credit at ₹60 each. Stock is 7, valued at ₹280; receivables are ₹180 and gross profit is ₹60. A later payment changes Bank and Receivables, not stock or profit. This [notebook exercise](https://github.com/durgarao3d6/Agentic_Inventory_Accounting_ERP/issues/11) is a separate preflight fixture; the 60-session roadmap has a larger, reconciled synthetic dataset.

> **Current state (2026-12-23):** the reviewed `main` baseline contains documentation, not a merged runnable ERP. Existing learning issues and two open frontend PRs (#9, #10) remain in progress/awaiting review; no work is assumed complete. Everything in the new roadmap is planned. No real financial data or credentials belong in this public repository.

## Start here

1. [Preflight: existing accounting, API, React and SQL issues](docs/roadmap/preflight.md) — work through the outstanding prerequisites at your own pace.
2. [60-session implementation roadmap](docs/roadmap/README.md) — one cumulative system, 60 detailed assignments, sample inputs/outputs, acceptance tests, review questions and surprise changes.
3. [Shared synthetic fixtures](docs/roadmap/fixtures.md) — chart of accounts, opening balances, source transactions, financial check values, purchasing data, policy/role fixtures and model datasets.
4. [Architecture and boundaries](docs/architecture.md) — proposed module layout, transactional and security decisions.
5. [AI decision register](docs/ai-opportunities.md) — compare conventional rules, ML, DL, optimization, LLM/RAG and bounded agents.
6. [Daily evidence and capstone evaluation](docs/roadmap/evaluation.md) — test gates and measurable comparisons.

## Roadmap (learning sessions, not deadlines)

| Days | Stage | Main result |
| --- | --- | --- |
| [1–10](docs/roadmap/01-core-erp.md) | ERP foundations | Inventory ledger, orders, receipts, journals, payments, reports, bank reconciliation and stock alerts |
| [11–20](docs/roadmap/02-machine-learning.md) | Machine learning | Demand forecasting, late payments, supplier lead times, anomaly detection, bank text classification |
| [21–27](docs/roadmap/03-deep-learning.md) | Deep learning | Neural forecasts, image category suggestion, invoice OCR, duplicate detection, serving benchmarks |
| [28–35](docs/roadmap/04-optimization.md) | Optimization | Reorder quantities, supplier and warehouse allocation, constrained budgets, simulation |
| [36–43](docs/roadmap/05-genai-rag.md) | Generative AI / RAG | Provider client, structured extraction, typed tools, financial explanations and cited policy answers |
| [44–53](docs/roadmap/06-agentic-workflows.md) | Bounded agents | Profit, stock, payable/receivable, bank and procurement investigations; separate human approval |
| [54–60](docs/roadmap/07-production-ai.md) | Production engineering | Evals, security, resilience, cost, MLOps, tracing and end-to-end demo |

## Product boundaries

- Core ERP: catalogue, warehouses, purchases and sales, inventory costing, chart of accounts, double-entry journals, AR/AP, cash/bank, P&L, balance sheet, trial balance, cash flow, ageing and reconciliation.
- Financial amounts and permissions come from tested C#/SQL services, not model output. Model failure never disables ordinary ERP workflows.
- AI helps explain, extract, predict, recommend and investigate; a separate authenticated approval action is required before a transactional command. No model-controlled payments, posting or supplier mail. The capstone approves only an internal sandbox Unsent purchase order.
- No tax, GST/TDS, FX, statutory reporting, payroll, manufacturing, real payment integration or production deployment in this practice scope. These require separate product requirements and qualified accounting/security review.

## Implementation stack (proposed)

ASP.NET Core Web API / C#, React + TypeScript + Vite, PostgreSQL + EF Core migrations, xUnit, Vitest/React Testing Library. Start as a modular monolith. Use Python or ML.NET for ML and optional PyTorch/TensorFlow for DL; initially integrate model inference through typed .NET contracts. Use OR-Tools for constrained optimization, provider-neutral LLM client, scoped retrieval and bounded tools only when justified.

## Working agreement

Learn the business concept, manually predict results, research actual workflows, implement a small vertical slice, test, reflect, and merge after review. Use the existing issues rather than duplicating them. Create new small issues just in time after the preceding gate. A day may span multiple PRs; use stable branch names such as `practice/day-01-company-seed`. Never mark completed without merged implementation/evidence.

- [Accounting learning syllabus](docs/accounting-learning-path.md)
- [Domain glossary](docs/domain-glossary.md)
- [Sale and invoice retry exercise](docs/sale-and-invoice-retries.md)
- [Contribution and review protocol](docs/contributing-learning.md)
- [Product vision](docs/product-vision.md)
- [Market and technical references](docs/roadmap/references.md)

Track actual progress in [Issues](https://github.com/durgarao3d6/Agentic_Inventory_Accounting_ERP/issues) and [Pull requests](https://github.com/durgarao3d6/Agentic_Inventory_Accounting_ERP/pulls). Research products such as TallyPrime, ERPNext, Zoho Inventory and Zoho Books for workflows and capabilities, not proprietary source code or exact interfaces. This is an educational project, not certified accounting software.
