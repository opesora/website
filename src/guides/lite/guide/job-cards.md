# Work with job cards

A job card is for a job where you use one kind of part from your stock and add your labour. It was made for a workshop that repairs vehicles, so it asks for a vehicle. For consulting or other services without parts, use [quotes](quotes.md) or [projects](projects.md).

No tax adviser has reviewed this function. The app sends nothing to an authority.

You need a customer and at least one [stock item](stock.md#add-a-stock-item) with pieces in stock.

## Do a job from start to end

1. Open **Stock → Job cards** and press **New order**.
2. Enter a **Reference**, for example `J-1`. Choose the **Customer** and the part.
3. Enter the registration number under **Vehicle**, the quantity, and the price of one part without tax.
4. Press **Preview** and **Confirm**. Nothing has left your stock yet.
5. When you take the part, press **Issue parts**. Write under **Evidence** what you did, for example `Fitted`. Confirm.
6. When the job is done, press **Complete job**. Enter the **Labour charge** as one amount without tax, for example `80`, and the evidence, for example `Tested`. Confirm.
7. Press **Invoice fulfilled units**. Check the **Tax code**. Confirm.

![A finished job card with one part, the labour charge and the invoice](images/job-card.png)

The invoice contains the part and the labour. Press its number to open it and [record the receipt](invoices.md#record-money-from-the-customer).

**Margin before labour cost** shows what is left after the cost of the part. What your own time costs is not included.

## Limits and corrections

- One job card has one kind of part. If you need two, write a second card or use a normal invoice.
- If you do not need all the parts, press **Cancel remainder** before you complete the job.
- If the price was too high, open the invoice and [write a credit note](invoices.md#write-a-credit-note). The stock does not change.
- You cannot return a part that is already built in.
