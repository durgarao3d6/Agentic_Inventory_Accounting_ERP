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
Teaching examples omit GST, inventory COGS, depreciation and tax until those topics are understood. Real-world recognition and classification require context; always describe the assumption explicitly.
