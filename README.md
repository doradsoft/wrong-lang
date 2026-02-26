# Wrong Language MCP

A **VS Code extension** that registers an **MCP (Model Context Protocol) server** to fix text that was typed with the wrong keyboard layout—for example, when you meant to type in English but your keyboard was set to Hebrew (or Russian, Arabic, etc.).

## What it does

When the keyboard layout doesn’t match the language you’re typing in, you get the wrong characters (e.g. `שלום` instead of `hello`). This MCP server exposes tools that convert such text back to the intended layout (usually English).

## MCP tools

- **`fix_wrong_keyboard_layout`**  
  Converts text from one keyboard layout to another (e.g. Hebrew → English).  
  Parameters:
  - `text` – The text that was typed with the wrong layout.
  - `fromLayout` – Layout that was active when typing: `he` (Hebrew, default), `ru` (Russian), `de` (German), `uk` (Ukrainian), `ar` (Arabic), `fa` (Persian).

- **`list_keyboard_layouts`**  
  Returns the list of supported layout codes and names.

## Supported layouts

- **Hebrew (he)** – SI-1452 / standard Hebrew keyboard
- **Russian (ru)**
- **German (de)**
- **Ukrainian (uk)**
- **Arabic (ar)**
- **Persian (fa)**

Layout conversion is implemented via [convert-layout](https://www.npmjs.com/package/convert-layout).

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
```

- Extension entry: `src/extension.ts`  
- MCP server: `src/mcp-server/index.ts`  
- Output: `out/extension.js`, `out/mcp-server/index.js`

## License

MIT
