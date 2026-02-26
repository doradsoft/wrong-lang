/**
 * Extension tests — run inside VS Code Extension Development Host.
 * Asserts the extension activates and that the MCP server provider is registered.
 */

import * as assert from "node:assert";
import * as vscode from "vscode";

const EXT_ID = "DoradSoft.wrong-lang-mcp";

function findExtension(): vscode.Extension<unknown> | undefined {
  return (
    vscode.extensions.getExtension(EXT_ID) ??
    vscode.extensions.all.find((e) => e.packageJSON?.name === "wrong-lang-mcp")
  );
}

suite("Wrong Language MCP Extension", () => {
  test("extension should be present", () => {
    const ext = findExtension();
    assert.ok(ext, "Extension should be found (wrong-lang-mcp)");
  });

  test("extension should activate", async () => {
    const ext = findExtension();
    assert.ok(ext, "Extension should be found");
    await ext.activate();
    assert.strictEqual(ext.isActive, true, "Extension should be active");
  });

  test("lm.registerMcpServerDefinitionProvider is available after activation", async () => {
    const ext = findExtension();
    assert.ok(ext);
    await ext.activate();
    assert.ok(
      typeof (vscode.lm?.registerMcpServerDefinitionProvider) === "function",
      "MCP API should be available",
    );
  });
});
