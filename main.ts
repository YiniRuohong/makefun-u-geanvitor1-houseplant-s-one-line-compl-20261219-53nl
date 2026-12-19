// Validates the single-line houseplant complaint and prints its report.
// Writes the sentence plus a trailing newline to the path in MAKEFUN_OUTPUT.
// Falls back to /output/entry.txt when that variable is not set.

import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";

import { SENTENCE } from "./sentence.ts";
import { validateSentence } from "./validate.ts";
import { describeSentence } from "./describe.ts";
import { formatCount, formatPath, tag } from "./format.ts";

async function main(): Promise<void> {
  const outputPath = resolve(process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt");
  const text = validateSentence(SENTENCE);

  for (const line of describeSentence(text)) {
    console.log(`${tag("report")} ${line}`);
  }

  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${text}\n`, "utf8");
  console.log(`${tag("wrote")} ${formatPath(outputPath)} (${formatCount(text.length)})`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
