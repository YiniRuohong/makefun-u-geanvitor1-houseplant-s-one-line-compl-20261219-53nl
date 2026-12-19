import { EntryError } from "./errors.ts";

const MAX_LENGTH = 199;

/** Check one entry sentence and return it unchanged when it is valid. */
export function validateSentence(text: string): string {
  if (text.length === 0) {
    throw new EntryError("text is empty");
  }
  if (text.length > MAX_LENGTH) {
    throw new EntryError(`length ${text.length} exceeds ${MAX_LENGTH}`);
  }
  if (text !== text.trimEnd()) {
    throw new EntryError("trailing whitespace");
  }
  return text;
}
