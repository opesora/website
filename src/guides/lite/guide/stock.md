# Buy, store and sell goods

Use this part if you keep goods and want to know how many you have. If you buy something only for one job, you do not need it. A [supplier bill](bills.md) is enough.

It is a simple stock for tests: whole pieces only, one storage place, and one fixed cost for each item. An order has only one item. For three different items you write three orders.

No tax adviser has reviewed this function. The app sends nothing to an authority.

If you do not see **Stock** in the menu, press **More activities**, or [show the module](find-your-way.md#show-only-what-you-need).

## How it works

| Step | Buying | Selling |
| --- | --- | --- |
| 1. You agree | Purchase order | Sales order |
| 2. The goods move | **Receive goods** | **Deliver goods** |
| 3. The paper follows | **Match bill** | **Invoice fulfilled units** |

Only step 2 changes the number of pieces. In every form you press **Preview**, check the result, and press **Confirm**.

## Add a stock item

1. Open **Stock → Stock levels** and press **New item**.
2. Enter a **Reference** of your own, for example `ST-1`.
3. Enter a **Code** and a **Name**, for example `LAMP` and `Desk lamp`.
4. Enter the **Fixed unit cost**. This is what one piece costs you. *You cannot change it later*, and every purchase must have this price.
5. Enter under **Reorder at** the number at which you want to buy again. The list then shows **Reorder**.
6. Press **Preview** and **Confirm**.

The new item has zero pieces. If you already have some, open the item and press **Physical count**. Enter a **Reference**, the number of pieces and the reason.

## Buy goods

1. Open **Stock → Purchase orders** and press **New order**.
2. Enter a **Reference**, choose the **Supplier** and the item, and enter the quantity. Confirm.
3. When the goods arrive, open the order and press **Receive goods**. Enter how many came, and write the number of the delivery note under **Evidence**. Confirm.
4. When the bill arrives, press **Match bill**. Enter the bill number, check the **Tax code**, and choose the bill as **Original file**. Confirm.

![A purchase order: ten lamps ordered, six received and four still to come](images/purchase-order.png)

You can receive the goods in several parts. **Remaining** shows what is still missing. If the rest will never come, press **Cancel remainder**.

Do not enter the same bill again under **Purchases**. The app has already booked it. Press the bill number in the order to [record the payment](bills.md#record-a-payment).

## Sell goods

1. Open **Stock → Sales orders** and press **New order**.
2. Enter a **Reference**, choose the **Customer** and the item, and enter the quantity and the price without tax. Confirm.
3. When you hand over the goods, press **Deliver goods** and enter the evidence, for example `Signed delivery note`. Confirm.
4. Press **Invoice fulfilled units**, check the **Tax code**, and confirm.

The test invoice gets the next number. Press it to open the invoice, print the PDF and [record the receipt](invoices.md#record-money-from-the-customer).

The app proposes a tax in both forms. Check it. See [how the app chooses the tax](tax-codes.md#how-the-app-chooses-the-tax).

## Take goods back

1. Open the order and press **Return goods**.
2. Choose the bill or invoice that belongs to the goods, enter the quantity and the **Reason**, and confirm.

The app changes the stock and writes the credit in one step. Do this only for goods that can be sold again. Do not write a separate credit note for them.

## Count your stock

1. Open **Stock → Stock levels** and press the code of the item.
2. Press **Physical count**, enter a **Reference**, the number that you counted and the **Reason**.
3. Press **Preview**. You see the difference and its value. Press **Confirm**.

## If something goes wrong

| You see | What to do |
| --- | --- |
| *Purchase price differs from fixed stock cost. Use the fixed cost.* | The app cannot buy at another price. Create a new item with a new code for the new price. |
| *Insufficient stock or stock limit exceeded.* | You want to deliver more pieces than you have. Receive the goods first, or count again. |
| *Use chronological dates for this order and physical stock movements.* | The date is earlier than the last movement of this item. Choose a later one. |
| *Select a business and enter a unique stock reference.* | You have used this **Reference** before, or it is empty. |
| No supplier or customer to choose | [Add one](customers-suppliers.md) first. |
