const spamWords: Array<string> = [
  "ai",
  "bitcoin",
  "bonus",
  "buy",
  "cash",
  "chance",
  "charges",
  "cloud",
  "confidential",
  "congratulations",
  "data-driven",
  "dollar",
  "expires",
  "exclusive",
  "fast",
  "fee",
  "friend",
  "gain",
  "hidden",
  "income",
  "immediately",
  "limited",
  "lottery",
  "marketing",
  "money",
  "now",
  "order",
  "password",
  "price",
  "quick",
  "risk",
  "ultra",
  "urgent",
  "viagra",
  "weight",
  "winner",
  "xxx",
  "zero",
];

export function classify(message: string): number {
  const words = message.split(" ");
  const nWords = words.length;
  let suspiciousWords = 0;
  for (const w of words) {
    if (isSuspiciousWord(w)) {
      suspiciousWords++;
    }
  }
  return suspiciousWords / nWords;
}

function isSuspiciousWord(word: string): boolean {
  const match = matchLettersOnly(word);
  if (match == "") {
    return false;
  }
  return spamWords.includes(match.toLowerCase());
}

function matchLettersOnly(word: string): string {
  const pattern = new RegExp(/([a-z]+)/, "i");
  const lettersOnly = word.match(pattern);
  return lettersOnly == null ? "" : lettersOnly[0];
}
