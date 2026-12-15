# Worked example: an order and fulfilment app

A fictional mid-size app. This is the glossary file `docs/glossary/orders.md`.

```md
# Orders glossary

Each term is defined once, here. Specs, decisions and code use these names. Rules live in
the linked specs; this file only fixes the words.

## Things

| Term | Meaning |
|---|---|
| Order | A customer's request to buy items, as placed at checkout. Stored. It is not a shipment: one order can produce several. |
| Order line | One product and quantity inside an order. Stored. |
| Shipment | A group of order lines sent in one parcel with one tracking number. Stored. Do not say "delivery" for this. |
| Backorder | An order line with no stock yet. Derived from stock levels; never stored on the line. |

## Lifecycle

| Term | Meaning |
|---|---|
| Placed | The order was paid and accepted. Rules: `orders.place` in [the order spec](../specs/orders.md). |
| Fulfilled | Every order line is in a shipment that has left the warehouse. Derived. It does not mean delivered. |
| Delivered | The carrier reports that the last shipment arrived. |
| Cancelled | The order was stopped before any shipment left. After that, use Return. Rules: `orders.cancel`. |
| Return | A customer sends items back after delivery. It is not a cancellation. |

## Roles

| Term | Meaning |
|---|---|
| Customer | The person who places an order. |
| Picker | Warehouse staff who collect items for a shipment. |
| Support agent | Staff who change or cancel an order for a customer. A support agent is not an admin. |
```

## What it shows

- **Sections by concept** (Things, Lifecycle, Roles), not alphabet.
- **"Not X" clarifications** where people confuse terms: Fulfilled is not Delivered; Return
  is not a cancellation; an order is not a shipment.
- **An alias to avoid**: "delivery" appears in old copy for a shipment, so the entry says
  not to use it. Without such a case, leave aliases out.
- **Stored or derived** is stated for Backorder and Fulfilled.
- **Links to specs** own the rules. The glossary names `orders.place` and does not repeat it.

## AGENTS.md line

Before: no pointer, so agents invent names such as "delivery" or "completed order".

```md
## Work
- Run `npm test` before you push.
```

After:

```md
## Work
- Run `npm test` before you push.
- When you change order terminology in UI, code or specs, use the
  [Orders glossary](docs/glossary/orders.md) and update it when semantics intentionally change.
```

If the app has several areas (orders, billing, catalogue), add one line per glossary file,
or one line that lists them. If one area has its own `AGENTS.md`, put its line there.
