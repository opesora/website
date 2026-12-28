# Work with foreign currencies

You need this chapter only if you send invoices, get bills or hold money in another currency than the euro. If you do not, leave it out. Nothing is missing in your books.

Your books always stay in euros. The app keeps two amounts for each foreign document: the amount in its own currency and the value in euros. An *exchange rate* connects the two. The app writes it as the foreign amount for one euro, for example 1 EUR = 1.2 USD.

No tax adviser has reviewed this function. The app sends nothing to an authority.

## Switch on a currency

Only the owner can do this.

1. Open **Finance → Currencies**.
2. Press **Choose currencies**.
3. Tick the currencies that you use, for example USD.
4. If you see **Rate for VAT**, read the next paragraph first.
5. Press **Save**.

**Rate for VAT** appears for a business in Germany. **Monthly average of the finance ministry** is the normal choice. The ministry publishes one average rate per month, after the month has ended. **Daily rate (needs permission of the tax office)** lets you use the rate of the day. Ask your adviser before you choose it.

## Save an exchange rate

1. Open **Finance → Currencies**.
2. Under **Exchange rates**, choose the **Currency**.
3. Choose the **Source**, that is, where you found the rate.
4. Enter the day, or the month for a monthly average.
5. Enter how much foreign money you get for one euro, for example `1.2`.
6. Press **Save rate**.

| Source | When |
| --- | --- |
| **ECB** | The daily rate of the European Central Bank |
| **BMF monthly average** | The monthly average of the German finance ministry |
| **Bank rate** | The rate on your bank statement |
| **Own rate** | Any other rate |

**Get today’s ECB rates** asks the European Central Bank for the newest rates. The app does this only when you press the button. It shows you the rates first, and you press **Save these rates** to keep them.

If you remove or change a rate later, documents that you already issued keep the old one.

## Write a test invoice in another currency

In this example, Studio Atlas works for Harbor Inc and charges $1,200. The monthly average for November 2026 is 1.2 USD for one euro. The invoice has no VAT, to keep the numbers simple.

1. Start a [new invoice](invoices.md) and choose the customer. Harbor Inc is in the United States, so the app proposes no tax.
2. Choose USD under **Currency**.
3. Enter the service with a price of `1200` and save.
4. Press **Issue test invoice** and check the date.
5. Check the rate. The app uses the monthly average that you saved for the month of the work.
6. Press **Review entry**. Under **In the books** you see €1,000.00, because 1,200 ÷ 1.2 = 1,000.
7. Press **Confirm test entry**.

If a customer always pays in the same currency, set the **Usual currency** on the customer's card.

## Record the payment and see the difference

The rate has moved when the customer pays. The $1,200 arrives in your euro account as €960. You expected €1,000, so you lost €40. This is an *exchange loss*. If more arrives, it is an *exchange gain*. The customer has paid in full in both cases.

1. Open the invoice and press **Record receipt**.
2. Enter the date and a reference.
3. The **Gross amount** is `1200` in USD.
4. Under **Amount on the money account**, enter what arrived in euros: `960`.
5. Press **Review entry**.

![The review: Bank 960 and Exchange losses 40 in debit, Outstanding 1,000 in credit](images/currency-receipt.png)

6. Compare the three lines with your bank statement and press **Confirm test entry**.

The invoice now has nothing outstanding, and the €40 is a cost in your [profit and loss statement](reports.md).

If you keep a bank account in dollars, add it under **Finance → Money accounts** with its currency. The app then asks for the rate of the day and not for an amount in euros.

## Value open amounts at the end of a period

You need this only if a foreign invoice or bill is still unpaid, or if you hold foreign money, on the day for which you make a balance sheet. The app then shows what it is worth at the rate of *that* day.

In the example the invoice of $1,200 is still open on 30 November. The rate on that day is 1.25.

1. Open **Finance → Currencies**.
2. Press **Value open amounts**.
3. Enter the **Date**, here 30 November 2026.
4. Choose **Bank rate** and enter `1.25`.
5. Press **Review entry**.

![The review: the invoice was worth 1,000 euros and is now worth 960, with one entry on 30 November and the opposite entry on 1 December](images/currency-valuation.png)

6. Press **Confirm test entry**.

The invoice counts as €960 on 30 November. On the next day the app turns the entry around, and the invoice is back at €1,000. This is intended: the real difference is booked only once, when the customer pays. Foreign bank accounts keep the new value.

If you made a mistake, open the line of the valuation at the bottom of the page and press **Undo revaluation**. This works for the latest one, and only while its period is open.

## What does not work in another currency

- Stock orders, and bills and invoices for goods in stock, are in euros only.
- One document has one currency and one rate. One payment settles documents of one currency.
- Reports are in euros.

## If something does not work

| Message | What to do |
| --- | --- |
| **Add this currency under Currencies first.** | [Switch on the currency](#switch-on-a-currency). |
| **No monthly average of {currency} is saved for {month}. Add it under Currencies.** | Save the average for the month in which the work was done. If the month has not ended, there is no average yet. |
| **Use a rate of this day or of the seven days before it. A monthly average only applies to documents.** | For a payment or a valuation, enter a rate of that day. |
| **Settle the open items and archive the money accounts in this currency first.** | You cannot switch off a currency that is still in use. |
