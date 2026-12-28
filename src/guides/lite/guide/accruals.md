# Move income and costs to the right year

This function needs a German [chart of accounts](chart.md). You do not need it if your business uses the [cash basis](chart.md#choose-balance-sheet-or-cash-basis). The page is then not in your menu.

A yearly balance sheet should show each cost in the year to which it belongs, whenever you pay it. If you pay a yearly insurance in October, three months belong to this year and nine to the next. An *accrual* is a booking that puts such an amount into the right year.

Most small businesses have only a few of these. Ask your adviser which ones matter to you. Many leave out small amounts.

No tax adviser has reviewed this function. The app sends nothing to an authority.

## Find the case that fits

Everything is on the page **Finance → Year-end → Accruals and year-end**.

| What happened | Example | What to do |
| --- | --- | --- |
| You got a bill this year, but part of it is for next year | Yearly insurance | [Split the bill](#split-a-bill-over-two-years) |
| You invoiced something this year that you do next year | Yearly maintenance paid in advance | The same, with the line of your invoice |
| You used something this year, but the bill comes next year | Electricity for December | [Record a cost without a bill](#record-a-cost-without-a-bill) |
| A cost will come, but you do not know exactly how much or when | The adviser's work on your yearly accounts | [Form a provision](#form-a-provision) |
| The same booking comes back every month | Leasing of a printer | [Set up a recurring entry](#set-up-a-recurring-entry) |

## Split a bill over two years

In this example Studio Atlas gets an insurance bill of €1,200 on 1 October 2026. It covers October 2026 to September 2027. First [record the bill](bills.md) as usual. It shows no VAT, so choose the tax code FREI. Then:

1. Open **Finance → Year-end → Accruals and year-end** and press **Deferrals**.
2. Press **Defer an amount**.
3. Under **Bill, invoice line or entry**, choose the insurance bill.
4. Enter 1 October 2026 under **Service from** and 30 September 2027 under **Service to**.
5. Press **Review entry**. You see one entry of €900 on 31 December.
6. Press **Confirm test entry**.

![The plan of the insurance: 900 euros deferred and nine open entries of 100 euros from January to September 2027](images/accrual-deferral.png)

One month costs €100. October, November and December are €300, and they stay in 2026. The other €900 wait in the balance sheet under *prepaid expenses*. This means: paid, but not used yet.

Next year, €100 go back into the costs each month. The app does not do this alone. See [Post what is due](#post-what-is-due).

The amounts are without VAT, because VAT does not wait. Do this before you [close the year](year-end.md). Once the year of the bill is locked, you cannot split the bill any more.

If the contract ends early, press **Release the rest**.

## Record a cost without a bill

You used electricity in December for about €500, but the bill comes in January.

1. Press **Provisions and accrued costs**.
2. Press **Cost without a bill yet**.
3. Choose the **Expense account** for the cost.
4. Enter `500` under **Amount**, 31 December 2026 as the **Date**, and a **Reason**.
5. Press **Review entry**. You see two entries: the cost on 31 December, and the opposite on 1 January.
6. Press **Confirm test entry**.

When the bill comes, record it as usual. The entry of 1 January takes €500 off, so next year bears only the difference between your guess and the real bill.

## Form a provision

A *provision* is money that you set aside in your books for a cost that you expect. No money moves. In this example, you expect to pay your adviser €3,000 for the yearly accounts of 2026.

1. Press **Provisions and accrued costs**, and then **Form a provision**.
2. Under **Kind**, choose **Closing and audit costs**. The app proposes the accounts.
3. Enter `3000` under **Amount**, the last day of the year as the **Date**, and a **Reason**.
4. Press **Review entry**, and then **Confirm test entry**.

When the bill arrives in the next year, say €2,600:

1. Record the bill.
2. Go back to the provision and press **Use**.
3. Enter the date and `2600`, choose the **Bill**, and enter a reason.
4. Confirm. The provision has €400 left.
5. You do not need the rest. Press **Release**, enter the date, `400` and a reason, and confirm. The €400 count as income.

If a provision stays over the end of a year, check whether the amount is still right. If it is, press **Mark as reviewed**.

## Set up a recurring entry

Use this for a booking that always has the same amount and has no VAT to get back. If a bill has VAT, record the bill instead.

1. Press **Recurring entries**, and then **New recurring entry**.
2. Enter a **Text**, for example `Printer lease`.
3. Under **Debit**, choose the account of the cost. Under **Credit**, choose the bank or another account.
4. Enter the **Amount** and the **First entry**.
5. Choose the **Interval**: monthly, quarterly or yearly.
6. Under **Runs**, choose how long it goes on.
7. Press **Review entry**, and then **Confirm test entry**.

This saves only the plan. The app proposes each entry when its day comes.

## Post what is due

The app never books a planned entry by itself. Do this at the end of each month:

1. Press **Due entries**.
2. Enter the last day of the month under **Due up to**.
3. Check the list. Remove the tick from what you do not want to book now.
4. Press **Review entry**, and then **Confirm test entry**.

In the example, the list on 31 January 2027 has one line: €100 for the insurance.

If a recurring entry is not needed once, press **Skip** and give a reason. If the month is already locked, the app uses the first open day.

## Correct a mistake

Press **Cancel entry** next to the entry. The app books the opposite. If the bill changed after you split it, the app tells you so. Then press **Release the rest** and split the bill again.

## See what is still open

**Year-end checklist** shows what is not finished for a year. [Close the year](year-end.md#go-through-the-checklist) explains it.
