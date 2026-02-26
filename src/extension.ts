import * as path from "node:path";
import * as vscode from "vscode";

export function activate(context: vscode.ExtensionContext) {
  const didChangeEmitter = new vscode.EventEmitter<void>();

  context.subscriptions.push(
    vscode.lm.registerMcpServerDefinitionProvider("wrongLangMcp", {
      onDidChangeMcpServerDefinitions: didChangeEmitter.event,
      provideMcpServerDefinitions: async () => {
        const serverPath = path.join(
          context.extensionPath,
          "out",
          "mcp-server",
          "index.js",
        );
        const def = new vscode.McpStdioServerDefinition(
          "wrong-lang-fixer",
          "node",
          [serverPath],
          undefined,
          "0.1.0",
        );
        (def as { cwd?: vscode.Uri }).cwd = vscode.Uri.file(
          context.extensionPath,
        );
        return [def];
      },
      resolveMcpServerDefinition: async (server) => server,
    }),
  );
}

export function deactivate() {}
