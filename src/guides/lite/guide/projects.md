# Plan projects, tasks and time

A project keeps everything about one job in one place: the tasks, the hours, the costs and the invoices. It shows you which work you have not billed yet.

You do not see **Projects** in the menu? It is a module. [Show it in the menu](find-your-way.md#show-only-what-you-need) first.

## Create a project

Studio Atlas builds a new website for Lindenhof Bakery.

1. Open **Projects → Projects** and press **New project**.
2. Enter a **Code**, for example `WEB`, and a **Name**, for example `New website`. You cannot change the code later.
3. Choose the **Customer**. For work inside your own business, leave it at **Internal project**.
4. Set the **Status** to **Active**.
5. Enter the **Budget hours**, for example `40`. This is the time that you plan to spend.
6. Under **Billing**, choose **Time and materials** if the customer pays for each hour, or **Fixed price** if you agreed on one price.
7. Enter the **Net rate · EUR/h**, for example `95`.
8. Press **Save**.

The page of the project opens. All figures are still zero.

![The page of a project with the planned, logged and unbilled hours and the budget](images/project.png)

## Plan the tasks

1. Press **Add task**.
2. Enter the **Task title**, for example `Design`.
3. If you like, add the **Assignee**, the date under **Due** and the **Estimated hours**.
4. Press **Save**.

Change between **List** and **Board**. On the board, drag a task to **In progress** or **Done**, or use its arrow button.

Under **Projects → My tasks** you see the open tasks of all projects, sorted by date.

## Write down your hours

Time always belongs to a person. If you work alone and have nobody under [People](people.md), the button is called **Log my own time**. Enter your name once.

1. On the page of the project, press **Log time**.
2. Check the **Date** and the **Employee**.
3. Write in **Work reference** what was done, for example `Design draft`.
4. Choose the **Task**.
5. Enter the **Hours**. If the customer does not pay for all of them, enter a smaller number under **Billable hours**.
6. Press **Save**.

The hours appear under **Not billed**, and **Budget hours used** shows how much of your plan is gone.

*This payroll input has been frozen* means that the month of this date is already closed under [People](people.md#prepare-the-month-for-payroll). Choose another date.

## Collect costs

A new bill or a [paid expense](bills.md) has a field **Project** when projects are switched on. Choose the project there. The cost then counts for the project, and you can charge it to the customer.

## Bill the work

1. On the page of the project, press **Invoice unbilled work**.
2. Tick what belongs on the invoice. Hours are ticked already. Costs are not.
3. Under **Invoice lines**, choose one line for each task or one line for each time entry.
4. Check the **Tax code**.
5. Press **Review draft** and check the total.
6. Press **Create draft**.

You now have a normal invoice draft. [Issue it](invoices.md#issue-the-test-invoice) as usual. The names of your employees and the work references do not appear on it.

If you change your mind before you issue it, go to the project and press **Discard draft**. The hours are **Not billed** again. If you credited the whole invoice later, press **Bill this work again**.

For a fixed price, mark a task as a **Milestone** and enter an amount. When you set the task to **Done**, you can bill the milestone in the same way.

## See whether the project pays off

| Figure | Meaning |
| --- | --- |
| **Invoiced net** | What you have billed, without tax. |
| **Costs** | Supplier bills and expense claims of the project. |
| **Margin before labour** | The first minus the second. Your working time is not included. |

To include working time, open **Projects → Projects**, open **Cost of an hour** and enter what an hour of each person costs you. Only the owner sees this.

## Finish a project

Press **Edit project** and set the **Status** to **Done**. To hide it from the lists, tick **Archived: hide from lists and new records**. You cannot delete a project.
