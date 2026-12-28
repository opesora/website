# Prepare the EU sales list

The EU sales list (Zusammenfassende Meldung, ZM) reports sales to businesses in other EU countries, where the customer owes the VAT. Each customer appears with their VAT ID. If you sell only in Germany, or only to consumers, you probably have nothing to list. Ask your adviser whether you must report, and for which period.

No tax adviser has reviewed this function. The app sends nothing to an authority.

## Before you start

- Give each of these customers a **Country** and a **VAT ID** in the [directory](customers-suppliers.md).
- Use a [tax code](tax-codes.md) for EU business on the invoice. The German starter codes are `EU` and `EU7` for goods, `EUDL` for services and `DREIECK` for triangular transactions. An invoice with another code is not in the list.

## Save the list

1. Open **Finance → Reports → Returns and DATEV**.
2. Press **EU sales list**.
3. Choose **Month** or **Quarter** and the right dates. Use the same kind of period all year.
4. Correct everything under **Customers without a usable VAT ID**. If the reason is **Missing**, add the number in the directory and come back. If there was a wrong number on the invoice, the directory does not help. [Correct it in the list](#correct-a-document-in-the-list).
5. Press **Save import file**.

![The list with one Austrian customer, the button Save import file and the form Record this export](images/eu-sales-list.png)

The button is missing or grey as long as a VAT ID is missing or has the wrong format. The app checks only the format. It does not ask an authority whether the number is valid.

## What the file contains

For your adviser. The file is written for the import into the form of the Federal Central Tax Office (BZSt) on ELSTER. This import has not been tested.

- *Name:* `ZM_ENTWURF_2026-10-01_2026-12-31_1.csv`, with the first and last day of the period. `ENTWURF` means draft. The last number counts the files.
- *Format:* text in UTF-8, columns separated by commas. The first line is `#v3.0`, the second line holds the headings.

| Column | Content |
| --- | --- |
| `Umsatzsteuer-Identifikationsnummer (USt-IdNr.)` | VAT ID of the customer without spaces |
| `Summe (Euro)` | Sum of the period in whole euros. Cents are cut off. |
| `Art der Leistung` | `L` goods, `S` services, `D` triangular transaction |

- *Included:* one row per VAT ID and type. Credits reduce the row in the period of the credit.
- *Left out:* rows of 0 euros, names, document numbers, and your own name and VAT ID. The file does not state the period inside, only in its name.
- *Size:* 1,500 rows. A longer list gives several files.

The buttons CSV and XLSX save another file for your own check: every row with the documents behind it, and the customers that the list cannot include. It is not the file for the authority. On the screen, press a VAT ID to see its documents.

## Record what you handed over

The app can find later changes, but only if it knows what you handed over.

1. Go to **Record this export** below the list.
2. Enter the day under **Exported on**.
3. Press **Review change** and then **Save change**.

This saves a note in the app. It sends nothing. The app does not know what was really reported.

## Correct a document in the list

Use this if an invoice has the wrong VAT ID, or if a document belongs to an earlier period.

1. Press the VAT ID in the list, or the customer under **Customers without a usable VAT ID**.
2. Press **Correct in list** next to the document.
3. Enter the right **VAT ID**, or **A day in the period it belongs to**.
4. Press **Review change** and then **Save change**.

The printed invoice stays as it is. If it shows a wrong VAT ID, ask your adviser whether it must be replaced.

## Save a correction file

If something changes after you recorded the export, the table **Changes since the last export** shows the old and the new amount.

1. Press **Save correction file**.
2. After you hand it over, record the export again.

The name of this file starts with `ZM_BERICHTIGUNG_ENTWURF`. It has the same columns, but only the rows that changed, with their full new amount. A row that is gone has the amount 0. The file does not say that it is a correction. The app reminds you to mark this in the ELSTER form.

## Compare the list with the books

Open **VAT return figures** for the same period:

| In the list | In the VAT return figures |
| --- | --- |
| Goods (`L`) | key 41 |
| Services (`S`) | key 21 |
| Triangular transactions (`D`) | key 42 |

Compare the exact amounts, not the whole euros. The list cuts the cents for each customer, the return only once, so a few euros of difference are normal.

## Hand the file to your adviser

Say that the file is an unreviewed draft. Ask the adviser to check the VAT IDs, the period, and which credits belong to an earlier period.

## Known limits

- The list follows the document date.
- You cannot record a month and a quarter that cover the same days.
- Only the owner can correct a document in the list or record an export.
- If the small-business exemption is on, the app does not check whether a list is due.
