# Product vision and boundaries

Build one inventory and accounting application for a fictional Indian trading business, Sri Sai Office Supplies. The learning product combines the business capabilities of inventory management and bookkeeping: warehouse employees and sales staff manage stock and documents, buyers manage purchasing, accountants handle receivables/payables and financial reports, owners investigate business exceptions.

## Priorities

1. Learn accounting deeply: terminology, business events, journal effects, controls, reconciliation; preserve the existing micro-issues.
2. Deliver one functional application using .NET API, React UI and PostgreSQL. Each feature must work without AI.
3. Add predictive ML, deep learning and mathematical optimization when the problem and evaluation support them.
4. Integrate LLM/RAG for language-heavy work. Use bounded agents only for variable multi-step investigations where a fixed workflow is insufficient.
5. Evaluate correctness, cost, security and maintainability before retaining additional complexity.

## In-scope cumulative product

| User | Workflow | Source of truth |
| --- | --- | --- |
| Salesperson | View stock, prepare/confirm order, fulfill and invoice | Order state, inventory ledger, invoice |
| Buyer | Review coverage, purchase recommendations, PO and receipts | Approved supplier terms, confirmed POs, stock movements |
| Accountant | Match bills, receive/pay, credit notes, journals, trial balance, P&L, balance sheet, ageing, bank matching | Posted journal and allocated source documents |
| Manager | Compare financial results, exceptions and planning scenarios; approve sandbox PO | Deterministic reports, verified recommendation, approval audit |

The learning target is a reproducible end-to-end trading workflow, not Zoho/Tally feature parity or a production implementation. Company IDs and role boundaries are integral from the first persisted feature. All dates, parties, amounts and documents are synthetic; no customer records in Git.

## Out of scope during the 60 sessions

GST/TDS/TCS and statutory returns, tax/legal decisions, multi-currency, manufacturing, payroll, fixed-asset/depreciation schedules, POS integration, real payments or automatic supplier communication. These remain possible later expansion projects only after qualified accounting/security review and validation with real users.

## Research and evaluation method

Theory → independent manual example → observe established software → define requirement → simplest baseline → implement/measure → keep added intelligence only when justified. Study behaviour and workflows, not proprietary code, exact UI designs or paid course materials. Vendor claims are not guaranteed product results. See [market references](roadmap/references.md).

[60-session plan](roadmap/README.md) · [AI decision register](ai-opportunities.md) · [Architecture](architecture.md)
