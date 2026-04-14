const STOPWORDS = new Set([
  "the", "and", "or", "to", "for", "a", "an", "of", "in", "on", "with", "by", "at", "is", "are", "be", "as", "that", "this", "from"
]);

export const cleanText = (text: string): string => text.replace(/\r/g, "").replace(/\t/g, " ").replace(/\s{2,}/g, " ").trim();

export const splitLines = (text: string): string[] =>
  text
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);

export const extractKeywords = (text: string, minLength = 3): string[] => {
  const words = text.toLowerCase().match(/[a-z][a-z0-9+#.\-]{2,}/g) ?? [];
  return [...new Set(words.filter((w) => w.length >= minLength && !STOPWORDS.has(w)))];
};

export const keywordFrequency = (text: string): Map<string, number> => {
  const words = text.toLowerCase().match(/[a-z][a-z0-9+#.\-]{2,}/g) ?? [];
  const freq = new Map<string, number>();
  for (const word of words) {
    freq.set(word, (freq.get(word) ?? 0) + 1);
  }
  return freq;
};

export const clamp = (value: number, min = 0, max = 100): number => Math.min(max, Math.max(min, value));

export const toPercentage = (value: number): number => Math.round(clamp(value) * 100) / 100;
