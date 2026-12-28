# Write a quote and turn it into an order

A quote tells a customer what you will do and what it costs. When the customer says yes, you record the acceptance. Then the app makes an order, and later an invoice, from the same lines. You type the lines only once.

You need at least one [customer](customers-suppliers.md). It also helps to have your [services](items.md) in the app.

No tax adviser has reviewed this function. The app sends nothing to an authority.

## Write a quote

Studio Atlas offers Lindenhof Bakery eight hours of consulting and one workshop day.

1. Open **Sales → Quotes** and press **New quote**.
2. Choose the **Customer**. The app fills in the language.
3. Check the **Date** and enter in **Valid until** how long your offer stands.
4. Under **Add from directory**, choose the service. The app adds a line with its text, unit, price and tax.
5. Enter the quantity under **Qty**, for example `8`.
6. Repeat this for the next service. For work that is not in your list, press **Add line** and type the text and price yourself.
7. If you give a discount on a line, enter it under **Discount**.
8. Check the **Terms**. They come from [your document design](document-setup.md).
9. Compare the total. Then press **Save**.

![A quote for Lindenhof Bakery with two lines and the total](images/quote-draft.png)

The example comes to €1,310.00 net, €248.90 tax and €1,558.90 in total.

Look at the tax on every line. The app proposes one, but it cannot know what you sell. See [how the app chooses the tax](tax-codes.md#how-the-app-chooses-the-tax).

The app saves a draft by itself while you write. If you close the app in the middle, the draft is still there.

As the owner you see the **Net margin** below the lines if your services have a cost. The customer never sees it.

## Send the quote to your customer

The app does not send e-mails. You create a PDF and send it yourself.

1. Open the quote and press **Create PDF**.
2. Wait until it appears under **PDF history**.
3. Press **Preview** to look at it.
4. Press **Save & open folder**. Then attach the file to your e-mail.

Every PDF stays in the history exactly as it was. So you can always see what the customer received.

## Change a quote

Open the quote, press **Edit**, change it and press **Save**. Then create a new PDF, because the old one still shows the old text.

You can change a quote as often as you like until you record its acceptance.

If the price in your list has changed, the app asks you to **Choose a rate** for the line. Press **Keep as manual** for the old price or **Use catalogue rate** for the new one.

## Record that the customer said yes

1. Open the quote.
2. Under **Offer version**, choose what the customer accepted. This is **Current offer** or an older PDF.
3. Enter the date.
4. Enter an **Acceptance reference**. Write down how the customer agreed, for example `E-mail of 28 December`.
5. Press **Record acceptance**.

![An open quote with the date and the reference of the acceptance](images/quote-accept.png)

From now on you cannot edit the quote. It is the proof of what you agreed. If something changes later, press **Duplicate** and write a new one.

If the customer accepted an older version, the app tells you: *This version has been superseded and cannot be accepted.* Press **Copy for reconfirmation**. You get a new quote with the old content. Send it to the customer once more and record the acceptance there.

## Turn the quote into an order

1. Open the accepted quote and press **Create order**. The order has the same lines and shows which quote it comes from.
2. When the work is done, open the order and press **Draft invoice**.

You find all orders under **Sales → Orders**. Continue with [Write and correct a test invoice](invoices.md).

## Use a quote again

- For a similar quote, open the old one and press **Duplicate**. The copy has a new number and today's date.
- For text that you need often, open a quote, enter a **Template name** and press **Save as template**. Next time, choose **Use template** in the list of quotes.

## If the customer says no

There is no step for this. Leave the quote as it is. It has no effect on your books. To find open quotes later, look for quotes without the word *Accepted* in the list.

## If something goes wrong

| You see | What to do |
| --- | --- |
| No customer to choose | Add the customer first. If the customer exists, it may be archived. |
| *Unit … is unsupported. Choose one of these codes* | Enter a unit code such as `HUR` for hours. See [the usual units](items.md#add-a-service). |
| *Enter the customer PO before accepting the quote* | Your [workflow](document-setup.md#decide-which-steps-a-document-must-go-through) asks for the customer's order number. Edit the quote and fill it in. |
| **Edit** is missing | The quote is accepted. Press **Duplicate**. |
