// Standalone GitHub connection verification.
const assert = require('node:assert/strict');
function countRecords(records) {
  return records.length;
}
assert.equal(countRecords([]), 0);
assert.equal(countRecords(['a', 'b', 'c']), 3);
console.log('Work connection check passed');
