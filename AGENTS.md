# AGENTS.md - instructions for AI coding assistants

## Project
Smart Campus Room Availability Checker (Practice 12, code-based track). Plain HTML/JavaScript, no dependencies.

## Structure
- `rules.js`: deterministic rules only (validation, overlap, blocked room). No DOM code.
- `index.html`: UI only. Calls `Rules.checkAvailability`. Render user-derived text with `textContent`, never `innerHTML`.
- `rules.test.js`: tests T1-T8 plus input-rejection checks. Run with `npm test`.

## Rules that must not change
1. Start time must be strictly after the current time (09:00).
2. Duration must be a whole number from 1 to 120 minutes.
3. Overlap uses half-open intervals; touching intervals are available.
4. A blocked room is always unavailable.
5. Existing bookings are read-only and must never be modified.
6. Invalid input returns a clear message and a reason code.
Validation order: format, future start, duration, blocked room, overlap.

## Constraints
- Fictional data only. No login, payment, database, personal data or API secrets.
- Do not change booking rules to favour a platform or approach.
- Do not invent test results; run `npm test` and report real output.
- Add or update a test for every behaviour change.
