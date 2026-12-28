# Keep a list of fixed assets

This function needs a German [chart of accounts](chart.md). Without one, record a machine or a computer as a normal bill and ask your accountant what to do at the end of the year.

A *fixed asset* is something that you buy once and use for years, for example a van, a machine or a computer. The full price is not a cost of the first year. You spread it over the years in which you use the thing. The part for each year is called *depreciation*. What is left after it is the *book value*.

You need this chapter only if you buy or own such things. Small tools and paper are normal costs.

No tax adviser has reviewed this function. The app sends nothing to an authority. How long you may use a thing and which method applies are tax questions. Ask your adviser.

## Buy an asset

In this example, Studio Atlas buys a van for €7,200 plus VAT on 1 October 2026 and will use it for six years.

1. Open **Purchases → Supplier bills** and press **New bill**.
2. Enter the supplier, the reference and the date.
3. Under **Expense category**, choose **Fixed asset**. More fields appear.
4. Enter the description `Van` and `7200` under **Net**, and choose the **Tax code**. VAT works as on any other bill.
5. Under **Suggested useful life**, choose `Cars and estate cars · 6 · 4.2.1`. The 6 is the number of years, and the last number is the line in the German tax table. The app fills in the account and the life.
6. Check **Acquired** and **In use from**.
7. Attach the bill, press **Review entry**, and then **Confirm test entry**.

The list of useful lives is a guide. You can enter other **Useful life, years**.

## See the plan

Open **Finance → Year-end → Fixed assets** and press the name of the asset.

![The van in the list: cost 7,200, depreciated 300, book value 6,900, and the plan until 2032](images/asset-register.png)

€7,200 over six years is €1,200 a year, or €100 a month. In 2026 the van is used for three months, so the first year has only €300. The last nine months follow in 2032.

| Year | Depreciation | Book value at the end |
| --- | --- | --- |
| 2026 | €300 | €6,900 |
| 2027 | €1,200 | €5,700 |
| … | €1,200 | … |
| 2032 | €900 | €0 |

This is only a plan. Nothing is in your books yet. *Check the plan now.* After the first depreciation you can change only the name, the location and the note.

## Post the depreciation

Do this once a year, before you [close the year](year-end.md). You can also do it every month.

1. Open **Finance → Year-end → Fixed assets**.
2. Press **Post depreciation**.
3. Under **Up to the end of**, choose the month, here December 2026.
4. Press **Review entry**. The app lists each asset with its amount, here €300.
5. Press **Confirm test entry**.

You cannot book a month twice. If you do it again, the app finds nothing to post.

## Choose the rule for cheap things

Germany has special rules for things that cost little, for example a phone or a chair. The owner chooses one rule for all things bought in the same year.

1. Press **Rule for low-value assets**.
2. Enter the **Calendar year**.
3. Choose **Up to EUR 800 at once** or **Pool from EUR 250.01 to 1,000**. With the first, the price is a cost of the first year. With the second, the things of one year are put together and spread over five years.
4. Press **Review entry**, and then **Confirm test entry**.

The amounts are without VAT. Then choose the matching method under **Depreciation** when you record the thing: **Low-value asset, at once** or **Pool over five years**. You cannot change the rule once an asset uses it, so ask your adviser first.

## Add something that you already have

- *You recorded the bill as a normal cost.* Open the bill and press **Record as fixed asset**.
- *You had it before you started with the app.* First enter its account in your [opening balances](chart.md#enter-your-opening-balances). Then press **Add asset**, choose **The opening balance** under **Cost comes from**, and enter the original price and the depreciation so far. The app books nothing, because the value is already there.
- *You bring in something of your own.* Press **Add asset** and choose **Another account**. Ask your accountant which account and which value to use.

## Sell or scrap an asset

1. In the list, press the name of the asset, and then **Dispose**.
2. Enter the **Disposal date**.
3. Under **Disposal**, choose **Scrapped or lost** or **Sold with an invoice**. For a sale, write the test invoice first and then choose it here.
4. Enter a **Reason**.
5. Press **Review entry**.

The app books the depreciation up to that month and takes the asset out. It shows a **Gain** if you got more than the book value, and a **Loss** if you got less.

6. Press **Confirm test entry**.

## Check the whole year

Press **Changes in fixed assets** and enter the **Calendar year**. The table shows what you had on 1 January, what came, what left, the depreciation and the value on 31 December. In the example it ends with €6,900.

At the bottom, **Agrees with the balance sheet:** tells you that the list and the books have the same value. If they are different, an asset is often missing in one of the two.

## Correct a mistake

| Mistake | What to do |
| --- | --- |
| Wrong month or amount of depreciation | Under **Depreciation runs**, open the latest run and press **Undo this run**. |
| Wrong disposal | Open the asset and press **Undo disposal**. |
| Wrong life or method, and no depreciation posted yet | Open the asset and press **Edit**. |
| Wrong life or method, and depreciation was posted | **Edit** no longer changes it, even after you undo the run. Undo the run, record a [credit for the bill](bills.md) and enter the bill again. |
| The bill itself was wrong | Record a [credit for the bill](bills.md). |

A run in a closed year stays as it is.

## If something does not work

| Message | What to do |
| --- | --- |
| The page only asks you to choose a chart of accounts | [Choose a chart](chart.md#choose-skr03-or-skr04). |
| **Choose the end of a month of this year or an earlier one with something left to post. Finish the year before first, and undo a later run before an earlier month.** | Everything up to this month is posted, or the month is in the future. |
| **Undo the latest step first and enter a reason. An asset from a bill is corrected with a supplier credit.** | Go back step by step, beginning with the newest one. |
