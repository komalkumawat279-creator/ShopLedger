# ShopLedger

ShopLedger is a practice point-of-sale app for retail and wholesale shops. It provides product and stock views, order entry, coupon pricing, GST invoices, customer Khata balances and settlements, and sales and GST reports.

## Features

- Product catalogue with sellable stock and HSN-based GST rates.
- Order history, status and date filters, and printable HTML invoices.
- Coupon validation, discount caps, and checkout tax totals.
- Customer credit limits, Khata settlements, inventory summary, and GST reconciliation.

## Requirements

Use Node.js 22 or newer (LTS recommended) and npm. This app uses Express and body-parser; no frontend build step is required.

## Setup

Install dependencies and create a local database from the safe demo fixture.

```powershell
npm install
Copy-Item data/db.example.json data/db.json
npm start
```

The app listens on port 3000 by default. Set `PORT` before starting to use another port. To enable `/api/admin/export`, set a private `ADMIN_KEY` environment variable; requests without a configured key are denied. The existing export route accepts the key as a query parameter, so avoid using a real key on shared or public hosts where URLs may be logged.

On macOS or Linux, use `cp data/db.example.json data/db.json` in place of `Copy-Item`.

## Tests

Run the Node.js built-in test suite with `npm test` (or `node --test`). The suite uses in-memory fixtures and does not access the local database. No build script is configured.

## Project Layout

`server.js` wires Express and the routers. `routes/` contains API handlers; `lib/` contains pricing, tax, inventory, ledger, order, invoice, report, and storage logic. The browser UI lives in `public/`, configuration in `config.js`, and the demo database fixture in `data/db.example.json`.

## Data and Security

`data/db.json` is local runtime data and is ignored by Git because it may contain customer or transaction information. Use only synthetic data in shared examples. Keep `.env` files, credentials, and `node_modules/` out of commits. Configure `ADMIN_KEY` in the process environment; do not commit its value.
