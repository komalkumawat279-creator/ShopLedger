# Repository Guidelines

## Project Structure & Module Organization

This is a small Node.js/Express point-of-sale app. `server.js` mounts the API and serves `public/`; `routes/` handles HTTP requests; `lib/` contains pricing, GST, inventory, orders, Khata, reports, invoices, and JSON storage logic. The browser UI is in `public/index.html`, `public/js/`, and `public/css/`. Sample shop data is in `data/db.json`; shop settings, HSN slabs, and coupons are in `config.js`. No test directory or test files are currently included.

## Build, Test, and Development Commands

Use a supported Node.js LTS release (22 or newer). Install the declared dependencies with `npm install`, then start locally with `npm start` (`node server.js`, default port 3000). There is no build script. `npm test` currently exits with “no test specified”; do not treat it as a passing test suite. For new unit tests, prefer Node’s built-in test runner (`node --test`) unless the team adopts another framework.

## Coding Style & Naming Conventions

Match the existing CommonJS JavaScript style: two-space indentation, single-quoted strings, semicolons, and descriptive `camelCase` function and variable names. Keep HTTP handling in `routes/` and reusable business rules in `lib/`. Use lowercase filenames such as `pricing.js`. Centralize coupon and GST configuration in `config.js`; avoid duplicating total calculations between checkout and invoices.

## Testing Guidelines

Add focused tests for pricing, coupon limits, GST slabs, stock changes, Khata balances, and invoice totals. Use small in-memory fixtures; tests should not write to the live `data/db.json` or require the server to listen on a port. Include boundary cases such as coupon minimums and caps, rounded tax, credit limits, and cancellations. Run the test command for the chosen framework and report any untested behavior.

## Commits and Pull Requests

The supplied ZIP contains no Git history, so existing commit conventions cannot be confirmed. Use short imperative commits, for example `Fix GST on discounted invoice lines`. Pull requests should explain the user-visible change, note affected routes/modules, list verification performed, and include screenshots for browser UI changes. Call out any data-file changes explicitly.

## Security & Configuration

Do not commit real customer data, secrets, or production database exports. Treat `data/db.json` as application data, not a test scratchpad. Keep credentials out of query strings and code; review authentication and input validation when changing API routes.
