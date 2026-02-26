# Wrong Language MCP

A **VS Code extension** that registers an **MCP (Model Context Protocol) server** to fix text that was typed with the wrong keyboard layout—for example, when you meant to type in English but your keyboard was set to Hebrew (or Russian, Arabic, etc.).

## What it does

When the keyboard layout doesn’t match the language you’re typing in, you get the wrong characters (e.g. `שלום` instead of `hello`). This MCP server exposes tools that convert such text back to the intended layout (usually English).

## MCP tools

- **`fix_wrong_keyboard_layout`**  
  Converts text from one keyboard layout to another (e.g. Hebrew → English).  
  Parameters:
  - `text` – The text that was typed with the wrong layout.
  - `fromLayout` – Layout that was active when typing (default `he`). Use `list_keyboard_layouts` for all codes.

- **`list_keyboard_layouts`**  
  Returns the list of supported layout codes and names.

## Supported layouts

Layout logic lives in `src/layouts/` (one file per layout). Supported codes:

| Code | Language    | Code | Language    |
|------|-------------|------|-------------|
| he   | Hebrew      | ar   | Arabic      |
| ru   | Russian     | fa   | Persian     |
| uk   | Ukrainian   | sv   | Swedish     |
| de   | German      | by   | Belarusian  |
| fr   | French      | kk   | Kazakh      |
| es   | Spanish     | gr   | Greek       |
| it   | Italian     | cs   | Czech       |
| tr   | Turkish     |      |             |

Layout mapping logic and key tables are derived from [convert-layout](https://github.com/ai/convert-layout) by Andrey Sitnik (MIT).

## CLI

After `npm run compile`, you can fix text from the command line:

```bash
# Default layout is Hebrew (-l he)
node out/cli.js --layout=ru "руддщ"   # -> hello
echo "טז ףןג" | node out/cli.js -l he

# List supported layout codes
node out/cli.js --list
```

With `npm link` or when installed as a dependency, the `wrong-lang` binary is available:

```bash
wrong-lang --list
wrong-lang -l he "text in Hebrew layout"
```

## Installation

1. Clone or copy this repo.
2. Install dependencies: `npm install`
3. Build: `npm run compile`
4. In VS Code: Run the extension (F5 or “Run Extension” from the Run view), or package and install the `.vsix`.

After the extension is active, the **Wrong Language Fixer** MCP server is registered. Use it from any MCP client (e.g. Cursor/VS Code Copilot chat) by calling the tools above when you have “wrong layout” text to fix.

## Development

```bash
npm install
npm run compile
npm run test        # compile + run tests
npm run test:watch  # run tests in watch mode
npm run lint        # Biome check
npm run lint:fix    # Biome check and fix
npm run format      # Biome format
```

- **Extension:** `src/extension.ts`  
- **MCP server:** `src/mcp-server/index.ts`  
- **CLI:** `src/cli.ts` (binary: `wrong-lang` → `out/cli.js`)  
- **Layouts (core):** `src/layouts/` — `convert.ts`, `fix.ts`, one file per layout  
- **Tests:**  
  - **Unit + integration:** `npm run test` or `npm run test:unit` (Vitest). `tests/integration/mcp-server.test.ts` runs the MCP server and calls tools via the SDK client.  
  - **Extension:** `npm run test:extension` (Mocha in Extension Development Host via `@vscode/test-electron`). Asserts the extension activates and the MCP API is available. First run downloads VS Code into `.vscode-test/`.  
- **Lint/format:** Biome (`biome.json`)  
- **Launch:** `.vscode/launch.json` — "Run Extension", "Extension Tests" (with preLaunchTask to compile).  
- Output: `out/`

## License

MIT
