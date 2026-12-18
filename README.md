# Day 14 · Task 2 — E-commerce Product Catalogue (CSS Micro-Effects, 10,000 Records)

Production-ready **NovaCart Studio** handling **10,000 product records** with shimmer skeleton loading transitions, custom animated toast panels, and modular CSS micro-interactions.

## Run in One Command
```bash
npm start
```
Then open `http://localhost:3016`.

## Measured 10,000-Record Performance
- **Test Suite (`npm test`, 2 tests):** `2,722.49 ms`
- **10,000-Record Generation:** `27.83 ms`

## Trade-offs & Security
- **Trade-off:** Indexes 10,000 SKUs in memory while rendering a 24-card window with CSS shimmer skeletons during refresh.
- **Security:** `server.js` normalizes paths and sets `X-Content-Type-Options: nosniff` and `X-Frame-Options: DENY`.
