# The sale succeeded. The invoice PDF failed. What now?

Optional reading after [SQL #19](https://github.com/durgarao3d6/Agentic_Inventory_Accounting_ERP/issues/19) for [exercise #20](https://github.com/durgarao3d6/Agentic_Inventory_Accounting_ERP/issues/20). No setup required.

## Start at the counter

Sri Sai Office Supplies has seven notebooks. A customer takes one on credit for ₹60. It cost ₹40. Ignore tax for this example. The cashier sees **Invoice issued · PDF pending**. Should they enter the sale again?

**No. Retry the PDF using the existing invoice number.** Entering a second sale would remove another notebook and charge the customer twice.

In this example, the business requires an issued invoice before the cashier confirms the sale. The customer can receive a copy later. That promise determines where to split the work.

| Must succeed together | Can finish later |
| --- | --- |
| Confirm available stock and final price | Render the PDF from the issued invoice |
| Record the stock issue, journal and invoice | Send the finished copy |
| Record that a PDF is due | Refresh a sales dashboard |

The left column is **synchronous**. The cashier waits for the database to commit, meaning it saves all the changes together. The right column is **asynchronous**. A background worker can pick up the remaining work later.

## Follow the money

| Journal entry | Debit | Credit |
| --- | ---: | ---: |
| Accounts receivable | ₹60 | |
| Sales revenue | | ₹60 |
| Cost of goods sold | ₹40 | |
| Inventory | | ₹40 |
| **Total** | **₹100** | **₹100** |

The first pair records what the customer owes. The second removes the cost of the notebook from inventory. Gross profit is ₹20. Bank has not changed because the customer has yet to pay.

## Try a failure on paper

Before opening the answer, predict the stock count, change in customer debt and number of new invoices if the database rolls back. Then try a PDF failure after commit.

<details>
<summary>Check your predictions</summary>

| Outcome | Stock | Debt change | New invoices | Next action |
| --- | ---: | ---: | ---: | --- |
| Confirmed rollback | 7 | ₹0 | 0 | Correct the error and retry the sale |
| Committed, PDF failed | 6 | +₹60 | 1 | Retry only the PDF |
| Same PDF request arrives twice | 6 | +₹60 | 1 | Return the existing copy if ready |

A timeout leaves the outcome unknown. Look up the original sale reference before trying again. The database should enforce uniqueness per company and sale reference.

</details>

**Stop here for #20.** In your own words, explain what a failed PDF tells you about the sale. The remaining notes are for later.

<details>
<summary>How can the system remember unfinished work after a crash?</summary>

Suppose the API commits the sale and crashes before asking for a PDF. Save a request for the PDF in the same PostgreSQL transaction as the sale. A .NET worker can find it after restart. When a saved message is relayed to other components, this is the **transactional outbox** pattern.

```mermaid
flowchart TD
    A[Validate sale] --> B[Save sale and pending work together]
    B --> C{Committed?}
    C -->|No| D[Roll back]
    C -->|Yes| E[Confirm sale]
    C -->|Yes| F[Worker picks up job]
    F --> G{PDF ready?}
    G -->|Yes| H[Send existing copy]
    G -->|No| I[Retry or flag for review]
```

A worker can also crash after writing the file but before recording completion. Give the file a stable key such as company, invoice ID and revision. Repeating the job should produce one visible result. This property is called **idempotency**. Track email delivery separately so an email failure does not regenerate the invoice.

Start with one application and database. A broker such as Kafka can distribute events later. Partition order alone cannot prevent overselling or double billing. Protect stock in the transaction and record each processed event ID together with its database effects. After limited retries, retain failed work for investigation.

</details>

<details>
<summary>What changes for monthly business-to-business billing?</summary>

Imagine two branches ordering supplies under one parent contract. The contract permits monthly billing. One branch has ₹600 in eligible deliveries and the other ₹400.

1. Record each delivery once with its branch, date and agreed price. Keep the source reference.
2. Check which deliveries can share a payer, billing period, currency and tax treatment. Combine the two into ₹1,000 only if the rules permit it.
3. Preserve the agreed rates, currency conversion details where relevant, tax inputs and payment terms on the issued invoice. Net 30 describes when payment is due under the contract.
4. Link each billed line back to its delivery. Prevent reusing that delivery on another bill. If a receivable was already recorded, avoid counting it again.

Here, invoice issuance itself may wait. In the counter example only the copy could wait. Ask what the business promised before choosing the architecture.

</details>

[Back to the project](../README.md) · [Architecture decisions](architecture.md)
