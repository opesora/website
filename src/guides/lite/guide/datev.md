# Export a DATEV file for your adviser

Many German tax advisers work with DATEV programs. The app can write the entries of a period as a booking batch (EXTF-Buchungsstapel). It is a text file that a DATEV program is meant to import. It is of use only if your adviser asks for it.

No tax adviser has reviewed this function. The app sends nothing to an authority. The file has never been imported into a DATEV program.

## Enter the settings once

Only the owner can do this. Ask your adviser for the adviser number (Beraternummer) and the client number (Mandantennummer). For a trial, use invented numbers.

1. Open **Settings → Tax codes** and go down to **DATEV export**.
2. Press **Set up DATEV**.
3. Enter **Adviser number**, **Client number** and **First month of the fiscal year**.
4. If the app asks for **Digits of a ledger account** and **Chart of accounts**, enter what your adviser says. The app does not ask if you already chose a [chart of accounts](chart.md).
5. Press **Review change** and then **Save change**.

**Adjust accounts** shows the number that the file uses for each account, customer and supplier. You can enter an **Own number**. With a chart of accounts, change the ledger accounts in the chart. The section **Posting keys** holds the codes that tell DATEV which tax to calculate (BU-Schlüssel). Change them only if your adviser tells you.

## Save the file

1. Open **Finance → Reports → Returns and DATEV**.
2. Press **DATEV batch**.
3. Choose **Month** or **Quarter** and the right dates.
4. Press **Save DATEV file**.

The table shows the number of rows and the total amount. If the button is grey, some accounts have no DATEV number. The app names them. Enter the numbers under **Adjust accounts** or in your chart.

You can also add the file to the package for your accountant. When you [close a period](month-end.md), choose **Add the DATEV batch to the accountant ZIP**. The package then also has a table of all accounts and keys that the file uses.

## What the file contains

For your adviser.

- *Name:* `EXTF_Buchungsstapel_ENTWURF_2026-10-01_2026-12-31.csv`. `ENTWURF` means draft. The header calls the batch `ENTWURF ungeprueft`, an unreviewed draft.
- *Format:* EXTF, header version 700, category 21, format version 13. Windows-1252, semicolons, decimal commas. The first line holds adviser number, client number, fiscal year, period and chart. The second line holds 125 column names.
- *Period:* all entries with a date in the period. If the period crosses a fiscal year, there is one file for each year.

These columns are filled. The others stay empty.

| Column | Content |
| --- | --- |
| Umsatz, Soll/Haben | Amount, and `S` (debit) or `H` (credit) |
| WKZ, Kurs, Basis-Umsatz | Currency. For foreign currency also the rate and the amount in euros. |
| Konto, Gegenkonto | Account and opposite account, without automatic tax |
| BU-Schlüssel | Posting key |
| Belegdatum | Document date as day and month |
| Belegfeld 1 | Your number on sales, the supplier's reference on bills |
| Buchungstext | Text, at most 60 characters |
| EU-Land u. UStID | VAT ID of the customer for EU sales |
| Festschreibung | `0`, not locked |

How the entries become rows, with numbers of SKR03:

| Entry | Row |
| --- | --- |
| Invoice or credit | Customer against the income account, one row with tax for each rate. DATEV takes 19% and 7% from the account. |
| Supplier bill | Supplier against the cost account, with key 9 (19%) or 8 (7%) |
| Purchase where you owe the tax | Net amount with key 94, 506, 19 or 18 |
| Payment | Bank or cash against the customer or supplier |
| One-stop-shop sale | Two rows: net amount and foreign tax |
| Opening balance | Against 9000, open items against 9008 and 9009 |

If DATEV would work out a different tax than the app posted, there are two rows, one for the net amount and one for the tax. Customers start at 10001 and suppliers at 70001. These numbers get longer if your accounts have more than four digits.

*Left out:* year-end entries, the pictures and PDFs of your documents, the names and addresses of customers and suppliers as master data, and the date of the service (Leistungsdatum). A character that Windows-1252 does not know becomes `?`.

## Compare the file with the books

1. Compare the rows with **Finance → Books → Journal** for the same period. One entry can give several rows.
2. Do not compare the total amount with your sales. It adds up all rows, including payments and opening balances.
3. After a trial import, ask your adviser for the balance of the bank, customers, suppliers and tax accounts. Compare them with **Finance → Reports → Trial balance**.

## Hand the file to your adviser

Say that the file is an unreviewed draft and must go into a test client only. Ask the adviser to check:

- the account numbers and posting keys
- the numbers of customers and suppliers, because names are not in the file
- the rows with two parts, and those with keys 94, 506, 19 and 18
- opening balances. If they are already in DATEV, they would be counted twice.

## Known limits

- The app does not remember which file you handed over. If you export a period twice, the same entries come again.
- The numbers of customers and suppliers follow the order in which they were first used, unless you enter your own.
- A foreign amount is in euros only if its rate is below 1 or if it has three decimals.
- A file holds at most 99,999 rows. Choose a shorter period if there are more.
- The app cannot read a file from DATEV.
