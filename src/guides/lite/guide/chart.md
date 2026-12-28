# Choose a chart of accounts

An *account* collects everything of one kind: the money in the bank, the cost of office supplies, the sales. A *chart of accounts* is the numbered list of all accounts. You do not have to know the numbers. The app chooses the account for every test invoice, bill and payment by itself.

No tax adviser has reviewed this function. The app sends nothing to an authority.

## Decide whether you need one

| Your business | What to do |
| --- | --- |
| It is not in Germany | Nothing. The app uses accounts with plain names, such as Bank, Sales and Office. Go on with [your opening balances](#enter-your-opening-balances). |
| It is in Germany and you only want to try quotes, test invoices and bills | Nothing yet. You can choose a chart later. |
| It is in Germany and you want the balance sheet in the German form, a list of fixed assets, or accruals | Choose a chart. |

The app has the two usual German charts, SKR03 and SKR04. They hold much the same accounts under different numbers. Neither is better. Ask your tax adviser which one they use, and take that one.

## Choose SKR03 or SKR04

You can do this in [step 1 of the guided setup](create-business.md#step-1-describe-your-business), or later:

1. Open **Settings → Chart of accounts**.
2. Choose the **Chart of accounts**.
3. Leave **Digits of a ledger account** at 4, unless your adviser tells you another number.
4. Press **Use** with the name of the chart.
5. Press **Review change**, and then **Save change**.

*You choose the chart once.* The app cannot exchange it later. If you chose the wrong one, create a new business.

If your business already has entries, the app tells you how many. They stay as they are and are shown under the new numbers.

## See which account is used for what

The table **Accounts for automatic entries** shows the account behind each kind of entry. With SKR03, for example, test invoices with 19% VAT go to account 8400, and the money in your bank is on account 1200.

To use another account:

1. Press **Edit** in its line.
2. Choose the **Account**.
3. Press **Review change**, and then **Save change**.

This works only until something is booked on the account. After that you see **In use**.

## Add, rename or hide an account

Below that table is the list **Accounts**. Type a number or a word under **Search** to find one.

- *Add:* Press **Add account**. Enter an **Account number** and a **Name**, and choose a **Similar account**. The new account appears in the reports in the same line as the similar one.
- *Rename:* Press **Edit** next to the account and enter your **Own name**.
- *Hide:* Press **Edit** and tick **Hide this account**. This works only for an account without entries.

Press **Review change** and **Save change** each time. The app never deletes an account.

## Choose balance sheet or cash basis

At the top of the page is the **Profit method**.

- **Balance sheet** means: a test invoice counts as income on its date, even if nobody has paid yet.
- **Cash basis (EÜR)** means: income and costs count on the day the money moves.

The cash basis is offered only to sole traders and freelancers. The app knows this from the legal form under **Settings → Corporate design**. The method applies to a whole year, and you choose it before you book anything in that year. Ask your adviser which one applies to you.

A business on the cash basis does not have a balance sheet, a profit and loss statement or accruals in its menu. It has [another yearly statement](cash-basis.md) instead.

## Enter your opening balances

*Opening balances* are what you already had and owed on the day you begin with the app: money, equipment, unpaid invoices, debts. You need them only if your business existed before. If you test a new business, skip this.

Do this first, before anything else in **Finance**. As soon as the business has an entry, an imported bank row or a cash count, the app no longer accepts opening balances. Only the owner can enter them.

In this example Studio Atlas starts on 1 November with €1,000 in the bank, which the owner paid in. This needs a chart.

1. Open **Finance → Import**.
2. Choose **Opening balances** under **Import**.
3. Enter the **Cutover date**. This is the first day of your books in the app, here 1 November 2026.
4. In the first row, choose account `1200` and enter `1000` under **Debit**.
5. In the second row, choose account `0800` and enter `1000` under **Credit**.
6. Check that the **Difference** is €0.00. Then press **Review entry**.
7. Compare the amounts and press **Confirm test entry**.

![The opening form: Bank with 1,000 in debit, Subscribed capital with 1,000 in credit, difference zero](images/chart-opening.png)

*Debit* is the left side of an account and *credit* the right side. For an opening balance, remember only this: what you *have* goes into debit, and what you *owe* or what belongs to the owner goes into credit. Both sides must add up to the same amount. If they do not, something is missing.

Enter unpaid invoices and bills one by one. Choose the account for receivables or payables, and then the customer or supplier, the reference and the due date in the same row. You can then match the payment when it comes. A row with **Total to check** only compares the sum.

If your business has no chart, or if you have a long list, import a file. [Prepare a file for import](import-formats.md) explains the columns.

## If something does not work

| Message | What to do |
| --- | --- |
| **This business already has a chart of accounts. It cannot be exchanged.** | Keep the chart, or start a new business. |
| **Account {account} has entries or a fixed use. Its number, use and visibility stay as they are.** | Add a new account and use that one from now on. |
| **Choose SKR03 or SKR04 and an account length from 4 to 8.** | Correct the number of digits. |
