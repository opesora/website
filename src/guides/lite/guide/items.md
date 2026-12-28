# Keep services and products

A catalogue saves typing. You enter a service or a product once, with its unit, price and tax. On a quote you only choose it.

Studio Atlas with sample data already has three services: consulting, setup and support.

No tax adviser has reviewed this function. The app sends nothing to an authority.

## Add a service

The example is a team workshop for €600 a day.

1. Open **Directory → Services** and press **New**.
2. Enter a **Code**, for example `WORKSHOP`. You cannot change it later.
3. Enter the **Name**, for example `Team workshop`. This text appears on quotes and invoices.
4. Enter the **Unit** as a code. For a day it is `DAY`. The table below shows the usual ones.
5. Enter the **Price** without tax, for example `600`.
6. Choose a **Default tax code**, for example the one for the standard German VAT rate. If you do not use tax codes, enter the **Default tax rate %** instead.
7. Press **Save**.

![The form of a service with code, name, unit and price](images/item-form.png)

*Choose a tax for everything that does not have the standard rate.* If you leave it empty, a new line gets the standard rate, as for the three services of the sample data. See [how the app chooses the tax](tax-codes.md#how-the-app-chooses-the-tax).

| Unit | Code |
| --- | --- |
| Hour | `HUR` |
| Day | `DAY` |
| Month | `MON` |
| Fixed price for the whole job | `LS` |
| Piece | `H87` |
| Kilogram | `KGM` |

The app uses these codes because e-invoices need them. If you enter another word, the app shows the codes that it accepts.

## Add a product

Do the same and choose the **Item type**:

- **Service item**: work that you do.
- **Non-stocked article**: goods that you buy for one job and do not keep.
- **Stocked article**: goods that you keep in store.

The type does not count anything. To know how many pieces you have, [add a stock item](stock.md#add-a-stock-item) as well.

**Cost per unit** is what the item costs you. It is not printed. The app uses it to show you the margin on a quote, which is the part of the price that you keep after this cost.

## Give one customer a special price

Lindenhof Bakery pays €550 instead of €600 for the workshop.

1. Press **Edit** in the row of the service.
2. Press **Add customer price**.
3. Choose the customer and enter the price.
4. Press **Save**.

The app uses this price when you add the service to a document for that customer. All others get the normal price.

## Change a price

Press **Edit** in the row of the service, change the price and press **Save**. Existing quotes and invoices keep their old price. If you edit a draft that uses the service, the app asks whether you want to keep the old price or take the new one.

## Sort items into categories

1. Open **Directory → Services** and open **Categories** above the list.
2. Press **Add category**, enter a code and a name, and press **Save categories**.
3. Press **Edit** in the row of a service and choose the **Category**.

You can remove a category only when no item uses it.

## Stop selling something

Press **Edit** in the row of the service, tick **Archived: hide from new lines** and press **Save**. It disappears from the choices for new lines. Old documents do not change.

## Import a price list

This works like [the import of customers](customers-suppliers.md#import-a-list): press **Import** in the list of services, save the sample file, fill it in, and press **Preview** before you press **Apply**.

## Next step

[Set up your documents](document-setup.md) with your address and logo, or go straight to [your first quote](quotes.md).
