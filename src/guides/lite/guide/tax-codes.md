# Set up tax codes and read the VAT report

VAT is a tax that you add to your sales and later pay to the tax office. The app also calls it *sales tax*. You may subtract the VAT that suppliers charged you, which is called *input tax*.

A *tax code* tells the app how to treat a line: which rate it has, whether it is free of tax, and which sentence belongs on the document. You need tax codes if you charge VAT or buy with VAT. A business without tax codes types a percentage in every line. The VAT report then puts these lines under **Without tax code**.

No tax adviser has reviewed this function. The app sends nothing to an authority.

## Look at the codes that you have

Open **Settings → Tax codes**. If you chose Germany in the guided setup, the usual German codes are there:

| Code | Use it for |
| --- | --- |
| UST19 | Sales and purchases with 19% VAT |
| UST7 | Sales and purchases with the reduced rate of 7% |
| FREI | Sales that are exempt from VAT |
| RC | Work where the customer owes the VAT and not the seller. This is called *reverse charge*. |
| EU, EU7 | Goods sold to or bought from a business in another EU country |
| EUDL | Services for or from a business in another EU country |
| EXPORT | Goods sent to a country outside the EU |
| AUSLAND | Services that are taxed outside the EU |

The app does not know which code is right for a sale. If you are not sure, ask your adviser before you use anything but the two normal rates.

## Load the starter codes

If the list is empty:

1. Press **Load starter codes**. The set follows the country of your business under **Settings → Corporate design**.
2. Remove the ticks from the codes that you do not need.
3. Enter the missing rates. A business without a country gets general codes, and you enter the normal rate yourself.
4. Press **Review change**, and then **Save change**.

## Add a tax code

1. Press **Add tax code**.
2. Enter a short **Code**.
3. Choose the **Treatment**, for example **Reduced rate**.
4. Enter the **Rate %**.
5. Under **Used for**, choose sales, purchases or both.
6. Enter a **Name**. You will see it when you choose the code.
7. If a sentence must be printed on your documents, enter it under **Note on documents**.
8. Press **Review change**, and then **Save change**.

## Change a rate

Once a document uses a code, its rate stays fixed, so that old documents do not change. For a new rate:

1. Press **Edit** next to the old code and enter its last day under **Valid until**. Save.
2. Add a new code with the new rate and the first day under **Valid from**.

**Archive** removes a code from the lists. Old documents keep it.

## Use a tax code

- On an invoice or a quote, choose the **Tax code** in each line.
- On a supplier bill, choose the **Tax code** in the form. Take the rate that is printed on the bill.

### How the app chooses the tax

For a new line or bill, the app proposes the first of these that it finds:

1. the **Usual tax treatment** of the customer or supplier
2. the tax of the service or product
3. the standard rate, for example UST19 in a German business

There is no proposal, and the tax is 0%, if the customer or supplier is in another country, or usually pays in another currency, and has no usual tax treatment, or if your list has more than one code for the standard rate. If you [do not charge VAT](#use-the-small-business-exemption), your sales always start at 0%.

*Always check the proposal.* If you choose another customer, a tax that you did not change follows the new customer. Saved lines keep their tax.

Here are two entries that you can try in a German business:

1. Issue a test invoice of €1,000 with UST19, dated 10 November 2026. The app adds €190. The customer owes €1,190. See [Write and correct a test invoice](invoices.md).
2. Record a supplier bill of €100 with UST19, dated 12 November 2026. The tax is €19, and you owe €119. See [Record supplier bills and expenses](bills.md).

## Read the VAT report

The report adds up a month, a quarter or a year.

1. Open **Finance → Reports → VAT report**.
2. Under **Period**, choose **Quarter**.
3. Press **Previous** or **Next** until you see the right dates.

![The VAT report of the quarter: 190 output tax, 19 input tax, 171 payable, and no difference from the ledger](images/vat-report.png)

| Line | In the example | Meaning |
| --- | --- | --- |
| **Total output tax** | €190 | VAT on your sales |
| **Total input tax** | €19 | VAT that suppliers charged you |
| **Payable** | €171 | What is left: €190 − €19 |

If the input tax is larger, the last line is called **Refundable**.

Press a tax code to see the documents behind the amount. The buttons CSV and XLSX save the report as a file.

At the bottom, the app compares the report with your books. You should see **The report matches the tax accounts.** If you see a difference instead, find the reason before you use the figures, or ask your accountant.

This is not a tax return. For Germany, [Read the figures for the VAT return](vat-return.md) shows the same amounts by line of the official form.

## Use the small-business exemption

Some small businesses do not charge VAT. In Germany this is called *Kleinunternehmer*. Your adviser or the tax office can tell you whether it applies to you. The app does not check it, and it does not watch your sales limit.

1. On the page **Tax codes**, press **Switch exemption on**.
2. Check the sentence for your documents under **Notice on documents**.
3. Press **Review change**, and then **Save change**.

From now on, new sales documents have 0% VAT and show the notice. VAT on your purchases is no longer subtracted. It becomes part of the cost: a bill of €100 plus €19 VAT costs you €119.

**Switch exemption off** goes back. Documents that already exist do not change.

## Change when VAT on sales is due

This part appears only for a business in Germany. Normally you owe the VAT when you issue the invoice, even if the customer has not paid. Some businesses may wait until customers pay. This needs approval of the tax office.

1. Under **When sales tax is due**, press **Change due date of tax**.
2. Choose **When customers pay**.
3. Enter the first day under **For supplies from**. It must be the first day of a month.
4. Press **Review change**, and then **Save change**.

The VAT report then shows the tax in the period of the payment. **Sales tax not due yet, at period end** shows what is still waiting.

## Subtract only a part of the input tax

This part also appears only for a business in Germany. You need it only if some of your sales are exempt from VAT and others are not. You may then subtract only a part of the VAT on costs that serve both. Ask your adviser for the percentage.

Under **Mixed use of purchases**, press **Set usual share** and enter the percentage. New bills propose it, and you can change it on each bill.

## If something does not work

| Message | What to do |
| --- | --- |
| **Tax code {code} is not valid on the document date. Choose another code or change the date.** | Look at **Valid from** and **Valid until** of the code. |
| **Documents use tax code {code}. End it by date and add a new code.** | Follow [Change a rate](#change-a-rate). |
| **The small-business exemption is on. Use 0 percent on sales documents.** | Set the rate to 0, or switch the exemption off. |
| **Start on the first day of a month. No invoice for supplies from that day on may exist yet.** | Choose a later month. |
