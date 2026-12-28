# Prepare the one-stop-shop return

If you sell digital services or send goods to consumers in other EU countries, the VAT can belong to the country of the customer. The one-stop-shop (OSS) reports this VAT for all these countries in one quarterly return. If you have no such customers, you do not need this chapter. Ask your adviser whether your sales belong here and whether you are registered.

No tax adviser has reviewed this function. The app sends nothing to an authority.

## Before you start

You need one [tax code](tax-codes.md) for each country and rate. Under **Settings → Tax codes**, press **Add tax code** and choose:

1. **Treatment**: **One-stop-shop: taxed in another EU country**.
2. **Rate %**: the rate of the customer's country. The app does not know foreign rates. Check the rate with your adviser.
3. **Country of the customer**.
4. **Kind of supply**: **Services** or **Goods sent from Germany**.
5. **Rate type**: **Standard rate** or **Reduced rate**.

Use this code on the test invoice. Give the customer a country in the [directory](customers-suppliers.md).

Try this in a business without number series. After you save [number series](e-invoices.md#prepare-your-own-e-invoices), the app refuses invoices with a foreign rate.

## Look at the €10,000 threshold

1. Open **Finance → Reports → Returns and DATEV**.
2. Press **One-stop-shop**.
3. Press **Previous** or **Next** until the quarter is right.
4. Read the table under **€10,000 threshold**. It shows the counted sales of this year and of the year before.

The app counts sales with a one-stop-shop code, and sales with German tax to customers in other EU countries who have no VAT ID. It does not count a customer without a country. It only compares the total with the amount. Your adviser decides which sales count and which country gets the tax.

Notes below the table point to documents that you should check:

- Sales with German tax to customers in other EU countries.
- One-stop-shop sales to customers with a VAT ID. Sales to businesses do not belong here.
- Documents in a foreign currency. The app uses the rate of the document. The screen says that the return needs the rate of the European Central Bank on the last day of the quarter.

## Save the file

1. Check the table **Sales of the quarter**. Press a country to see the documents.
2. Check **Payable for the quarter**.
3. Press **Save import file**.

For your own check, the buttons CSV and XLSX save a table with the same figures, each document, the threshold and the corrections.

If the quarter has no sales and no corrections, there is no file. The screen then says that a registered business must still submit a nil return in the portal.

## What the file contains

For your adviser. The file is written for the import into the form of the Federal Central Tax Office (BZSt). This import has not been tested.

- *Name:* `OSS_ENTWURF_2026-10-01_2026-12-31.csv`, with the first and last day of the quarter. `ENTWURF` means draft.
- *Format:* text with commas between the columns and a point in amounts. The first line is `#v2.0`. There are no headings.

The first number in a row says what the row is:

| Row | Columns after the number | Example |
| --- | --- | --- |
| 1 | Country with sales or corrections | `1,FR` |
| 2 | Services: country, rate type, rate, amount without tax, tax | `2,FR,STANDARD,20.00,1000.00,200.00` |
| 3 | Goods sent from Germany: the same columns | `3,EL,STANDARD,24.00,250.00,60.00` |
| 6 | Correction: country, year, quarter, tax before, right tax | `6,FR,2026,4,200.00,180.00` |

- *Included:* all sales of the quarter with a one-stop-shop code. The date of the invoice counts, even if German sales tax is due only on payment.
- *Corrections:* a credit for an invoice of an earlier quarter becomes a row 6. It does not change the file of the earlier quarter.
- *Left out:* your name and VAT ID, customer names, document numbers, goods sent from another country, and sales of a branch abroad. Corrections of quarters that are older than three years are marked on the screen but are not in the file.

## Compare the return with the books

1. In [VAT return figures](vat-return.md) for the same quarter, look at key 45. It holds the amounts without tax, together with other sales that are not taxable in Germany. The foreign tax is not in the German return.
2. In **Finance → Reports → VAT report** for the same quarter, compare **Tax for other EU countries**. A credit for an earlier quarter counts there in the quarter of the credit.

## Hand the file to your adviser

Say that the file is an unreviewed draft. Ask the adviser to check:

- each foreign rate, and whether it is the standard or a reduced rate
- whether the customers are consumers, and which country they live in
- the threshold, above all if you also sell outside this app
- documents in a foreign currency

## Known limits

- The app does not remember which return you submitted. It takes the tax of an earlier quarter from its own books.
- A sale with a wrong tax code is not in the table. The app can only find some of them.
- The threshold cannot tell which services count.
