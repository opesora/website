# Look up and correct a booking

A *booking* is one entry in your books. Every booking has at least two lines: one account gets the amount in *debit* and another in *credit*. Both sides are always equal. You do not write these lines yourself. The app writes them when you confirm an invoice, a bill or a payment.

You need this chapter when you want to know where a number comes from, or when something was booked on the wrong account.

No tax adviser has reviewed this function. The app sends nothing to an authority.

## Look up a booking by date

The *journal* lists all bookings in the order of their dates.

1. Open **Finance → Books → Journal**.
2. Enter **From date** and **To date**.
3. Press a line to see its accounts.

![The journal of November with a test invoice of 1,190 and a bill of 119, each with its accounts](images/journal.png)

This is how the app booked the two examples from the chapter on [tax codes](tax-codes.md#use-a-tax-code):

| Entry | Debit | Credit |
| --- | --- | --- |
| Test invoice, €1,000 plus €190 VAT | The customer owes you €1,190 | Sales €1,000, VAT that you owe €190 |
| Supplier bill, €100 plus €19 VAT | Office supplies €100, VAT that you get back €19 | You owe the supplier €119 |

Press **Source** to open the invoice or bill behind a booking. **Inspect** shows it at the side, so that you keep your place.

The numbers in front of the names, such as 1400, belong to the German [chart of accounts](chart.md). A business without a chart sees only names.

## Look up one account

The *general ledger* shows the same bookings, sorted by account.

1. Open **Finance → Books → General ledger**.
2. Enter **From date** and **To date**.
3. Choose the **Account**, for example the bank.

You see the value at the start, each booking, and the balance after each one. The last balance of the bank should be the same as on your bank statement. If it is not, go to [Import a bank statement and match payments](bank.md).

## Choose the right way to correct something

The app never changes or deletes a booking. You add a second one that corrects the first. Both stay visible, so that anybody can follow what happened.

| What is wrong | What to do |
| --- | --- |
| A test invoice | [Credit or cancel it](invoices.md) |
| A supplier bill | [Record a credit for the bill](bills.md) |
| A payment | Reverse it in the invoice or bill to which it belongs |
| Depreciation or an asset | [Undo it in the list of fixed assets](fixed-assets.md#correct-a-mistake) |
| A cost is on the wrong account, but the amount is right | [Write an adjustment](#move-an-amount-to-another-account) |

## Move an amount to another account

An *adjustment* is a booking that you write by hand. In this example, €100 was booked as office supplies, but it was for travel. This example uses the accounts of SKR03.

1. Open **Finance → Books → Adjustments**.
2. Enter the **Date**, here 15 November 2026.
3. Under **Debit**, choose the account to which the cost belongs: 4660, Staff travel costs.
4. Under **Credit**, choose the account on which it is now: 4930, Office supplies.
5. Enter the **Amount**: `100`.
6. Enter a **Reason** that you will still understand in a year: `Bill P-1 was for travel`.
7. Press **Review entry**. Check both lines.
8. Press **Confirm test entry**.

The profit does not change. The cost only moves from one line to another.

You will not find bank, cash, tax, customers and suppliers in the two lists. The app keeps these accounts by itself, so correct them through the document. If you are not sure which side is debit and which is credit, remember: a cost is in debit. The account that should have the cost gets the debit.

## Take back an adjustment

Write the same adjustment again, but swap the two accounts. Enter the number of the first one as the reason. The app shows the number, for example `TEST-ADJ-11`, below the form.

## If something does not work

| Message | What to do |
| --- | --- |
| **The posting period is closed.** | The month is locked. Use a date after the lock. See [Finish a month](month-end.md#correct-something-in-a-locked-month). |
| **Choose two distinct adjustment accounts. Use the source workflow for control accounts.** | Choose two different accounts. Correct bank, tax, customers and suppliers through their documents. |
| A message that the asset register keeps the account | Correct it in the [list of fixed assets](fixed-assets.md). You find that page under **Finance → Year-end**, not under Books as the message says. |
