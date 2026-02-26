import { spawnSync } from "node:child_process";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const node = process.execPath;
const cliPath = join(__dirname, "../out/cli.js");

function runCli(
  args: string[],
  stdin?: string,
): { stdout: string; stderr: string; status: number | null } {
  const r = spawnSync(node, [cliPath, ...args], {
    encoding: "utf-8",
    input: stdin,
  });
  return {
    stdout: r.stdout ?? "",
    stderr: r.stderr ?? "",
    status: r.status,
  };
}

describe("CLI", () => {
  it("--list prints layout codes and names", () => {
    const { stdout, status } = runCli(["--list"]);
    expect(status).toBe(0);
    expect(stdout).toContain("he");
    expect(stdout).toContain("Hebrew");
    expect(stdout).toContain("ru");
    expect(stdout).toContain("Russian");
  });

  it("-L is alias for --list", () => {
    const { stdout, status } = runCli(["-L"]);
    expect(status).toBe(0);
    expect(stdout).toContain("he");
  });

  it("converts Russian text with --layout=ru", () => {
    const { stdout, status } = runCli(["--layout=ru", "руддщ"]);
    expect(status).toBe(0);
    expect(stdout.trim()).toBe("hello");
  });

  it("converts Hebrew with -l he", () => {
    const { layouts: layoutMap } = require("../out/layouts");
    const hebrewForHello = layoutMap.he.fromEn("hello");
    const { stdout, status } = runCli(["-l", "he", hebrewForHello]);
    expect(status).toBe(0);
    expect(stdout.trim()).toBe("hello");
  });

  it("unknown layout exits with error", () => {
    const { stderr, status } = runCli(["--layout=xx", "abc"]);
    expect(status).not.toBe(0);
    expect(stderr).toContain("Unknown layout");
  });

  it("reads from stdin when no args", () => {
    const { stdout, status } = runCli(["--layout=ru"], "руддщ");
    expect(status).toBe(0);
    expect(stdout.trim()).toBe("hello");
  });
});
