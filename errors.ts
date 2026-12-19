/** Error type for entry validation failures. */
export class EntryError extends Error {
  constructor(reason: string) {
    super(`entry: ${reason}`);
    this.name = "EntryError";
  }
}
