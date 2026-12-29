# Write and correct an invoice

In your own business, an invoice gets the next number of your own series, for example `INV-0001`, and you can send it to your customer. In a practice business and in the example business, the number starts with `TEST-INV` and the screen says **Test book · Numbers marked TEST**. *Do not send a `TEST-` invoice to a customer.*

The pictures and steps come from a practice business. In your own business, two buttons have other names: **Issue invoice** and **Confirm entry**.

No tax adviser has reviewed this function. The app sends nothing to an authority.

An invoice goes through two steps. A *draft* is free: you can change it or leave it. When you *issue* it, it gets its number and enters your books. After that you cannot change it, only correct it with another document. Books are kept this way so that nobody can change them unseen.

## Prepare your first real invoice

1. Under **Settings → Corporate design**, enter your name, your address and your tax number or VAT ID. In Germany, also enter contact, phone, email and IBAN there, because the [e-invoice](e-invoices.md) needs them.
2. Open **Settings → Country readiness**. Under **Next number** you see the number that the next invoice gets. You can change the series until the first invoice.
3. Give the customer a full address.
4. Issue one invoice, save the PDF and read every line of it. Ask your adviser whether anything is missing before you send it.

If you find a mistake after you issued it, [cancel the invoice](#cancel-the-whole-invoice). The app never deletes a number or uses it twice.

## Create an invoice draft

There are two ways.

*From an order.* Open the order and press **Draft invoice**. All lines come from the accepted [quote](quotes.md).

*Without a quote.*

1. Open **Sales → Invoices** and press **New invoice**.
2. Choose the **Customer**.
3. Add the lines with **Add from directory** or **Add line**, as in a quote.
4. Check the tax on each line, then press **Save**.

If the app does not let you start without a quote, your [workflow](document-setup.md#decide-which-steps-a-document-must-go-through) requires one.

## Issue the test invoice

1. Open the draft and check every line. This is the last moment to press **Edit**.
2. Press **Issue test invoice**.
3. Check the **Issue date**.
4. Leave **Type of invoice** as it is if the work is done.
5. Enter under **Service completed** the day on which you finished the work.
6. Check the **Due date**. It comes from the payment days of the customer.
7. Enter a **Reference**, for example your job number `JOB-004`.
8. Press **Review entry**.

![The entry before you confirm it: customer, dates, three accounts and the total](images/invoice-review.png)

Now you see what goes into your books. *Debit* and *credit* are the two sides of every booking, and their totals are always equal. In the example the customer owes €1,558.90. Of this, €1,310.00 is your income and €248.90 is tax.

9. If the customer, the dates and the total are right, press **Confirm test entry**. If not, press **Edit**.

The invoice now has its number, for example `TEST-INV-00001`. The app creates the PDF by itself. You find it under **PDF history**.

The dates must follow each other. The issue date cannot be earlier than the date of the draft or of the last invoice, and the due date cannot be earlier than the issue date. Otherwise you see *Check completion, issue and due dates.*

For money that you ask for before you do the work, choose *Advance invoice* under **Type of invoice**. The final invoice then takes it off.

## Note how you delivered the invoice

The app does not send anything. After you have given the PDF to somebody, you can write that down.

1. In **PDF history**, press **Record delivery** below the invoice.
2. Choose the date and how you delivered it, for example by e-mail.
3. Press **Save delivery**.

## Record money from the customer

1. Open the invoice from **Sales → Invoices**.
2. Press **Record receipt**.
3. Check the **Date** and enter a **Reference**, for example the text on your bank statement.
4. Choose the **Account**: bank or cash.
5. Check the **Gross amount**. It is filled with the open amount. *Gross* means with tax.
6. Press **Review entry** and then **Confirm test entry**.

**Outstanding** shows what the customer still owes. When it is zero, the invoice is settled.

![An issued test invoice after a receipt of 1,000 euros, with the open amount and the buttons for corrections](images/invoice-open.png)

### The customer pays only a part

Enter the amount that you received. In the example, Lindenhof Bakery pays €1,000.00 and €558.90 stays open. Record the rest in the same way when it arrives.

### The customer pays too much

Enter the full amount that you received. The part that is too much becomes **Customer credit**. This is money that you owe the customer. Then:

- press **Refund** when you send it back, or
- press **Apply credit** to use it for another open invoice of the same customer.

If one payment is partly cash and partly bank, tick **Split receipt**.

Do not record the same payment again when you [import your bank statement](bank.md). There you only match it.

## Correct a mistake

First decide what is wrong.

| What happened | What to do |
| --- | --- |
| The draft is wrong | Press **Edit**. Nothing is booked yet. |
| The whole invoice is wrong, for example the wrong customer | [Cancel it](#cancel-the-whole-invoice) and issue a new one. |
| The price or quantity is too high, or you give money back | [Write a credit note](#write-a-credit-note). |
| You charged too little | Write a second invoice for the difference. |
| A receipt has the wrong amount or belongs to another invoice | [Reverse the receipt](#reverse-a-receipt). |

You never delete anything. The correction stands next to the mistake, so that everyone can see later what happened.

### Cancel the whole invoice

1. Open the invoice and press **Cancel invoice**.
2. Enter a **Reference** and a **Reason**, for example `Wrong customer`.
3. Press **Review entry** and then **Confirm test entry**.

The app creates a cancellation invoice with its own number and PDF. The old invoice stays in the list with nothing outstanding.

To write it again, press **Reissue as a new draft**. You get a new draft with the same lines. Press **Edit**, correct it, and issue it.

You cannot cancel an invoice that already has a credit note. Credit the rest instead. If the customer has already paid, the money becomes **Customer credit**. Pay it back with **Refund**, or use it for the new invoice with **Apply credit**.

### Write a credit note

A credit note lowers one line of an invoice.

1. Open the invoice and press **Credit note**.
2. Choose the **Source line**.
3. Enter a **Reference** and the **Reason**.
4. Enter the **Gross amount** that you take off, with tax. For €95.00 net and 19% tax, enter `113.05`.
5. Press **Review entry** and then **Confirm test entry**.

The app lowers the tax by the right part and creates a PDF with a number such as `TEST-CN-00001`. Repeat the steps for another line. If the customer has already paid everything, the amount becomes customer credit.

### Reverse a receipt

1. Open the invoice and press **Reverse receipt**.
2. Choose the receipt and enter a **Reference**.
3. Press **Review entry** and then **Confirm test entry**.

The amount is open again. Now record the receipt correctly.

You can reverse only the newest entry of an invoice. If you wrote a credit note after the receipt, the button **Reverse receipt** is no longer there.

## Next step

- [See who owes you money](reminders.md).
- [Match the payment with your bank statement](bank.md).
