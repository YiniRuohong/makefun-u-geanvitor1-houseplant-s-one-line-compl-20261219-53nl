/** Build the three human-readable report lines for an entry sentence. */
export function describeSentence(text: string): string[] {
  const charCount = text.length;
  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;
  const endsWithPunctuation = /[.!?…]$/.test(text);

  return [
    `characters: ${charCount}`,
    `words: ${wordCount}`,
    `ends with punctuation: ${endsWithPunctuation ? "yes" : "no"}`,
  ];
}
