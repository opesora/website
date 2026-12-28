# See who owes you money and send a reminder

This chapter shows you which invoices are open, which are late, and how to prepare a reminder letter. The app writes the letter as a PDF. It does not send it.

No tax adviser has reviewed this function. The app sends nothing to an authority. Nobody has checked the letters or the interest legally.

## See what is open

Open **Sales → Customer balances**. At the top you see four amounts:

| Amount | Meaning |
| --- | --- |
| **Outstanding** | What all customers together still owe you. |
| **Overdue** | The part of it whose due date has passed. |
| **Customer credit** | What you owe to customers, for example after a payment that was too high. |
| **Cash and bank** | What you have, according to your books. |

Below, **Days overdue** shows how late the money is. The older a debt is, the sooner you should call.

The list shows every open invoice. Choose one customer or only the overdue invoices in the two fields above the list. Press a document number to open it. A number that starts with `OPEN` is not an invoice from the app. It is an old amount that you entered when you created the business. In the sample data this is `OPEN-3`, €570.00 from Lindenhof Bakery.

Before you write to a customer, check that the money has not arrived. [Import your bank statement](bank.md) first, or look at your account.

## Prepare the app for reminders

You do this once. Only the owner can do it.

1. Open **Sales → Customer balances** and press **Payment reminders**.
2. Press **Reminder schedule**.
3. For each of the three levels, check how many days after the due date it comes and how many days the customer then has to pay. The app suggests 7, 21 and 35 days.
4. For a business in Germany, choose on which levels you claim interest and the flat fee for late payment. If you are not sure, remove the ticks.
5. Press **Save**.

Interest also needs the official base rate. Enter it under **Base rate in %** and press **Save base rate**. The app does not download it. For a friendly reminder without interest you do not need it.

## Write a reminder

1. Open **Sales → Customer balances** and press **Payment reminders**. You see the overdue invoices, sorted by customer.
2. Tick the invoices that belong in the letter.
3. Press **Prepare reminder**.
4. Check the level, the amount and the new date. The app chooses the level from your schedule.
5. Press **Produce reminder**.

![The list of overdue invoices with one invoice ticked and the button Prepare reminder](images/reminder-choose.png)

The letter gets a number such as `TEST-M-00001` and appears under **Reminders produced**. Press **Preview** to read it.

6. After you have given the letter to the customer, press **Record handover**, enter the date and press **Save handover**.

Do not forget this step. As long as you see *Produced, not handed over*, the app does not count the letter as sent.

If the customer does not pay, repeat the steps later. The app then suggests the next level.

## Leave an invoice out

Perhaps a customer has a complaint, or you agreed on a later date. Then press **Hold** next to the invoice, or **Hold for this customer** for all of them. Enter the reason and press **Save hold**. They no longer get reminders. Press **Release hold** to continue.

## Charge interest and fees

This works only for a business in Germany. When a letter with interest or a flat fee has been handed over, press **Post interest and fees** to add the claim to your books. If you decide not to ask for it, press **Waive**.

## Give a customer a statement

A statement is a list of everything that is open for one customer. Choose the customer above the list, then press CSV or XLSX next to **Customer statement**. The app saves a file that you can attach to an e-mail.

## If something is not there

| You see | Why |
| --- | --- |
| *Save a reminder schedule before you produce the first letter.* | Do [the steps for the schedule](#prepare-the-app-for-reminders) once. |
| **Prepare reminder** is grey | No invoice is ticked. |
| *Record how the reminder was handed over first.* | You produced a letter for this invoice before. Press **Record handover** next to it. |
| *No overdue invoices.* | Nothing is late. Look at the due dates in the list below. |
