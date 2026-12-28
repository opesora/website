# Prepare the cash-basis statement (EÜR)

The cash-basis statement (Einnahmenüberschussrechnung, EÜR) works out the profit of a year from money received and money paid. Many sole traders and freelancers in Germany use it instead of a balance sheet. An unpaid invoice does not count yet. Ask your adviser whether you may use it.

No tax adviser has reviewed this function. The app sends nothing to an authority.

## Choose the cash basis

Do this before you post anything. Only the owner can do it.

1. Open **Settings → Corporate design**. Enter the **Legal form** of a sole trader or freelancer, for example `Freiberuflerin`. Press **Save**.
2. Open **Settings → Chart of accounts** and go to **Profit method**.
3. Press **Change profit method** and check the year.
4. Press **Review change** and then **Save change**.

The method starts on 1 January. You cannot change it for a year in which something is already posted. The reports then show **Cash basis (EÜR)** instead of the balance sheet and the profit and loss account.

## Record private money and VAT payments

Payments of invoices and bills count by themselves. Two kinds of payment need their own entry:

1. Open **Finance → Money accounts** and press **Private or tax office payment**.
2. Choose the **Purpose**: **Private withdrawal**, **Private contribution**, **VAT paid to the tax office** or **VAT refunded by the tax office**.
3. Enter the amount, the date and a reference.
4. Press **Review entry** and then **Confirm test entry**.

## Check the statement

1. Open **Finance → Reports → Cash basis (EÜR)** and choose the **Year**.
2. If there is a part **Not on the form yet**, choose a line for each amount. Until then these amounts are missing from the profit. Travel costs and opening items always start here.
3. Press the name of a line to see the payments behind it.
4. Look at **Payments around New Year**. The screen explains the ten-day rule. Tick a payment only if your adviser agrees.
5. If the app says that depreciation is missing, post it in the [asset list](fixed-assets.md).
6. Press **Enter an amount by hand** for something that the books do not hold, such as a home office. Write where the amount comes from.

![Statement with income, VAT received, depreciation entered by hand, VAT paid, profit and a private withdrawal](images/cash-basis.png)

In this example a customer paid €595.00 of an invoice of €1,190.00. The statement counts €500.00 income and €95.00 VAT. The rest counts when it is paid. The private withdrawal does not change the profit.

You can change the line for a whole group of costs under **Categories and lines**.

## Save the statement

Press the button CSV, XLSX or PDF at the top. There is no file for ELSTER. The screen says that you or your tax adviser type the figures into ELSTER.

The files have the name `Opesora`. Rename them with the business and the year. The PDF carries the note **Unreviewed draft. Not for filing or publication.** The CSV file does not, so tell your adviser.

## What the files contain

For your adviser. The lines follow the official form (Anlage EÜR) for 2026. For another year the screen names the form that it uses.

The PDF has the lines with a code and an amount, without the payments behind them. The CSV and XLSX files have one row for each line, followed by one row for each payment:

| Column | Content |
| --- | --- |
| `form_year` | Year of the form. Empty in the rows of payments. |
| `line`, `code` | Line and code (Kennzahl) of the form |
| `name` | Name of the line, or the category of the payment |
| `date`, `posting` | Day and number of the payment |
| `document`, `reference` | Internal number and reference of the document |
| `EUR` | Amount |
| `manual_EUR`, `note` | Amount entered by hand, and where it comes from |

The most common lines:

| Line | Content |
| --- | --- |
| 12, 15, 16 | Income of a small business, income with VAT, income without VAT |
| 17, 18 | VAT received from customers, VAT refunded by the tax office |
| 19, 39 | Sale of fixed assets, their remaining book value |
| 29, 31, 40, 42, 51, 52, 61 | Goods, staff, rent, utilities, software, office, other costs |
| 32 to 38 | Depreciation, low-value assets and pools |
| 58, 59 | VAT paid to suppliers, VAT paid to the tax office |
| 107, 108 | Private withdrawals and contributions |

- *Included:* payments with a date in the year. A part payment is split between the net amount and VAT.
- *Left out:* unpaid invoices and bills, stock, entries without a payment, the first lines of the form with your personal data, and lines 94 to 106. The screen lists entries that it left out under **Entries that do not count**.
- *Not calculated:* home office, private use of a car, the deductible part of gifts and meals, and special tax relief for investments.

## Compare the statement with the books

1. Take the balance of bank and cash at the end of the year, minus the balance at the start.
2. Take the profit from the statement. Add depreciation and the book value of sold assets. Subtract the price of fixed assets that you paid, and private withdrawals. Add private contributions.
3. Both amounts should be the same if all amounts have a line and nothing was entered by hand.

If they differ, look at card payments that have not reached your bank, **Not on the form yet**, **Entries that do not count**, **Payments around New Year** and amounts entered by hand. Transfers between your own accounts do not matter.

## Hand the statement to your adviser

Give the PDF and the table. Say that it is an unreviewed draft. Ask the adviser to check:

- whether you may use this method
- the line for each category, above all for travel, late fees and sales in other EU countries
- payments around New Year
- depreciation, and each amount entered by hand
- if you used a balance sheet before, the corrections for the change

## Known limits

- Only calendar years. No partnerships and no farms.
- The app does not check whether the law allows you to use the cash basis.
- Opening invoices and bills hold no split between net amount and VAT. Correct the VAT by hand.
- Card payments count on the day the customer pays, not on the day the money reaches your bank.
- Gains and losses on foreign money accounts are listed, but not counted.
- There are no extra forms for assets (Anlage AVEÜR) or for interest.
