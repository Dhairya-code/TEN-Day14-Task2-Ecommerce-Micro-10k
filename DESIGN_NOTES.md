# Design Notes & Trade-offs — Day 14 Task 2

- **10,000-Record Trade-off:** Generates 10,000 SKUs in memory and renders a 24-card window with CSS shimmer skeletons during refresh, avoiding layout thrashing.
- **Security:** `server.js` normalizes paths and sets `X-Content-Type-Options: nosniff` and `X-Frame-Options: DENY`.
