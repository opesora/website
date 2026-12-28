# Finish a month and hand it to your accountant

At the end of a month you check that everything is recorded, lock the month and save a file for your accountant. A *locked* month cannot change any more. Your accountant can then rely on the figures.

You do not have to lock every month. If you have few bookings, once a quarter is enough. Ask your accountant what they prefer.

No tax adviser has reviewed this function. The app sends nothing to an authority. It does not send the file to your accountant either. You do that yourself.

## Go through the month

Do these steps in this order. Leave out what your business does not have.

1. [Issue all test invoices](invoices.md) for the work of the month.
2. [Record all supplier bills and expenses](bills.md).
3. [Import the bank statement](bank.md) up to the last day, and match every row.
4. [Count the cash](cash-count.md) on the last day.
5. [Post what is due](accruals.md#post-what-is-due), if you have deferrals or recurring entries.
6. [Post the depreciation](fixed-assets.md#post-the-depreciation), if you do this every month.
7. [Value open amounts](currencies.md#value-open-amounts-at-the-end-of-a-period) in foreign currencies, if your accountant wants this every month.
8. [Read the VAT report](tax-codes.md#read-the-vat-report). It should match the tax accounts.
9. [Read the profit and loss](reports.md#see-whether-you-earned-money). Does the result look right to you?
10. [Save a backup file](backup-restore.md#save-a-backup-file).
11. Lock the month, as described below.

If something in this list looks wrong, correct it *before* you lock the month. It is easier then.

## Lock the month

This is November 2026 in the example business. It sent one test invoice of €500 and paid one bill of €100. Both went through the bank, so the bank statement ends with €400.

1. Open **Finance → Accountant handoff**.
2. Enter the last day of the month under **Lock through**, here 30 November 2026. It cannot be later than today.
3. Copy the last balance from your bank statement into **Closing bank balance**: `400`.
4. Enter the counted cash under **Cash counted**: `0`. If you have more bank accounts or tills, fill in a field for each one.
5. Press **Review entry**.

![The review: Bank and cash reconciled, nothing unmatched, bank 400 and no differences](images/month-review.png)

6. Check the first line. It should say **Bank and cash reconciled**. This means that the bank and the cash are the same in your books and in reality, and no bank row is left over.
7. Check that **Bank difference** and **Cash difference** are €0.00.
8. Press **Lock period**. *You cannot undo this.* If you are not sure, press **Cancel**.

**Locked through** at the top now shows the date.

### If there is a difference

Press **Cancel** and look for the reason first. Usually a bill, a payment or a bank fee is missing. If you know the reason and cannot remove it now, write it under **Explain differences**. The app then locks the month and says **Explained differences remain**.

### Do not lock 31 December here

Use [Close the year](year-end.md) for the last month of the year. If you lock 31 December on this page, the app cannot transfer the profit on that day any more.

## Save the file for your accountant

After the lock, the month appears at the bottom of the page.

1. If your accountant uses DATEV, tick **Add the DATEV batch to the accountant ZIP**. You need the [DATEV settings](datev.md) first.
2. Press **Accountant ZIP** and choose where to save the file.
3. Give the file to your accountant.

| File | What is inside |
| --- | --- |
| **Accountant ZIP** | The original bills, the PDFs of your test invoices, bank rows, open amounts, and all bookings with their accounts and VAT |
| **Evidence ZIP** | The documents and lists, without the bookings and the VAT details |

*The file has no password.* It contains your documents and names. Do not send it in a normal email. Use a protected way, for example a USB stick or the exchange folder of your accountant.

You can save the file again at any time. The buttons stay on the page.

## What a locked month stops

Nobody can add, cancel or correct anything with a date in the locked time. If you try, the app says **The posting period is closed.** You can still read, print and export everything.

## Correct something in a locked month

You make the correction in a month that is still open. The locked figures stay as they are, and the correction is visible in the new month.

In the example, the bakery gets a discount of €50 on the November invoice after November is locked:

1. Open the invoice and press **Credit note**.
2. Enter a date after the lock, here 1 December 2026. With 30 November the app refuses.
3. Enter the amount, a reference and the reason.
4. Press **Review entry**, and then **Confirm test entry**.

| What is wrong | What to do, with a date in an open month |
| --- | --- |
| A test invoice | [Credit or cancel it](invoices.md) |
| A bill was recorded wrong | [Record a credit for the bill](bills.md), then record it again |
| A bill was forgotten | Record it with a date in the open month, and tell your accountant |
| A cost is on the wrong account | [Write an adjustment](ledger.md#move-an-amount-to-another-account) |

If your accountant already has the file, tell them about the correction. It can change the VAT of a month for which you already filed a return.

## If something does not work

| Message | What to do |
| --- | --- |
| **Choose a cutoff on or before the current business date.** | The date is in the future. |
| **Explain all unmatched items and bank or cash differences.** | Go to [Match payments](bank.md) and finish the open rows, or write the reason under **Explain differences**. |
| **Generate all issued PDFs before handoff.** | Open the invoice and create its PDF. |
| **Nothing to hand off. Select a period with posted activity.** | There is no booking in this time. You do not need to lock it. |
| **Payroll is outstanding. Check with the owner before closing. After closing, post payroll in an open period.** | Finish the [payroll file](people.md) first. |
