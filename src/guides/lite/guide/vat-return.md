# Read the figures for the VAT return

Most businesses that charge VAT report it to the tax office during the year. The German form is called advance VAT return (Umsatzsteuer-Voranmeldung, UStVA). The app adds up your test entries by line of that form. It does not fill in or send the form. Your adviser can say whether you need the return, and whether monthly or quarterly.

No tax adviser has reviewed this function. The app sends nothing to an authority.

## Show the figures

You need [tax codes](tax-codes.md) on your invoices and bills. The app uses them to find the right line.

1. Open **Finance → Reports → Returns and DATEV**.
2. Press **VAT return figures**.
3. Under **Period**, choose **Month** or **Quarter**.
4. Press **Previous** or **Next** until the dates are right.
5. Press a text under **Meaning** to see the **Documents** behind it. Press a number to open the document.

![Figures of one quarter with form line, key, base and tax, and the amount payable below](images/vat-return.png)

- **Line** and **Key** are the numbers on the official form. The key is called Kennzahl in German.
- **Base (€)** is the amount without tax, in whole euros. The form asks for it that way. The small number below is the exact amount in your books.
- **Payable**, key 83, is what you would owe in this period. If you would get money back, the line says **Refundable**.
- **Balance as posted** appears if the exact amount in your books is different. Here the tax is worked out from 1,000 instead of 1,000.50.

## Check what is missing

If a table **Not included** appears, the figures are not complete. Press a reason to see the documents.

| Reason | What to do |
| --- | --- |
| **Sales without tax and without a tax code** | The app does not know why there is no tax. Ask your adviser which code fits. |
| **Purchases whose own tax was not calculated** | The tax code has no rate for the tax that you owe yourself. See [Set up tax codes](tax-codes.md). |
| **Imports: import VAT is not recorded** | Record the customs notice with the [bill](bills.md). |
| **Payments for opening invoices: the tax in them is unknown** | Your adviser has to split these payments. |

## What the figures contain

For your adviser. The app uses the lines of the forms for 2026 and 2027. For any other year it shows a warning.

| Line | Key | Content |
| --- | --- | --- |
| 13, 14, 15 | 81, 86, 87 | Sales at 19%, 7% and 0% |
| 16 | 35 / 36 | Sales at other rates, base and tax |
| 19, 22, 23 | 41, 43, 48 | Goods sold to EU businesses, exports, exempt sales |
| 25, 26, 28 | 89, 93, 95 / 98 | Goods bought in the EU at 19%, 7% and other rates |
| 30 | 46 / 47 | Services bought from EU businesses |
| 32 | 84 / 85 | Other purchases where the buyer owes the tax (§ 13b UStG) |
| 33, 34, 35 | 42, 60, 21 | Triangular transactions, sales where the customer owes the tax, services to EU businesses |
| 36 | 45 | Other sales not taxable in Germany, including one-stop-shop sales |
| 38 to 41 | 66, 61, 62, 67 | Input tax: bills, goods from the EU, import VAT, § 13b UStG |

- *Period:* sales and bills count on the document date. If sales tax is [due when customers pay](tax-codes.md), it counts on the day of the payment.
- *Credits* count in their own period, not in the period of the invoice.
- *Rounding:* cents of a base are cut off. The tax for 19% and 7% is worked out from the cut base.
- *Small business (§ 19 UStG):* if the exemption is on, exempt sales are left out. Only tax that you owe on purchases remains.
- *Left out:* the keys 39, 44, 49, 50 / 37, 63 to 65, 69, 73, 74, 76, 77, 80, 91, 94 / 96 and 500. This includes the special advance payment and corrections of input tax from earlier years.

*Files:* The buttons CSV and XLSX save the figures with the documents behind them, one row for each. The headings are in English. The column `status` says `draft`. There is no file for ELSTER.

## Compare the figures with the books

1. Open **Finance → Reports → VAT report** and choose the same period.
2. Look at **Comparison with the ledger**. It should say **The report matches the tax accounts.**
3. Compare **Payable** there with **Balance as posted** on the page with the figures. If that line is not there, compare the two amounts under **Payable**.

If something is different, look at **Not included** first. A difference is a question for your adviser. Do not book an adjustment to make it disappear.

## Hand the figures to your adviser

Give the period, the figures and the list of documents that are not included. Say that the figures are an unreviewed draft. Ask the adviser to check:

- whether each tax code belongs to the right key, above all key 87 for sales at 0% and keys 84 and 46 for tax that you owe yourself
- whether bills and credits are in the right period
- whether the part of the input tax that you deduct is right

## Known limits

- The app does not check whether a tax code fits the sale. A wrong code gives a wrong line.
- It does not know what you have already reported. If you change a period later, it does not make a corrected return.
- It does not remind you of a filing date.
