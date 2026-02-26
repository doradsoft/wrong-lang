/**
 * Runs the extension test suite in VS Code Extension Development Host.
 * Usage: npm run test:extension
 */

import * as path from "node:path";
import { runTests } from "@vscode/test-electron";

async function main(): Promise<void> {
  try {
    const extensionDevelopmentPath = path.resolve(__dirname, "../..");
    const extensionTestsPath = path.resolve(__dirname, "./suite");

    await runTests({
      extensionDevelopmentPath,
      extensionTestsPath,
      launchArgs: ["--disable-extensions"],
      version: "stable",
    });
  } catch (err) {
    console.error("Extension tests failed:", err);
    process.exit(1);
  }
}

main();
