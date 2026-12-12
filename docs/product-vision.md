# Product vision and boundaries

## User and priorities
1. **Learn accounting deeply**: terminology, business events, journal effects, controls, reconciliation.
2. **Build software**: demonstrate those concepts with ASP.NET Core APIs and a React UI, incrementally.
3. **Consider AI only when appropriate**: document opportunities; do not build it just because the repository is named Agentic.

## Initial persona
An Indian trading business accountant managing sales, purchases, bank, stock and books; developer is an accounting learner. Fictional company: Sri Sai Office Supplies.

## Problem statement
Understand the end-to-end flow from business document -> accounting impact -> ledger -> reports. Build traceable and testable workflows rather than a collection of disconnected UI screens.

## North-star constraints
- Works accurately without AI; no hardcoded tax advice.
- Correct debit/credit and GL posting are more important than UI polish.
- Human-readable examples, test data, expected results and accessible UI.
- Single-company training first, multi-company boundaries designed carefully later.
- Treat production tax filings, security and compliance as later validated requirements.

## Scope decisions
**Initially in:** accounting equation, account types, company, chart of accounts, journal, ledger and trial balance.
**Later:** AP/AR, purchases/sales, inventory, bank reconciliation, GST/TDS, reporting, controls.
**Not now:** AI agents/RAG, microservices, production government integrations, full manufacturing/payroll.

## Research method
For each module: theory -> spreadsheet example -> TallyPrime/ERPNext/Zoho Books observation -> BRD -> happy/unhappy path -> backend/API/UI -> independent tests. Record observations and citations/links, not proprietary source copies.

## Definition of a useful product requirement
Actor, goal, accounting rule, minimal scope, sample transaction, API and UI behaviour, acceptance tests and explicit out-of-scope notes. Maintain decisions in docs/architecture.md.
