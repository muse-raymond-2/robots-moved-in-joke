// The Robots Moved In: One-Line Joke Contest
// One single-line joke about robots quietly taking over everyday life.
// The program writes the joke to /output/entry.txt (the graded artifact)
// and prints it to stdout.
// Node 24 runs this directly: `node main.ts`.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The joke: the twist turns on "steaming" — literal steam from the
// espresso machine, and being angry. Only a machine that steams can
// deliver this punchline, so it cannot be transplanted to another gadget.
// One line, no explanation afterwards: the laugh has to land on first read.
const JOKE =
  "My espresso machine cut me off this morning \u2014 it just stood there steaming at me.";

function writeJoke(path: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, JOKE, "utf8");
}

writeJoke("/output/entry.txt");

process.stdout.write(JOKE + "\n");
