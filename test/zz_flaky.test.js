const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const marker = path.join(__dirname, '..', '.flaky-marker');

test('flaky: fails on first attempt, passes on retry', () => {
  if (!fs.existsSync(marker)) {
    fs.writeFileSync(marker, '1');
    assert.fail('simulated intermittent failure');
  }
});
