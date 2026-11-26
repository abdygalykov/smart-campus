// Run: node --test
const test = require('node:test');
const assert = require('node:assert');
const { checkAvailability, BOOKINGS } = require('./rules.js');

test('T1 valid free interval -> Available', () => {
  const r = checkAvailability('12:45', 60, false);
  assert.strictEqual(r.isAvailable, true);
  assert.strictEqual(r.reasonCode, 'AVAILABLE');
});
test('T2 overlap with existing booking -> Unavailable', () => {
  const r = checkAvailability('12:00', 60, false);
  assert.strictEqual(r.isAvailable, false);
  assert.strictEqual(r.reasonCode, 'OVERLAP');
});
test('T3 blocked room -> Unavailable', () => {
  const r = checkAvailability('12:45', 60, true);
  assert.strictEqual(r.isAvailable, false);
  assert.strictEqual(r.reasonCode, 'ROOM_BLOCKED');
});
test('T4 duration = 0 -> validation error', () => {
  assert.strictEqual(checkAvailability('12:45', 0, false).reasonCode, 'DURATION_INVALID');
});
test('T5 duration = 121 -> validation error', () => {
  assert.strictEqual(checkAvailability('12:45', 121, false).reasonCode, 'DURATION_TOO_LONG');
});
test('T6 past start time -> validation error', () => {
  assert.strictEqual(checkAvailability('08:00', 60, false).reasonCode, 'START_NOT_AFTER_NOW');
});
test('T7 adjacent non-overlapping interval -> Available', () => {
  const r = checkAvailability('10:00', 60, false); // touches Circuits Lab end and Robotics start
  assert.strictEqual(r.isAvailable, true);
});
test('T8 booking data unchanged after checks', () => {
  const before = JSON.stringify(BOOKINGS);
  ['12:45', '12:00', '10:00', '08:00', 'abc'].forEach(t => checkAvailability(t, 60, false));
  assert.strictEqual(JSON.stringify(BOOKINGS), before);
});
test('extra: malformed and script-like input is rejected as text', () => {
  assert.strictEqual(checkAvailability('<script>alert(1)</script>', 60, false).reasonCode, 'INVALID_FORMAT');
  assert.strictEqual(checkAvailability('12:45', NaN, false).reasonCode, 'DURATION_INVALID');
  assert.strictEqual(checkAvailability('12:45', -5, false).reasonCode, 'DURATION_INVALID');
});
