# Accounting learning syllabus — prerequisites and Days 1–10

Learn, explain without notes, manually journal an example, then implement. Never race through stages. Use [preflight](roadmap/preflight.md) to preserve the existing learning/SQL issues, and the [60-session roadmap](roadmap/README.md) for cumulative implementation. The early notebook example and the R1 accounting fixture are separate.

| Sequence | Concept | Manual exercise | App connection |
| --- | --- | --- | --- |
| 1 | Accounting equation (Assets = Liabilities + Equity) | Classify 10 sample events | Static dashboard |
| 2 | Assets, liabilities, equity, income, expenses | Categorise Cash, Bank, Capital, Rent, Sales | Account types |
| 3 | Debit and credit (normal balances) | Explain both sides of five transactions | Journal line DTO |
| 4 | Accounting concepts and source documents | Explain why invoices/receipts exist | Voucher metadata |
| 5 | Chart of accounts | Draw 5-class account hierarchy | Account API |
| 6 | Journal entries | Record capital and rent | Voucher API |
| 7 | Ledger and trial balance | Post and tally manually | Ledger / TB |
| 8 | Cash book and bank book | Payments/receipts and contra | Cash/bank module |
| 9 | Credit transactions | Customer/vendor outstanding | AR/AP |
| 10 | Purchase and sale lifecycle | Trace one document chain | Orders/invoices |
| 11 | Inventory | Track quantity, COGS, valuation | Stock ledger |
| 12 | Bank reconciliation | Compare books vs statement | Reconciliation |
| Later (outside 60 sessions) | GST/TDS | Study official guidance with qualified review | Future validated rule tables |
| 14 | Closing and reporting | Draw P&L / balance sheet | Reports |

## First worked examples (ignore GST until taught)
1. Owner adds INR 100,000 to Bank: Dr Bank 100,000 / Cr Capital 100,000.
2. Rent of INR 10,000 paid by Bank: Dr Rent Expense 10,000 / Cr Bank 10,000.
3. Equipment bought for cash INR 30,000: Dr Equipment 30,000 / Cr Cash 30,000, **provided sufficient opening cash exists**. Otherwise first record cash introduced/withdrawn. Do not accept negative cash silently.
4. Service invoiced on credit INR 5,000: Dr Accounts Receivable 5,000 / Cr Service Revenue 5,000.
5. Supplies bought on credit INR 2,000: recognition depends on whether inventory or expense; state the assumption before posting.

## Learning evidence in PRs
- In my own words: what business event occurred?
- Exact debits and credits, plus why.
- Before/after accounting equation or balances.
- Screenshot of React view / sample curl and test run.
- One question I still have.

## Resources
- TallyPrime: https://help.tallysolutions.com/
- ERPNext: https://docs.frappe.io/erpnext
- ICAI Board of Studies: https://boslive.icai.org/
- Use your own legally available Excel practice workbook; avoid real customer/financial data in the repository.

## Cumulative practice sequence

Days 1–10 of the [core ERP phase](roadmap/01-core-erp.md) establish validated inventory movement/reservation, orders, journals, receipt-to-bill GRNI, FIFO dispatch/invoicing, payments, returns, reports and reconciliation. Verify the independent [R1 fixture](roadmap/fixtures.md) before predictive or agent work. No tax/FX or production reporting compliance is asserted by this exercise.
