const validator = require('./src/index');
const assert = require('assert');

// Test case: should match Arabic string with combined characters
const result = validator.isAlpha('يً', 'ar');
console.log('Result:', result);
assert.strictEqual(result, true, 'Should have matched.');
