# Prepare a file for import

Use one Excel file to bring your customers, suppliers, services and open amounts into a new business.

## Fill in the starter file

1. In the [guided setup](create-business.md#step-2-choose-how-to-begin), choose **Fill in one Excel file** and press **Save Excel template**.
2. Fill in the sheets that you need. Keep the headings in the first row.
3. Choose the file in the setup. The app checks everything and shows the result before it creates anything.

| Sheet | You must fill in | You may fill in |
| --- | --- | --- |
| Customers | `code`, `name` | Address, VAT ID, contact, payment days |
| Suppliers | `code`, `name` | The same, and `iban` and `bic` |
| Services | `code`, `name`, `unit`, `price` | Tax rate, cost, category, names in other languages, barcode |
| Opening balances | `account`, `amount` | For open invoices and bills also `party`, `reference` and `due` |

## Enter what is still open

One row on the sheet Opening balances is one amount on the day on which you begin:

- `bank` and `cash`: what is in the account and in the cash box.
- `receivable`: an invoice that a customer has not paid. `party` is the code of the customer, `reference` your old invoice number, `due` the due date.
- `payable`: a supplier bill that you have not paid, with the code of the supplier. A plain amount is enough.
- `equity`: you can leave it out. The app works out the difference.

An open invoice brings only its full amount. The app does not know the VAT in it, so check it when the customer pays.

## Write values so that the app understands them

- *Dates:* year, month, day, for example `2026-12-31`.
- *Codes:* text. A code such as `007` keeps its zeros.
- *Country and language:* two letters, for example `DE` and `de`.
- *Size:* at most 8 MiB and 10,000 rows for each sheet.

## Add a list later

Customers, suppliers and services can also come from a CSV or Excel file at any time. See [Import a list](customers-suppliers.md#import-a-list). Bank statements have [a chapter of their own](bank.md). Past invoices and bookings of another program cannot be imported, only what is still open.
