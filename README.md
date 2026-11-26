# Smart Campus Room Availability Checker (Practice 12, code-based track)

- `rules.js` - deterministic rules (validation, overlap, blocked room). No DOM code.
- `index.html` - UI only; calls `Rules.checkAvailability`. Open by double-click.
- `rules.test.js` - tests T1-T8 plus input-rejection checks. Run: `npm test`

Rules: start strictly after 09:00; duration 1-120 min; blocked room unavailable;
overlap uses half-open intervals (touching intervals are free); bookings are frozen and never modified.
Fictional data only; no login, payment or database.
