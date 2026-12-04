# Privacy-safe visitor counts

Visitor statistics are intentionally limited to `/for-grown-ups`.

- Vercel Web Analytics is loaded only after an affirmative adult choice.
- Global Privacy Control, Do Not Track, preview deployments, and `?analytics=off` prevent loading.
- Child-facing stories, learning games, the Curious Reef, recaps, accounts, and billing never import the analytics script.
- Only a sanitized `pageview` for `/for-grown-ups` is allowed. Query strings and referrer data are removed.
- No custom events, identity, user groups, advertising, or session replay are used.
- The browser choice expires after 180 days and can be withdrawn from **Visitor settings**.

Visitor totals belong in the private Vercel dashboard. Do not add a public vanity counter: it would require another persistent data store and would make the child-privacy boundary harder to explain and audit.

For deployment or visual QA, append `?analytics=off` so a test visit cannot produce a live event.
