const test = require('node:test');
const assert = require('node:assert');

//test
test('forced failure', () => {
  assert.strictEqual(1, 2);
});
