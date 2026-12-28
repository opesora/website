# Keep records for a tax audit

In a tax audit, the tax office can ask for the data of your books and for a description of how you work. The app has four tools for this. They help you to prepare. They do not make your records correct, and nobody has certified them. Only your adviser or the auditor can judge that.

No tax adviser has reviewed this function. The app sends nothing to an authority.

All four tools are under **Finance → Accountant handoff**, behind the buttons at the top. The owner and bookkeepers can use them.

| Button | What you get |
| --- | --- |
| **Tax audit export** | A ZIP file with your books as tables |
| **Procedure documentation** | A document that describes how you keep records |
| **Retention** | A list of how long each year must be kept |
| **Integrity check** | A check whether stored records were changed |

## Save the audit export

German law calls this handing over data (Datenüberlassung). The auditor reads it with their own software, often IDEA. This export has never been loaded into IDEA.

1. Press **Tax audit export**.
2. Tick the **Fiscal years**.
3. Press **Check export**. The app builds the export, reads it again and compares it with the books.
4. Read the 14 checks. Each one should say **Matches**.
5. Press **Save audit export**.

![The 14 checks of the export with their result](images/tax-audit-export.png)

Three checks can say **Differences** and you can still save: open items, tax lines and references. Find the reason before you hand over anything. If another check fails, the app does not save the export. [Report the problem](problem-reports.md).

The ZIP is not encrypted. It holds names, amounts and documents. Agree with your adviser and the auditor what to hand over, and how.

### What the export contains

For your adviser. The name is `Datenueberlassung-2026.zip`.

| File | Content |
| --- | --- |
| `index.xml`, `gdpdu-01-09-2004.dtd` | Description of all tables and columns |
| `Konten.csv` | Accounts with opening balance, movements and closing balance for each year |
| `Journal.csv` | Each line of each entry, with document date, time of entry, number, account, amount, tax code and user |
| `Geschaeftspartner.csv` | Customers and suppliers |
| `OffenePosten.csv` | Unpaid items at the end of each year |
| `Belege.csv`, `Belegpositionen.csv` | Invoices, bills and credits, and their lines |
| `Steuerzeilen.csv`, `Steuerschluessel.csv` | Tax for each document, and the tax codes |
| `Geldbewegungen.csv`, `Kontoauszuege.csv`, `Kassenzaehlungen.csv` | Money movements, bank statement rows and cash counts |
| `Festschreibungen.csv` | Closed periods |
| `Stammdatenaenderungen.csv` | Changes of settings, customers and items, with the old and new value |
| `Originale.csv` and the files it names | Stored invoices, e-invoices and supplier documents |
| `manifest.json`, `hinweise.txt` | Checksums of all files, and notes for the reader in German. `test_book` says that the book holds test documents only. `index.xml` says the same in German. |

- *Format:* CSV in UTF-8 with semicolons, texts in quotation marks, decimal commas, dates as `28.12.2026`. The first line holds the headings, in German. Debit is positive, credit is negative.
- *Time:* the fiscal year is the calendar year. The time of entry is in UTC, which is one or two hours behind German time.
- *Account numbers:* without a [chart of accounts](chart.md), the tables show internal names such as `bank` instead of numbers.
- *Left out:* drafts, quotes, orders, employee data, payroll details and everything that is not in the app.
- A semicolon, a quotation mark or a control character in a text is replaced. `manifest.json` lists each place.

*Compare it with the books:* the closing balances in `Konten.csv` must be the same as in **Finance → Reports → Trial balance** at the end of the year.

## Write the procedure documentation

The procedure documentation (Verfahrensdokumentation) describes how documents arrive, who records them, and how data is protected. The app fills in what it knows: users, backups, closed periods, number series, tax codes and app versions. You write the rest.

1. Press **Procedure documentation**.
2. Answer the questions under **Parts you complete**. Write what you really do.
3. Press **Update document** and read the result.
4. Press **Save as version**. The button also shows the number.
5. Next to the version, save the document as PDF or Word file, in German or English.

A part without an answer stays marked as open in the document. You cannot change a saved version. If your work changes, save a new one.

*What the file contains:* `Verfahrensdokumentation-1.pdf` in German or `Procedure-documentation-1.pdf` in English, with the number of the version. It has six parts: general description, user documentation, technical system, operation, internal controls and versions. There is a line for your signature.

Read it before you give it away. It shows the folder of the data on your computer, and this can include your Windows user name.

*Compare it with your business:* the tables come from the data, but the app cannot check your answers. Ask your adviser whether the text fits your business.

## See how long to keep records

1. Press **Retention**.
2. Read the table. For each **Year** it shows **Books until**, **Vouchers until** and **Letters until**.

The app counts from the end of the year of the last entry: 10 years for books, 8 years for vouchers and invoices, 6 years for business letters. These numbers are on the screen, and no adviser has checked them. The period can last longer, for example during an audit. The app cannot know that. If the status is **Period over, ask your adviser**, do not delete anything before you ask.

The page also shows the **Oldest record** and the **Last verified backup**. A list of years does not keep your data. [Save backups](backup-restore.md) and keep them in another place.

### If you delete a business

If you delete a business whose records must still be kept, the app shows the years and asks for a reason. The name of the business, the reason and the time stay in the list **Deleted businesses** on this computer. The books themselves are gone. Save a backup first.

## Check that nothing was changed

1. Press **Integrity check**.
2. Press **Run the check**. The app reads all entries, stored documents and closed periods again. It changes nothing.
3. Read the result: **No change found** or **The records do not match**.
4. Press **Save report in German** or **Save report in English**.
5. Print the report and sign it.

*What the file contains:* `Integritaetspruefung-2026-12-28.pdf` in German or `Integrity-check-2026-12-28.pdf` in English, with the day of the check. It lists each check with its result, the number of entries and the *last digest*. This is a long number that stands for the whole journal at that moment.

*Compare it with an earlier report:* keep the last digest of each report outside this computer. If somebody replaced all the data with other data, the check alone cannot see it. A digest that you kept elsewhere can help to show it.

If the records do not match, stop working in this business. Do not delete anything. Read [Back up and restore](backup-restore.md) and [report the problem](problem-reports.md).

The check does not say whether your entries are right or complete.

## Hand the files to your adviser

Say that all files are unreviewed drafts from a pilot with test data. Ask the adviser to check:

- whether the export can be read in IDEA, and whether the tables are enough
- whether quotes, orders or payroll records must be added
- whether the procedure documentation fits your business
- the retention periods, and where backups may be kept

## Known limits

- An auditor cannot sign in to the app to look at the books.
- The app has no till with a security module, no archive for emails and no record of scanned paper.
- There is no electronic signature and no time stamp from outside.
- Without a team, every entry has the user `owner`. The app cannot prove who sat at the computer.
- The app cannot stop somebody from deleting its folder in Windows.
