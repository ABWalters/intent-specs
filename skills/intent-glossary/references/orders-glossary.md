# Worked example: an order and fulfilment app

A fictional mid-size app. This is the glossary file `docs/glossary/orders.md`. It has no
product intro and no links to specs; specs link to it.

```md
# Orders glossary

Each term is defined once, here. Specs, flows, docs and code use these names.

## Things

### Order

A customer's request to buy items, as placed at checkout. It holds one or more order
lines and is stored.

- **Is not:** A shipment. One order can produce several shipments.
- **Replaces:** "purchase", "basket" (after checkout).
- **Related:** [Shipment](#shipment), [Order line](#order-line).

### Order line

One product and quantity inside an order. Stored.

- **Related:** [Order](#order).

### Shipment

A group of order lines sent in one parcel with one tracking number. Stored.

- **Is not:** An order. A shipment is what leaves the warehouse.
- **Replaces:** "delivery" (when it means the parcel), "package".
- **Related:** [Order](#order).

### Backorder

An order line with no stock yet. Derived from stock levels; never stored on the line.

- **Related:** [Order line](#order-line).

## Lifecycle

### Fulfilled

Every order line is in a shipment that has left the warehouse. Derived.

- **Is not:** Delivered. A fulfilled order may still be on its way.
- **Related:** [Delivered](#delivered).

### Delivered

The carrier reports that the last shipment of an order arrived.

- **Is not:** Fulfilled. Delivered needs the parcel to arrive, not only to leave.
- **Related:** [Fulfilled](#fulfilled).

### Cancelled

The order was stopped before any shipment left.

- **Is not:** A return. After a shipment leaves, the customer returns items instead.
- **Related:** [Return](#return).

### Return

A customer sends items back after delivery.

- **Is not:** Cancelled. A cancellation happens before anything ships.
- **Related:** [Cancelled](#cancelled).

## Roles

### Support agent

Staff who change or cancel an order for a customer.

- **Is not:** An admin. A support agent cannot change the product catalogue.
- **Replaces:** "CS rep", "operator".
- **Related:** [Admin](#admin).

### Admin

Staff who manage the product catalogue and staff accounts.

- **Is not:** A support agent. An admin does not handle customer orders.
- **Related:** [Support agent](#support-agent).
```

## How a spec links to it

The spec owns the rule and links to the glossary by slug:

```md
### Requirement: Cancel an order `orders.cancel`

A [support agent](../glossary/orders.md#support-agent) can cancel an
[order](../glossary/orders.md#order) until its first
[shipment](../glossary/orders.md#shipment) leaves the warehouse.
```

A code comment can use the path form: `docs/glossary/orders.md#fulfilled`. The slug is the
anchor GitHub infers from the heading, so renaming a heading is a vocabulary change.

## What it shows

- **Sections by concept** (Things, Lifecycle, Roles), not alphabet.
- **Plain headings** (`### Order line` is `#order-line`): no slug field, no HTML.
- **Is not** where people confuse terms: order and shipment, fulfilled and delivered.
- **Replaces** only for names that occur, such as "delivery" in old copy for a shipment.
  The conflict is settled in the entry, not in a separate section.
- **Related** only where a link helps: confusable pairs link both ways, and Order line
  links to Order. Backorder links out but nothing links to it, and that is fine.
- **No rules and no spec links** in the glossary. The spec links here.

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
