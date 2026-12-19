/** Tiny console formatting helpers for the entry runner. */
export function label(name: string, value: string | number): string {
  return `${name}: ${value}`;
}

export function formatLength(text: string): string {
  return label("length", `${text.length} chars`);
}

export function arrow(target: string): string {
  return `-> ${target}`;
}
