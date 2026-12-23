# Domain glossary & first business rules

**Asset:** resource controlled by a business; examples Cash, Bank, Equipment.  
**Liability:** obligation to others, e.g. loan or unpaid supplier bill.  
**Equity:** residual interest; e.g. owner's capital.  
**Income:** revenue/other gains under applicable accounting policy.  
**Expense:** consumed resources/costs during the period.  
**Debit (Dr) / Credit (Cr):** sides of an accounting entry, **not** synonyms for increase/decrease.  
**Journal voucher:** document listing one or more debit and credit lines for a transaction.  
**Ledger:** postings grouped by account.  
**Trial balance:** report of account balances; equal totals do not guarantee absence of every error.  
**Chart of accounts:** structured list of accounts; group accounts organise posting accounts.  
**Financial year:** defined reporting period.  
**Accounts receivable/payable:** money due from customers / owed to suppliers.  
**General ledger entry:** traceable posted accounting line.  
**Reversal:** new corrective posting retaining the original record.

## Minimal first rules
- Assets = Liabilities + Equity in a simplified balance-sheet presentation.
- Record both sides of a transaction and explain the business event.
- A journal's total Dr must equal total Cr for the same currency.
- Account type and debit/credit are separate fields.
- Never use binary floating point for money; use C# decimal and explicit precision.
- Only posted entries affect GL and reports; drafts do not.
- No unapproved AI-generated postings.

## Assumptions
First introductory teaching examples omit GST, inventory COGS, depreciation and tax. The cumulative R1 fixture includes FIFO COGS but excludes tax and depreciation. Real-world recognition and classification require context; always describe the assumption explicitly.

## Integrated inventory/accounting vocabulary

- **Stock movement:** source-linked receipt, issue, transfer or adjustment; separate reservation quantities from on-hand stock.
- **Available:** on hand less reserved; confirmed inbound is not available now.
- **GRNI:** goods received not invoiced; temporary liability in the simplified receipt/bill fixture, cleared by the matched bill.
- **FIFO:** oldest eligible cost layer first in the exercise; sale price is not inventory cost.
- **COGS:** cost of goods sold; source-linked inventory cost, distinct from revenue.
- **Ageing:** remaining open AR/AP by due date as of a specified date.
- **Reconciliation:** compare independent source totals by company/event and identify missing or inconsistent evidence.
- **Plan scenario:** isolated hypothetical planning inputs; never combined with actual financial ledger values.
- **Idempotency:** identical operation retries have one effect; conflicting payloads for a key are rejected.
- **Proposal vs approval:** an agent suggests evidence-backed actions; a separate authorized human command validates current facts before a permitted mutation.

[Shared fixtures](roadmap/fixtures.md) · [Core ERP assignments](roadmap/01-core-erp.md)
