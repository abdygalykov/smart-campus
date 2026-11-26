// Deterministic rule engine. No DOM access here: validation + availability only.
(function (root) {
  const NOW = 9 * 60;          // fictional "current time" 09:00, in minutes
  const MAX_DURATION = 120;

  // One fictional room, fixed fictional bookings (minutes from midnight)
  const ROOM = Object.freeze({ name: 'Engineering Lab 201', blocked: false });
  const BLOCKED_ROOM = Object.freeze({ name: 'Music Practice Room 2', blocked: true });
  const BOOKINGS = Object.freeze([
    Object.freeze({ title: 'Circuits Lab',      start: 540, end: 600 }),  // 09:00-10:00
    Object.freeze({ title: 'Robotics Workshop', start: 660, end: 750 }),  // 11:00-12:30
    Object.freeze({ title: 'Office Hours',      start: 840, end: 900 }),  // 14:00-15:00
    Object.freeze({ title: 'Build Session',     start: 990, end: 1080 }), // 16:30-18:00
  ]);

  function parseTime(s) {
    const m = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(String(s).trim());
    return m ? Number(m[1]) * 60 + Number(m[2]) : null;
  }

  function fmt(min) {
    const h = String(Math.floor(min / 60)).padStart(2, '0');
    const m = String(min % 60).padStart(2, '0');
    return h + ':' + m;
  }

  // Half-open intervals [s, e): touching ends do NOT overlap.
  function overlaps(s, e, bs, be) { return s < be && e > bs; }

  function fail(code, message) { return { isAvailable: false, reasonCode: code, message }; }

  // Order: format -> future start -> duration -> blocked room -> overlap
  function checkAvailability(startStr, duration, roomBlocked, bookings = BOOKINGS, now = NOW) {
    const start = parseTime(startStr);
    if (start === null) return fail('INVALID_FORMAT', 'Enter the start time as HH:MM (24-hour), for example 12:45.');
    if (start <= now) return fail('START_NOT_AFTER_NOW', 'Start time must be later than the current time (' + fmt(now) + ').');
    if (typeof duration !== 'number' || !Number.isInteger(duration) || duration <= 0)
      return fail('DURATION_INVALID', 'Duration must be a whole number of minutes greater than 0.');
    if (duration > MAX_DURATION) return fail('DURATION_TOO_LONG', 'Duration cannot be longer than ' + MAX_DURATION + ' minutes.');
    if (roomBlocked) return fail('ROOM_BLOCKED', 'This room is blocked and cannot be booked.');
    const end = start + duration;
    const hit = bookings.find(b => overlaps(start, end, b.start, b.end));
    if (hit) return fail('OVERLAP', 'Overlaps an existing booking (' + fmt(hit.start) + '-' + fmt(hit.end) + ', ' + hit.title + ').');
    return { isAvailable: true, reasonCode: 'AVAILABLE', message: 'Free from ' + fmt(start) + ' to ' + fmt(end) + '.' };
  }

  const api = { NOW, MAX_DURATION, ROOM, BLOCKED_ROOM, BOOKINGS, parseTime, fmt, overlaps, checkAvailability };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Rules = api;
})(typeof window !== 'undefined' ? window : globalThis);
