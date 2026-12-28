# Set up your documents

Before you create the first PDF, tell the app what to print on it: your name, your address and your logo. The rest of this chapter is optional.

You need to be the owner of the business to change these settings.

## Add your name, address and logo

1. Open **Settings → Corporate design**.
2. Under **Logo**, choose a PNG or JPEG file. You can work without one.
3. Check the **Name** and enter the **Address**.
4. Enter how customers reach you under **Contact**.
5. Enter your tax number or VAT ID under **Registration**, and your invented account under **Bank details**.
6. Under **Terms**, write the sentence that every new quote and invoice starts with, for example `Payable within 14 days.`
7. Press **Preview** PDF and check the result.
8. Press **Save**.

![The page Corporate design with the company details and the layout](images/design.png)

New PDFs use the new design. PDFs that you have already created do not change. If you want the new design on an old quote, create its PDF again.

If a line on the screen says that a draft is saved on this device, the design is not in use yet. Press **Save**.

### Enter the address in separate fields

Open **Business identity** to enter street, postal code, town and legal details one by one. Then the app prints this address instead of the text above. An [e-invoice](e-invoices.md) needs the separate fields.

## Change how a PDF looks

Quotes, orders and invoices each have their own **Layout**.

1. On the same page, choose the document whose layout you want to change.
2. Change the **Accent** colour, the **Header** or the **Footer**, or move the parts of the page under **Section order**.
3. Press **Preview** PDF, then **Save**.

To keep a second look, for example for another language, press **Clone layout** and give it a **Variant name**.

## Add a field for the customer's order number

Many companies ask you to print their own order number. One extra field is ready for this. Its name is *Customer PO* at first.

1. Open **Settings → Quote settings**.
2. Under **Optional quote field**, change the name if you like.
3. Tick **Show on new quote PDFs**.
4. Press **Save field**.

You now find the field on every quote.

## Add a private field

A private field is for you, not for the customer. It is not printed. Only the owner sees it at first. An example is the date of the next visit, which the [list of due visits](due-visits.md) needs.

1. Open **Settings → Quote settings** and find **Private document fields**.
2. Press **New field**.
3. Enter a short **Field ID**, for example `visit`.
4. Choose under **Location** whether the field belongs to the whole document or to each line.
5. Choose the **Field type**, for example **Date**.
6. Enter the name in each language of the app. You can write the same name in every field.
7. Press **Preview field** and then **Save private field**.

You fill in the field on the page of the saved document and press **Save private values** there.

## Decide which steps a document must go through

At first you may write an invoice without a quote, and enter a bill without a purchase order. You can make the rules stricter.

1. Open **Settings → Workflows**.
2. Under **Sales path**, choose **Start with a quote**, **Start with a direct invoice** or **Require a quote**.
3. Do the same under **Purchasing path**. *Start with* only changes which button comes first. *Require* is a rule for everyone in this business.
4. Press **Preview workflow** and read what will change.
5. Press **Apply workflow**.

If you work alone, leave the rules as they are. They help when several people write documents.

## Next step

[Write a quote](quotes.md) and look at your first PDF.
