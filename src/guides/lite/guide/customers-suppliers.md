# Keep customers and suppliers

Every quote and invoice needs a customer, and every bill needs a supplier. Enter each of them once. The app then fills in the address, the language and the payment days for you.

The examples in this part come from Studio Atlas, a business created with [sample data](create-business.md#step-2-choose-how-to-begin). It has the customers Lindenhof Bakery, Northlight Studio and Atlas Cycles, and the suppliers Cloudhaus Hosting and Paper & Co. Use invented names like these, not your real customers.

## Add a customer

1. Open **Directory → Customers** and press **New**.
2. Enter a **Code**, for example `C-010`. This is your short name for the customer. You cannot change it later.
3. Enter the **Name**, for example `Muster Beratung`.
4. Choose the **Document language**. New quotes and invoices for this customer start in this language.
5. Open **Address** and fill in the street, postal code, town and country.
6. Open **Terms and references** and enter the **Payment days**, for example `14`. The app uses them for the due date of an invoice.
7. Press **Save**.

![The form of a customer with code, name, document language and address](images/customer-form.png)

You are back in the list. The customer is now there and in the field **Customer** of every new document.

Only the code and the name are required. You can add the rest later. The other sections are:

| Section | What it is for |
| --- | --- |
| **Contacts** | The people you talk to, up to ten. |
| **Tax and registration** | VAT ID, tax number and register number. **Usual tax treatment** fills in the tax code on new lines for this customer. |
| **Bank details** | The bank account of the customer or supplier. |
| **Terms and references** | Payment days, your reference, and what an e-invoice needs. Tick **Private customer (consumer)** for a person who does not buy for a business. |

What you write under **Details** is printed below the address on documents. Do not use it for private notes.

## Add a supplier

Open **Directory → Suppliers**, press **New** and fill in the same form.

If a customer also sells to you, do not enter the name twice:

1. Press **Edit** in the row of the customer.
2. Press **Also add as** Supplier.

Both records now share the name and the address. If you change the address in one of them, it changes in the other. Bank details, payment days and the archive tick stay separate.

## Change a record

1. Open the list and press **Edit** in the row of the customer or supplier.
2. Change what you need and press **Save**.

The change applies to new documents. PDFs that you have already created stay as they are.

At the bottom of the record you see its documents and open items. As the owner you can also open the **Version history** and see what changed.

## Stop using a customer or supplier

You cannot delete a record, because old documents need it. Archive it instead:

1. Press **Edit** in the row of the record.
2. Under **Terms and references**, tick **Archived: hide from new documents**.
3. Press **Save**.

The name disappears from the choices in new documents. Old documents do not change. Remove the tick to use the record again.

## Import a list

Use this if you have your customers in Excel or in another program.

1. Open **Directory → Customers** and press **Import**.
2. Save the sample file (CSV or XLSX) and open it in Excel. It shows the columns that the app knows. Only the code and the name must be filled in.
3. Fill in your rows and save the file.
4. Choose your file in the app. For a CSV file, check that the separator is the one your program uses, a comma or a semicolon.
5. If your headings have other names, choose the matching column for each field.
6. Press **Preview**. The app shows how many rows are new, changed, unchanged or invalid. Nothing is saved yet.
7. If the numbers are right, press **Apply**.

*One wrong row stops the whole file.* The list of errors shows the row, the column and the reason. Correct the file and choose it again.

To change customers who are already in the app, tick **Allow updates by ID** and press **Preview** again. The app finds them by their code.

## Save the list as a file

Press CSV or XLSX above the list. The file contains the rows that you see, so set the search and the filter first. With **Columns** you choose what the list shows, and with **Save filter** you keep a view that you need often.

## If something goes wrong

| You see | What to do |
| --- | --- |
| *Invalid value for field name.* | The name is empty. Enter it. |
| *Check the VAT ID. A German ID is DE followed by nine digits.* | Compare the number with the letter or website of the customer. The app checks only the form of the number, not whether it is real. |
| *Check the IBAN. Its check digits do not match.* | A character is missing or wrong. Enter the IBAN again. |
| *A record code is repeated.* | Another record already has this code. Choose a new one. |
| **Leave this page?** | You have not saved. Press **Stay** and save, or press **Discard changes**. |

## Next step

Add [what you sell](items.md), then [write a quote](quotes.md).
