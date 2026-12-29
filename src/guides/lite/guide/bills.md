# Record supplier bills and expenses

A bill is an invoice that somebody sends to you. When you enter it, the app knows your costs, what you still owe, and when you must pay. The app does not pay anything. You pay at your bank and then record the payment here.

No tax adviser has reviewed this function. The app sends nothing to an authority.

There are two forms:

- **New bill** for a bill that you pay later.
- **Paid expense** for something that you have already paid, for example a train ticket.

## Record a bill

Cloudhaus Hosting charges €100 plus 19% tax for December.

1. Have the bill ready as a file: PDF, PNG or JPEG, up to 16 MiB. The app needs the original. If you have only paper, scan it or take a photo.
2. Open **Purchases → Supplier bills** and press **New bill**.
3. Choose the **Supplier**. If it is new, [add the supplier](customers-suppliers.md#add-a-supplier) first.
4. Enter the bill number of the supplier under **Reference**, for example `CH-2201`.
5. Enter the **Date** that is printed on the bill, and the **Due date**.
6. Choose the **Expense category**, for example **Software**.
7. Write in **Description** what you bought.
8. Enter the amount without tax under **Net**, for example `100`.
9. Choose the **Tax code** that matches the bill. The app proposes the standard rate for a supplier in your country. Take the rate that is printed on the bill.
10. Choose the file under **Original file**.
11. Press **Review entry**.

![The form for a new bill, filled in for Cloudhaus Hosting](images/bill-form.png)

12. Compare the total with the total on the bill, here €119.00. Then press **Confirm test entry**. If it is different, press **Edit** and check the net amount and the tax.

The bill gets a number of its own, such as `BILL-00001`, or `TEST-BILL-00001` in a practice business. It appears in the list. You can open the original from the bill at any time.

The form holds one amount with one tax rate. A bill with two rates does not fit into it. Open **Import VAT and mixed use** only if you import goods or use something partly in private. Ask your adviser about both.

If the supplier sent an e-invoice as an XML file, use **Import e-invoice** below the list. The app fills in the form from the file. See [Read and write e-invoices](e-invoices.md).

## Record something you have already paid

1. Open **Purchases → Supplier bills** and press **Paid expense**.
2. Fill in the form as for a bill. Instead of a due date, choose the **Account** from which you paid: bank or cash.
3. Choose the file with the receipt. The button to continue stays grey without it.
4. Press **Review entry** and then **Confirm test entry**.

The app books the cost and the payment together. You find these entries under **Purchases → Paid expenses**.

An employee who paid with private money belongs under [travel expenses](people.md#pay-back-travel-expenses).

## See what you must pay

Open **Purchases → Supplier balances**. **Payables** is what you owe to all suppliers. **Overdue** is the part that is late. The list shows each open bill with its due date.

To compare with a supplier, choose the supplier above the list and save the **Supplier statement** as CSV or XLSX.

## Record a payment

Pay the bill at your bank first. Then:

1. Open the bill and press **Record payment**.
2. Check the **Date** and enter a **Reference**, for example the text of the transfer.
3. Choose the **Account**.
4. Check the **Gross amount**. It is filled with the open amount.
5. Press **Review entry** and then **Confirm test entry**.

If you pay only a part, enter that amount. The rest stays under **Payables**. If you paid too much, the rest becomes **Supplier credit**. This is money that the supplier owes you.

When the bank statement arrives, [match it with this payment](bank.md#match-the-rows). Do not enter the payment a second time.

## Correct a bill

You cannot change a bill after you have confirmed it. Correct it with another entry.

### The bill is wrong or you get money back

1. Open the bill and press **Credit note**.
2. Enter a **Reference** and the **Reason**.
3. Enter the **Gross amount** that goes away, with tax. For the whole bill of the example, enter `119`.
4. Press **Review entry** and then **Confirm test entry**.

If the whole bill was wrong, enter it again with the right values. You need a different **Reference** and a new file, because the app remembers both. Add a letter to the bill number, for example `CH-2201-B`.

If you have already paid, the amount becomes **Supplier credit**. Press **Refund** when the supplier sends the money back. Press **Apply credit** to use it for another bill of the same supplier.

### The payment is wrong

1. Open the bill and press **Reverse payment**.
2. Choose the payment, enter a **Reference** and confirm as before.
3. Record the payment again with the right values.

Do this before you write a credit note. The app reverses only the newest entry of a bill.

## Save time with bills that repeat

Open a bill that you have entered and find **Bill templates**. Enter a **Template name** and press **Save bill template**. The template keeps the description and the category, not the amount.

## If something goes wrong

| You see | What to do |
| --- | --- |
| *This party reference has already been used for that operation.* | You have probably entered this bill before. Look for it in the list. |
| *This file has already been recorded. Check the original before continuing.* | The same file belongs to another bill. Check whether you chose the right file. |
| **Review entry** is grey | A field is empty, or the original file is missing. |
| You cannot find the supplier | The supplier is archived, or exists only as a customer. |
