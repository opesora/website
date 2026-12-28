# Close the year

At the end of the year you finish the last month, check a few more things and close the year. The app then moves the profit of the year to the owner's part of the balance sheet, and the new year begins with zero income and zero costs.

The year in the app is always the calendar year, from 1 January to 31 December. You can close it on 31 December or later, for example in February, when all bills have arrived. You can work in the new year before you close the old one.

No tax adviser has reviewed this function. The app sends nothing to an authority. Do not use these figures for a tax return or a published balance sheet. Do the last steps together with your adviser.

## Prepare the year

Do these steps in this order. Leave out what your business does not have.

1. [Go through December](month-end.md#go-through-the-month) like any other month, but do not lock it.
2. [Post the depreciation](fixed-assets.md#post-the-depreciation) up to December.
3. [Split bills](accruals.md#split-a-bill-over-two-years) that are partly for next year, such as insurance.
4. [Record costs without a bill](accruals.md#record-a-cost-without-a-bill) and [form provisions](accruals.md#form-a-provision).
5. [Value open amounts](currencies.md#value-open-amounts-at-the-end-of-a-period) in foreign currencies on 31 December.
6. Go through the checklist below.
7. [Read the profit and loss and the balance sheet](reports.md) for 31 December, and show them to your adviser.
8. [Save a backup file](backup-restore.md#save-a-backup-file). You cannot undo the close, so this step is important.
9. Close the year.

Steps 2 to 4 and the checklist need a German chart of accounts. If your business uses the [cash basis](cash-basis.md), leave out steps 3, 4, 6 and 7 and read your cash-basis statement instead.

## Go through the checklist

1. Open **Finance → Year-end → Accruals and year-end**.
2. Press **Year-end checklist**.
3. Enter the **Fiscal year**.
4. If a line says **Open**, press **Go there** and finish it.

![The checklist of 2026 with eight points, all done](images/year-checklist.png)

When everything is finished you see **No open points**.

The checklist does not know everything. It does not find a bill that you forgot, and it does not notice that an insurance bill is partly for next year. It also does not stop you: you can close the year with open points.

## Close the year

In the example, Studio Atlas had sales of €2,000 in 2026. The costs were €300 for the [van](fixed-assets.md) and €300 for the [insurance](accruals.md). The profit is €1,400.

1. Open **Finance → Year-end → Year-end close**.
2. Enter 31 December 2026 under **Lock through**.
3. Enter the **Closing bank balance** from your statement, and the **Cash counted**. In the example nothing was paid yet, so both are `0`.
4. Press **Review entry**.
5. Check the first line. It should say **Bank and cash reconciled**. If it does not, read [what to do about a difference](month-end.md#if-there-is-a-difference).
6. Compare the amount after **Transfer to retained earnings** with your profit and loss statement. Here both are €1,400.
7. Press **Lock period**. *You cannot undo this.*

*Retained earnings* are the profits of earlier years that stayed in the business.

The year now appears at the bottom of the page. Press **Accountant ZIP** to [save the file for your accountant](month-end.md#save-the-file-for-your-accountant).

A business on the cash basis closes the year on the same page. The app locks the year and transfers nothing.

## Begin the next year

You do not have to do anything. There are no opening balances to enter.

- What you have and what you owe goes on into the new year: the bank, unpaid invoices, unpaid bills, the van.
- Income and costs begin at zero.

You can check this. Open **Finance → Reports → Trial balance** and enter 1 January as both dates. In the example the new year begins like this:

| Account | Opening |
| --- | --- |
| Cars | €6,900 |
| Prepaid expenses (insurance) | €900 |
| Trade receivables | €2,380 |
| VAT to get back | €1,368 |
| Trade payables | −€9,768 |
| VAT to pay | −€380 |
| Profit carried forward | −€1,400 |

The amounts add up to zero. A minus means credit. For the profit this is right.

In January, remember to [post what is due](accruals.md#post-what-is-due).

## Correct something in a closed year

A closed year stops every booking with a date in that year. You cannot open it again.

- *A small mistake:* correct it in the new year, as in [a locked month](month-end.md#correct-something-in-a-locked-month).
- *A large mistake, or the tax return is already filed:* ask your adviser before you book anything. A correction in the new year changes the profit of the new year, not of the old one.
- *You noticed it at once:* you can restore the [backup](backup-restore.md) from before the close. Everything that you did after that backup is then missing.

## If something does not work

| Message | What to do |
| --- | --- |
| **Close the financial year on 12-31 (MM-DD).** | Enter the last day of your financial year under **Lock through**. In Germany this is 31 December. |
| **Choose a cutoff on or before the current business date.** | The year is not over yet. |
| **The posting period is closed.** | The day is already locked. If you locked 31 December under **Accountant handoff**, the profit is transferred when you close the next year. |
