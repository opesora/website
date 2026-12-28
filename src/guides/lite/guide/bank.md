# Import a bank statement and match payments

Your bank says what really happened with your money. Your books say what you recorded. In this chapter you compare the two. When every row of the bank has a partner in your books, nothing is missing.

The app does not connect to your bank. You save a file at your bank and import it here.

No tax adviser has reviewed this function. The app sends nothing to an authority. Use an invented statement, not your real one.

## How it works

1. You record a receipt in an [invoice](invoices.md#record-money-from-the-customer), or a payment in a [bill](bills.md#record-a-payment).
2. You import the bank statement.
3. You *match* them: you tell the app that this row and that record are the same payment.

Matching does not book the payment again. It only confirms it.

## Prepare the file

The app reads CSV and Excel files with four columns:

| Column | Example | Meaning |
| --- | --- | --- |
| `id` | `B-1` | A number that is different for every row. |
| `date` | `2026-12-28` | Year, month, day. |
| `reference` | `Lindenhof BANK-101` | The text of the payment. |
| `amount` | `1000.00` | Money that you received. Money that you paid has a minus: `-119.00`. |

1. Open **Finance → Import**.
2. Press CSV or XLSX next to **Download template** and open the saved file in Excel.
3. Copy the rows from your bank file into it and save.

The columns of your bank may have other names. That is no problem. You can choose them in the next step. But the dates must have the form of the example, amounts must have no thousands separator (`1000.00`, not `1,000.00`), and every row needs its own `id`. If your bank gives no such number, write one yourself.

## Import the file

1. Open **Finance → Import**. The field **Import** should show **Bank statement**.
2. For a CSV file, choose whether the columns are separated by a comma or a semicolon.
3. Choose your file.
4. If the app shows **Map columns**, choose for each field the column of your file that belongs to it.
5. Press **Review entry**. You see all rows, the number of new rows and the sum.
6. If they are right, press **Confirm test entry**.

The app now opens **Match payments**.

You may import a file that overlaps with the last one. Rows with a known `id` are not added again. So never use the same `id` for two different payments.

## Match the rows

Open **Finance → Match payments**. The bank rows are under **Bank statement**. What you have recorded is under **Bank postings**.

1. Tick one row under **Bank statement**.
2. Tick the record that belongs to it under **Bank postings**.
3. Look at **Difference**. It should be zero.
4. Press **Review entry** and then **Confirm test entry**.

![A bank row and a recorded receipt, both ticked, with no difference](images/bank-match.png)

Both disappear from the list. The line **Unmatched** shows how many rows and records are still waiting.

You can tick several records for one row. That helps if a customer paid two invoices with one transfer.

### The amounts are not the same

Sometimes the bank keeps a fee. The customer paid €570.00, but you received €568.50.

1. Tick both as before. **Difference** shows -€1.50.
2. Choose **Bank fee** instead of **Match only**.
3. Press **Review entry**. You see that the app will book the €1.50 as a cost.
4. Press **Confirm test entry**.

Choose **Cash transfer** if the row is cash that you took to the bank or took out of it. In that case you tick only the bank row. If you have already recorded it with [Transfer money](#move-money-between-your-own-accounts), tick that record instead and choose **Match only**.

If the difference is neither of these, do not match. Look for the mistake first. Perhaps the amount in the receipt is wrong. Then [reverse the receipt](invoices.md#reverse-a-receipt) and record it again.

### A bank row has no partner

You have forgotten to record something. Leave the row, and do this first:

- For money from a customer, open the invoice and press **Record receipt**.
- For a bill that you paid, open the bill and press **Record payment**.
- For a payment without a bill in the app, use **Paid expense**. Choose **Bank** as the account.

Then come back and match.

### You have matched the wrong rows

1. Find the match under **Transactions** at the bottom of the page.
2. Press **Undo match**.
3. Press **Confirm test entry**.

Both are open again. If the match had booked a bank fee, the app takes that back too.

## Add another bank account or a card

One bank account and one cash box are there from the start. As the owner you can add more:

1. Open **Finance → Money accounts** and press **Add account**.
2. Enter a **Name** and a **Code**.
3. Choose the **Type**. Take **Card or provider clearing** for money that a card company collects for you and pays out later.
4. Press **Review entry** and then **Confirm test entry**.

You can choose the new account when you record a receipt or a payment.

## Move money between your own accounts

For example, you take €50 from the cash box to the bank.

1. Open **Finance → Money accounts** and press **Transfer money**.
2. Choose **From** and **To**, and enter the amount and a **Reference**.
3. Press **Review entry** and then **Confirm test entry**.

If it was wrong, press **Reverse transfer** in the list below.

On the same page you record a VAT payment to the tax office. If your business has only one owner, you also record there the private money that you take out or put in.

## If something goes wrong

| You see | What to do |
| --- | --- |
| *CSV error* with a line number | You probably chose the wrong separator. Choose the semicolon instead of the comma. |
| A message that ends with *input contains invalid characters* | A date has another form, for example `28.12.2026`. Write it as `2026-12-28`. |
| *Choose a different column for each field.* | You chose the same column twice, or one field is empty. |
| *All statement rows already imported.* | You imported this file before. Nothing has changed. |
| *Check statement rows and payments. Match equal totals or select the applicable fee or transfer.* | The amounts differ. Look at **Difference**. |

## Next step

[Count your cash](cash-count.md), then [finish the month](month-end.md).
