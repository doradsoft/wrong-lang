#!/usr/bin/env node
/**
 * CLI for wrong-lang: convert text typed with the wrong keyboard layout to English.
 * Usage:
 *   npx wrong-lang [--layout=he] [text...]
 *   echo "טז ףןג" | npx wrong-lang --layout=he
 *   npx wrong-lang --list
 */

import { createInterface } from "node:readline";
import { LAYOUT_CODES, LAYOUT_NAMES, layouts } from "./layouts";

const DEFAULT_LAYOUT = "he";

function fixText(text: string, fromLayout: string): string {
  const conv = layouts[fromLayout];
  if (!conv) return text;
  return conv.toEn(text);
}

function listLayouts(): void {
  const rows = LAYOUT_CODES.map(
    (code) => `  ${code.padEnd(4)}  ${LAYOUT_NAMES[code] ?? code}`,
  );
  console.log("Layout codes (use with --layout=CODE):\n");
  console.log(rows.join("\n"));
}

function parseArgs(argv: string[]): {
  layout: string;
  list: boolean;
  text: string[];
} {
  let layout = DEFAULT_LAYOUT;
  let list = false;
  const text: string[] = [];

  for (let i = 2; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--list" || arg === "-L") {
      list = true;
    } else if (arg === "--layout" || arg === "-l") {
      layout = argv[++i] ?? DEFAULT_LAYOUT;
    } else if (arg.startsWith("--layout=")) {
      layout = arg.slice("--layout=".length);
    } else if (arg !== "") {
      text.push(arg);
    }
  }

  return { layout, list, text };
}

async function readStdin(): Promise<string> {
  const rl = createInterface({ input: process.stdin, terminal: false });
  const lines: string[] = [];
  for await (const line of rl) lines.push(line);
  return lines.join("\n");
}

async function main(): Promise<void> {
  const { layout, list, text: argsText } = parseArgs(process.argv);

  if (list) {
    listLayouts();
    return;
  }

  if (!LAYOUT_CODES.includes(layout)) {
    console.error(`Unknown layout: ${layout}. Use --list to see codes.`);
    process.exitCode = 1;
    return;
  }

  const input = argsText.length > 0 ? argsText.join(" ") : await readStdin();
  const result = fixText(input.trimEnd(), layout);
  console.log(result);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
