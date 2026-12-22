
const { test } = require('@playwright/test');

function findDuplicateCharacters(str) {
  const frequency = new Map();
  for (const character of str) {
    frequency.set(character, (frequency.get(character) || 0) + 1);
  }

  for (const [character, count] of frequency.entries()) {
    if (count > 1) {
      console.log("number is duplicate: " + character);
    }
  }
}

test('check duplicate characters', async () => {
  findDuplicateCharacters("hello");
});