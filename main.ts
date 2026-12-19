import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";

import { SENTENCE } from "./sentence.ts";

const MIN_LENGTH = 1;
const MAX_LENGTH = 199;

export function validateSentence(text: string): string[] {
  const problems: string[] = [];
  if (text.length < MIN_LENGTH || text.length > MAX_LENGTH) {
    problems.push(`length ${text.length} is outside ${MIN_LENGTH}-${MAX_LENGTH}`);
  }
  return problems;
}

export async function writeEntry(text: string, outputPath: string): Promise<void> {
  const problems = validateSentence(text);
  if (problems.length > 0) {
    throw new Error(`invalid entry: ${problems.join("; ")}`);
  }
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, text, "utf8");
}

async function main(): Promise<void> {
  const outputPath = resolve(process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt");
  await writeEntry(SENTENCE, outputPath);
  console.log(`wrote ${outputPath} (${SENTENCE.length} chars)`);
}

const invokedPath = process.argv[1];
if (invokedPath && import.meta.url === pathToFileURL(resolve(invokedPath)).href) {
  await main();
}
