# Preflight — preserve existing learning work

[Roadmap](README.md) · [Accounting syllabus](../accounting-learning-path.md)

The original plan was deliberately accounting-first and micro-issue based. Continue it, then enter the 60-session roadmap. This is not a reset or a claim that the prior backlog is completed. At the inspected 2026-12-23 baseline, `main` was docs-only and all listed issues remained open. The concurrent frontend PRs #9 and #10 require normal code review, tests and integration against the API; do not merge them just to advance the plan.

## Readiness checklist

| Existing issue/PR | Learning slice | Mapped to |
| --- | --- | --- |
| [#1](https://github.com/durgarao3d6/Agentic_Inventory_Accounting_ERP/issues/1) | Accounting equation, manual exercise | Days 1, 4, 8 |
| [#2](https://github.com/durgarao3d6/Agentic_Inventory_Accounting_ERP/issues/2) | Minimal ASP.NET Core backend, health | Day 1 |
| [#3](https://github.com/durgarao3d6/Agentic_Inventory_Accounting_ERP/issues/3) | Read-only equation endpoint | Days 1, 8 |
| [#4](https://github.com/durgarao3d6/Agentic_Inventory_Accounting_ERP/issues/4) | React/Vite scaffold | Day 1 |
| [#5](https://github.com/durgarao3d6/Agentic_Inventory_Accounting_ERP/issues/5), [PR #9](https://github.com/durgarao3d6/Agentic_Inventory_Accounting_ERP/pull/9) | Accounting equation UI | Days 1, 8 |
| [#6](https://github.com/durgarao3d6/Agentic_Inventory_Accounting_ERP/issues/6) | Five account types, manual classification | Day 4 |
| [#7](https://github.com/durgarao3d6/Agentic_Inventory_Accounting_ERP/issues/7) | Account-type endpoint | Day 4 |
| [#8](https://github.com/durgarao3d6/Agentic_Inventory_Accounting_ERP/issues/8), [PR #10](https://github.com/durgarao3d6/Agentic_Inventory_Accounting_ERP/pull/10) | Account-type UI | Days 1, 4 |
| [#11](https://github.com/durgarao3d6/Agentic_Inventory_Accounting_ERP/issues/11) | Notebook sale, stock, profit and cash | Days 5–9 |
| [#12](https://github.com/durgarao3d6/Agentic_Inventory_Accounting_ERP/issues/12) | Relational ER diagram | Day 1 |
| [#13](https://github.com/durgarao3d6/Agentic_Inventory_Accounting_ERP/issues/13) | Company and item tables, constraints | Days 1–2 |
| [#14](https://github.com/durgarao3d6/Agentic_Inventory_Accounting_ERP/issues/14) | Signed stock movements | Day 2 |
| [#15](https://github.com/durgarao3d6/Agentic_Inventory_Accounting_ERP/issues/15) | Journal headers, debit/credit lines | Day 4 |
| [#16](https://github.com/durgarao3d6/Agentic_Inventory_Accounting_ERP/issues/16) | Stock-to-GL reconciliation | Days 5–8 |
| [#17](https://github.com/durgarao3d6/Agentic_Inventory_Accounting_ERP/issues/17) | Sale transaction and retry | Days 4–6 |
| [#18](https://github.com/durgarao3d6/Agentic_Inventory_Accounting_ERP/issues/18) | Running stock/as-of balances | Days 2, 8 |
| [#19](https://github.com/durgarao3d6/Agentic_Inventory_Accounting_ERP/issues/19) | PostgreSQL index and query plan | Days 2, 8 |
| [#20](https://github.com/durgarao3d6/Agentic_Inventory_Accounting_ERP/issues/20) (optional) | Sale succeeds but PDF fails | Days 6, 56, 59 |

Use a disposable PostgreSQL database for SQL exercises, keep exercise scripts separate from future EF migrations, and learn the expected journal entries before coding. The notebook exercise and the later R1 fixture are **distinct**; do not add notebook balances to R1.

## Entry gate for Day 1

- [ ] Explain accounting equation, debits/credits and account types without relying on model output.
- [ ] Work out the notebook purchase, credit sale and payment manually; reconcile stock cost, gross profit, receivables and cash.
- [ ] Reviewed .NET API and React/Vite scaffold runs locally; a health smoke test and mocked UI tests pass. Review open PRs before integrating; no duplicate scaffolds.
- [ ] Show a disposable PostgreSQL schema, tenant-scoped keys, journal/stock reconciliation, and atomic sale/retry practice (#12–#19).
- [ ] Record remaining questions and any intentionally deferred nonessential work; never mark an issue done without evidence.

Day 1 then introduces migrations, the company/warehouse/catalogue fixture and a repeatable seed. Day 4 posts opening balances once. The SQL teaching DDL is not automatically a production migration.
