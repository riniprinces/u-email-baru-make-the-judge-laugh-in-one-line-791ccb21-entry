import * as fs from "node:fs";

const JOKE =
  "I told the AI judge my code was bug-free. It laughed so hard it segfaulted.";
const LIMIT = 140;
const OUT_PATH = "/output/entry.txt";

function fail(message: string): never {
  throw new Error(message);
}

function publish(): void {
  validateLine(JOKE);
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync(OUT_PATH, JOKE, "utf8");
  console.log(`entry written (${JOKE.length} chars) -> ${OUT_PATH}`);
}

function validateLine(text: string): void {
  if (!text) {
    fail("entry is empty");
  }
  if (text.length > LIMIT) {
    fail(`entry too long: ${text.length} chars, limit is ${LIMIT}`);
  }
  if (/[\r\n]/.test(text)) {
    fail("entry must be exactly one line");
  }
}

publish();
