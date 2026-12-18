
const validator = require('./src/index');

try {
  const result = validator.isAlpha('يً', 'ar');
  console.log('Result:', result);
  if (!result) {
    throw new Error('Should have matched.');
  }
  process.exit(0);
} catch (e) {
  console.error(e);
  process.exit(1);
}
