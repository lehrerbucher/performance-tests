type Frequency = {
  letter: string;
  count: number;
};

export function letterFrequency(text: string) {
  const frequencies: Array<Frequency> = [];
  for (const letter of text.toLowerCase()) {
    if (isAlphabetic(letter)) {
      continue;
    }
    let found = false;
    for (let i = 0; i < frequencies.length; i++) {
      if (frequencies[i].letter == letter) {
        frequencies[i].count++;
        found = true;
        break;
      }
    }
    if (!found) {
      frequencies.push({ letter, count: 1 });
    }
  }
  return frequencies.toSorted((a, b) => a.letter.localeCompare(b.letter));
}

function isAlphabetic(letter: string): boolean {
  const charCode = letter.charCodeAt(0);
  const aCharCode = "a".charCodeAt(0);
  const zCharCode = "z".charCodeAt(0);
  return charCode < aCharCode || charCode > zCharCode;
}
