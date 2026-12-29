# Keep employee records

Here you keep what you need to prepare the wages: who works for you, the hours, the leave days and the travel receipts. At the end of the month you save a file for the person or company that calculates your payroll.

*The app does not calculate wages, taxes or social insurance.* It does not pay anybody and does not write payslips. No tax adviser has reviewed this function. The app sends nothing to an authority.

Only the owner sees these pages. What you enter here is personal data of your employees, and [the files on your computer are not encrypted](where-data-lives.md#protect-your-computer). Enter only what you need. The example uses the invented name `Ada Test`.

If you do not see **People** in the menu, [show the module](find-your-way.md#show-only-what-you-need).

In every form you press **Preview**, check what you see, and press **Confirm**.

## Add an employee

1. Open **People → Employees** and press **Add employee**.
2. Enter the **Start date**, the first working day.
3. Enter the **Payroll ID**. This is the number that your payroll office uses for the person, for example `E-1`. You cannot change it later.
4. Enter the **Name** and the **Working pattern**, for example `Mon-Fri, 40 h`. This is only a note.
5. Enter under **Opening leave days** how many days of leave the person still has.
6. Confirm.

When somebody leaves, press **End employment** and enter the last working day. Do this before you prepare the payroll of that month. The records of the person stay.

## Record working time

1. Open **People → Time register** and press **Record time**.
2. Choose the date and the employee.
3. Write in **Work reference** what the person did.
4. Choose the customer, or **Overhead** for work inside your business.
5. Enter the **Paid hours**, which you pay to the employee, and the **Billable hours**, which the customer pays to you. For eight hours of which six are for the customer, enter `8` and `6`.
6. Confirm.

If you use projects, it is easier to [log the time in the project](projects.md#write-down-your-hours). It is the same list.

If you see **Possible duplicate hours**, there is already an entry with the same day and the same hours. If it really is a second piece of work, tick **I checked these are separate sessions**.

A wrong entry is not deleted. Press **Void time entry**, enter the reason, and record the time again.

To bill one entry, press **Invoice hours** and enter the price for an hour. Check the tax. The app issues the test invoice at once, without a draft. Several entries are easier to bill [from a project](projects.md#bill-the-work).

## Record leave and other absence

1. Open **People → Leave & absence** and press **Record absence**.
2. Choose the date and the employee. One entry is one full day, so you need five entries for a week.
3. Choose **Leave day**, or **Other absence** for example for an illness. Do not write down the reason of an illness anywhere.
4. Confirm.

A leave day lowers **Leave days left**. To add the days of a new year, press **Adjust allowance**.

*Overlapping absence or working time* means that the person already has hours or an absence on this day.

## Pay back travel expenses

An employee paid something for you with private money.

1. Open **People → Travel expenses** and press **Add receipt**.
2. Choose the date and the employee.
3. Enter the amount and a **Private reference**, for example `Taxi 14`.
4. Choose the file with the receipt under **Original receipt**, and confirm.
5. Pay the employee at your bank. Then press **Record bank payment** next to the receipt and confirm.

Later you [match this payment](bank.md#match-the-rows) with your bank statement.

## Prepare the month for payroll

Do this when the month is over and all hours, absences and departures are recorded.

1. Open **People → Payroll handoff** and choose the month under **Pay month**.
2. Press **Review payroll input**.
3. Compare the hours and the absences of each person.
4. Press **Confirm**.

![The review of one month with the hours and the absences of one employee](images/payroll-review.png)

*After this you cannot change time or absence of this month any more.* The app lets you do it on any day, so check that the month is really over.

5. Under **Approved input**, save the file as CSV or Excel.
6. Give the file to your payroll office yourself. It is not protected, so do not leave it in a shared folder.

## Enter the result of the payroll

Your payroll office tells you three amounts for the month: the total cost, what the employees get, and what goes to others, such as taxes and insurance.

1. Write them in a CSV file with exactly these two lines, with your own amounts:

   ```csv
   period,expense,net,other,replaces
   2026-12,500.00,400.00,100.00,
   ```

   The first amount must be the sum of the other two. Leave the comma at the end.
2. Open **People → Payroll handoff** and press **Import payroll result**.
3. Choose the file, press **Preview** and compare the amounts.
4. Press **Confirm**.
5. When you have paid at your bank, press **Record bank payment**, once for **Net pay** and once for **Other payable**.

If the result was wrong, import a second file with the correct amounts. Write the number of the first entry, for example `TEST-H-9`, after the last comma.
