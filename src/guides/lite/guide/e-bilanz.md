# Prepare the E-Bilanz file

The E-Bilanz is the electronic balance sheet that a company sends to the tax office. It holds the annual accounts, sorted into official positions (the *taxonomy*). The app prepares a draft file for a GmbH or a UG. A sole trader on the cash basis uses the [cash-basis statement](cash-basis.md) instead.

No tax adviser has reviewed this function. The app sends nothing to an authority. The file has never been checked with ERiC, the checking software of the tax office.

## Before you start

- The company is a GmbH or a UG, and its fiscal year is the calendar year 2026 or 2027.
- The business has a [chart of accounts](chart.md).
- The books hold the whole fiscal year. The opening balance is on the first day of the year, or on the first day of a new company.
- [Depreciation](fixed-assets.md) is posted, and the [year is closed](year-end.md). You can save a file earlier, but then it says *preliminary*.

## Enter the company data

Only the owner can do this. For a trial, use invented data.

1. Open **Finance → Reports → E-Bilanz** and choose the **Fiscal year**.
2. Press **Enter company data**.
3. Fill in the form. **Tax number, 13 digits** is the long form that ELSTER uses, not the short one with slashes. Its fifth digit is 0.
4. If the company began during this year, enter **Start of the first fiscal year, for a new company**.
5. Ask your adviser about the last box. It says that tax law asks for no other values than your accounts. Without this confirmation there is no file.
6. Press **Review change** and then **Save change**.

## Check the positions

Each account belongs to one position. The app makes a proposal for the accounts of its charts.

1. Read **Before the file can be saved**. If this part is missing, nothing is open.
2. If it names an account that you added yourself, go to **Accounts and positions**. Choose the **Position** and press **Review positions**, then **Save change**.
3. Tick **Only positions with a value** to get a short list.
4. Read the notes at the top. They name amounts that are not certain, for example missing depreciation.

![Positions with a value: receivables, cash, bank, capital and trade payables, each with its account](images/e-bilanz.png)

*NIL* means that the books have no account for this position. That is not the same as 0.00.

## Save the file

1. Leave **Include account balances** ticked. The screen says that they are mandatory for fiscal years that start after 2024.
2. Press **Save XBRL file**.
3. For reading, save the PDF or the table too. The buttons are next to it.

You can also add the file to the package for your accountant. After you [close the year](year-end.md), choose **Add the E-Bilanz file to the accountant ZIP of a year-end close**.

## What the file contains

For your adviser.

- *Name:* `E-Bilanz_ENTWURF_2026.xbrl`. `ENTWURF` means draft. The second line of the file says `UNGEPRUEFTER ENTWURF`, an unreviewed draft.
- *Format:* XBRL with the core taxonomy 6.10, for both years. For 2026 the screen says that 6.9 is the regular version and that the finance ministry also accepts 6.10.

| Part | Content |
| --- | --- |
| Company and report (GCD) | Name, legal form, size class, tax number, activity, address, fiscal year, status |
| Balance sheet | All mandatory positions, with an amount or NIL |
| Profit and loss account | By type of cost (Gesamtkostenverfahren) |
| Comparison of business assets (Betriebsvermögensvergleich) | Capital at the end and at the start, money paid in and paid out |
| Fixed asset schedule (Anlagenspiegel) | Cost, additions, disposals, depreciation and book value from the [asset list](fixed-assets.md) |
| Account balances (Kontennachweis) | Number, name and balance of each account below its position |

- *Status:* `endgültig` (final) after the year is closed in the app, `vorläufig` (preliminary) before that. Every file says `erstmalig`, a first report.
- *Accounting standard:* `Einheitsbilanz`, one balance sheet for commercial law and tax law.
- *Left out:* the reconciliation to tax values (Überleitungsrechnung), the appropriation of profit, details of the shareholders, amounts of the year before, notes and the management report.

The table as CSV or XLSX has the columns `position`, `field`, `account`, `name` and `value_EUR`.

## Compare the file with the books

1. Open **Finance → Reports → Balance sheet** for 31 December of the same year. The totals of both sides must be the same as in the E-Bilanz.
2. Compare the profit or loss with **Finance → Reports → Profit and loss**.
3. If you have fixed assets, compare the schedule with [your asset list](fixed-assets.md).

## Hand the file to your adviser

Give the XBRL file together with the PDF. Say that the file is an unreviewed draft and must not be sent. Ask the adviser to check:

- the position of each account, above all your own accounts and positions marked **catch-all**
- whether one balance sheet is really enough for tax
- whether taxonomy 6.10 is right for 2026
- the fixed asset schedule, and every NIL in it
- the file itself with ERiC or their own software

## Known limits

- No partnerships and sole traders, no other fiscal year than the calendar year, and no special taxonomies for certain industries.
- The app refuses the file if you use accounts that tax law does not allow in a tax balance sheet, such as deferred taxes.
- There is no corrected report for a year that was already sent.
- The schedule stays incomplete if the asset list does not explain the amount in the books.
