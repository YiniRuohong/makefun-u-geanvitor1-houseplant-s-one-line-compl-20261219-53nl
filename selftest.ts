import { validateSentence } from "./validate.ts";

type Case = { name: string; text: string; shouldPass: boolean };

const cases: Case[] = [
  { name: "empty", text: "", shouldPass: false },
  { name: "too long", text: "a".repeat(200), shouldPass: false },
  { name: "trailing space", text: "hello ", shouldPass: false },
  { name: "valid", text: "I'm fine.", shouldPass: true },
  { name: "exact 199", text: "a".repeat(199), shouldPass: true },
];

let passed = 0;

for (const testCase of cases) {
  let rejected = false;
  try {
    validateSentence(testCase.text);
  } catch {
    rejected = true;
  }

  if (rejected === !testCase.shouldPass) {
    passed += 1;
    console.log(`ok ${testCase.name}`);
  } else {
    console.log(`FAIL ${testCase.name}`);
  }
}

if (passed === cases.length) {
  console.log("PASS");
} else {
  process.exitCode = 1;
}
