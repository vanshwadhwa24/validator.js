import validator from '../index.js';

describe('S5868 fix for bn alpha/alphanumeric', () => {
  it('should validate Bengali alpha correctly without grapheme clusters in character class', () => {
    expect(validator.isAlpha('অয়াওর', 'bn-BD')).to.be.true;
    expect(validator.isAlpha('ঀঁ', 'bn-BD')).to.be.false;
  });
});
