# Read and write e-invoices

An e-invoice (E-Rechnung) holds the data of an invoice in a form that a program can read. In Germany there are two common kinds. *XRechnung* is a data file in the format XML. *ZUGFeRD* is a PDF that you can read, with the same data inside. An ordinary PDF is not an e-invoice.

The app can check an e-invoice from a supplier. It can also write one for your own invoice. Ask your adviser when you must send or accept e-invoices.

No tax adviser has reviewed this function. The app sends nothing to an authority. It does not send invoices to customers either.

## Check an e-invoice from a supplier

Add the supplier to the [directory](customers-suppliers.md) first, with the VAT ID. The import never creates a supplier.

1. Open **Purchases** and go to **Supplier bills**.
2. Under **Import e-invoice**, choose the XML or PDF file.
3. Compare seller, buyer, date, lines and total with what you ordered.
4. Read **Validation findings**. An **Error** stops you from posting the bill. A **Warning** does not. **No findings** means that the app found nothing.
5. Check the supplier and choose an **Expense category**.
6. Press **Review entry** and then **Confirm test entry**.

![A received e-invoice with seller, buyer, one line, the VAT breakdown and no findings](images/e-invoice-import.png)

In **VAT breakdown**, the last column shows the tax. `S` means a sale with normal or reduced tax. `C62` is the code for *piece*.

The app keeps the file exactly as you received it. Find it with the [bill](bills.md). Keep the original outside the app as well, so that you never depend on one copy.

If there is an error, do not type the bill in by hand to get around it. Ask the supplier for a corrected file.

### What the app can read

| Accepted | Not accepted |
| --- | --- |
| XRechnung 3.0 as XML, up to 1 MiB | An ordinary PDF or a scan |
| ZUGFeRD or Factur-X as PDF, up to 16 MiB, with the profile EN 16931 or EXTENDED | The profiles MINIMUM and BASIC WL |
| Invoices and credit notes | Corrected invoices of type 384 |
| One tax rate per bill: 19%, 7% or 0% | Several tax rates in one bill. You can read it but not post it. |

The app checks required details, sums and tax. The screen says *core rules checked offline; not a full KoSIT validation*. KoSIT is the public body that publishes the official checking program. The app does not check whether the bill is right, or whether the VAT ID is valid.

## Prepare your own e-invoices

The business must be in Germany. The app writes an e-invoice only if all details are there when you issue the test invoice.

1. Open **Settings → Country readiness** and press **Set number series**.
2. Your own business already has its number series. For a practice business, enter a **Prefix** for **Invoices** and another one for **Credit notes and cancellations**, for example `RE-2026-` and `GS-2026-`, and press **Save**. Its invoices still get `TEST-` numbers.
3. Open **Settings → Corporate design**. Enter address and tax number or VAT ID. Under **Details for e-invoices**, enter contact, phone, email and IBAN. Press **Save**.
4. Go back to **Country readiness**. Complete everything under **Still missing**.
5. In the [directory](customers-suppliers.md), give the customer an address, a country and a contact with an email address. Under **Form of invoice**, choose what the customer wants.

After this, the app checks each invoice before it issues it. If a required detail such as an address is missing, it names the detail and does not issue the invoice. If only a detail for the e-invoice is missing, such as the phone number or the IBAN, it issues the invoice without an e-invoice. In your own business it then refuses the invoice instead and names the detail, because the file cannot be added later. No number is used. For a customer marked as private, the app does not ask for these e-invoice details.

A public customer can have an **E-invoice routing ID (Leitweg-ID)**. Enter it with the customer.

## Save the files of a test invoice

1. [Issue the test invoice](invoices.md) and let the app save its PDF.
2. Open **Sales → Invoices** and find the invoice under **PDF history**.
3. Press **Save e-invoice (XRechnung)** or **Save ZUGFeRD file (PDF)**.
4. The app offers to record a delivery. Press **Cancel** if you only wanted to look at the file.

If the row says **No e-invoice. Missing at issue:**, a detail was missing. You cannot add the file later. Complete the details, [cancel the test invoice](invoices.md) and issue a new one.

## Record how the customer got it

1. Press **Record delivery** next to the invoice.
2. Enter **Delivered on**, **Delivered by** and **Files**. **Recipient (optional)** can hold an email address.
3. Press **Save delivery**.

This is only a note. The app sends nothing and does not know whether the file arrived. Do not send a test invoice to a real customer.

For some customers the app does not offer the PDF alone. It then says **This customer must receive an e-invoice, so a PDF alone is not offered.** This follows rules that no adviser has checked.

## What the files contain

For your adviser.

| | XRechnung | ZUGFeRD |
| --- | --- | --- |
| Name | `TEST-INV-00001.xml` | `TEST-INV-00001.pdf` |
| Format | XRechnung 3.0 in the syntax UBL | The PDF of the invoice with the attachment `factur-x.xml`, profile EN 16931. For a customer with a routing ID, the attachment is `xrechnung.xml`. |

Both hold the same data:

- number, date, due date, and the type: 380 for an invoice, 381 for a credit note or cancellation
- only in a practice business: the note `TEST ONLY. Keine echte Rechnung. Keine Zahlung.` (no real invoice, no payment)
- the reference that you entered when you issued the invoice, or the routing ID
- name, address, tax ID and contact of the seller, and name, address and email of the buyer
- lines with quantity, unit, price and tax rate
- net amount, tax for each rate, total, IBAN and date of delivery

*Left out:* your logo and your layout.

The makers checked 39 invented sample invoices with the KoSIT program in December 2026. That says something about the form of the files. It does not say that the tax or the text of an invoice is right.

## Compare the file with the invoice

Under **Import e-invoice**, choose your own XML file. The app shows its content. Compare number, dates, tax and total with the PDF. Do not post it as a bill. Tax is rounded for each line, so it can differ by a few cents from the tax on the sum.

## Hand the files to your adviser

Say that nobody has reviewed these files. Ask the adviser to check the tax notes on sales without tax, the type of credit notes, and how you have to keep received e-invoices.

## Known limits

- One-stop-shop sales are refused once number series are saved.
- Sales outside the scope of tax get no e-invoice.
- For goods sent to another EU country, the delivery address needs a postcode and a city. Otherwise there is no e-invoice.
- The package for the accountant does not contain the XRechnung of your own invoices.
