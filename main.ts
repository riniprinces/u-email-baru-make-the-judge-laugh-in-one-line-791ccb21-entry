import * as fs from "node:fs";

const ENTRY = {
  text: "I told the AI judge my code was bug-free. It laughed so hard it segfaulted.",
  limit: 140,
  outPath: "/output/entry.txt",
};

function fail(message: string): never {
  throw new Error(message);
}

function checkSingleLine(text: string): void {
  if (!text) {
    fail("entry is empty");
  }
  if (text.length > ENTRY.limit) {
    fail(`entry too long: ${text.length} chars, limit is ${ENTRY.limit}`);
  }
  if (/[\r\n]/.test(text)) {
    fail("entry must be exactly one line");
  }
}

function emit(): void {
  checkSingleLine(ENTRY.text);
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync(ENTRY.outPath, ENTRY.text, "utf8");
  console.log(`entry written (${ENTRY.text.length} chars) -> ${ENTRY.outPath}`);
}

emit();
