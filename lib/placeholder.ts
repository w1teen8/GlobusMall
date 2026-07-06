const GRADIENT_PAIRS: [string, string][] = [
  ["#14163A", "#C9A227"],
  ["#1F9D77", "#14163A"],
  ["#B0413E", "#14163A"],
  ["#4C6B8A", "#C9A227"],
  ["#6B4C9A", "#14163A"],
  ["#2D6A4F", "#C9A227"],
  ["#A5682A", "#14163A"],
  ["#3A5A78", "#C9A227"],
];

function hashString(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i++) hash = (hash * 31 + value.charCodeAt(i)) >>> 0;
  return hash;
}

export function gradientFor(seed: string): string {
  const hash = hashString(seed);
  const pair = GRADIENT_PAIRS[hash % GRADIENT_PAIRS.length]!;
  const angle = 110 + (hash % 70);
  return `linear-gradient(${angle}deg, ${pair[0]}, ${pair[1]})`;
}
