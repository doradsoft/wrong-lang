/**
 * Wrong Language MCP Server
 * Fixes text that was typed with the wrong keyboard layout (e.g. Hebrew instead of English).
 * Uses dynamic import because @modelcontextprotocol/sdk is ESM-only.
 */

import { z } from "zod";
import { LAYOUT_CODES, LAYOUT_NAMES } from "../layouts";
import { fixWrongLayout } from "../layouts/fix";

async function main() {
  const [{ McpServer }, { StdioServerTransport }] = await Promise.all([
    import("@modelcontextprotocol/sdk/server/mcp.js"),
    import("@modelcontextprotocol/sdk/server/stdio.js"),
  ]);

  const server = new McpServer(
    {
      name: "wrong-lang-fixer",
      version: "0.1.0",
    },
    {
      capabilities: {},
      instructions:
        "Use fix_wrong_keyboard_layout to convert text that was typed with the wrong keyboard layout (e.g. user meant to type in English but had Hebrew/Russian/etc. layout active).",
    },
  );

  server.registerTool(
    "fix_wrong_keyboard_layout",
    {
      title: "Fix Wrong Keyboard Layout",
      description:
        "Converts text that was typed with the wrong keyboard layout to the intended language (usually English). Use when text appears as Hebrew, Russian, Arabic, etc. characters but was meant to be English (or another layout). Supports: he, ru, uk, de, fr, es, it, tr, gr, cs, ar, fa, sv, by, kk. Use list_keyboard_layouts to see names.",
      inputSchema: {
        text: z
          .string()
          .describe("The text that was typed with the wrong keyboard layout"),
        fromLayout: z
          .enum(LAYOUT_CODES as [string, ...string[]])
          .optional()
          .default("he")
          .describe(
            "The keyboard layout that was active when the user typed. Default: he (Hebrew). Use list_keyboard_layouts for all codes.",
          ),
      },
    },
    async ({ text, fromLayout }) => {
      const layout = fromLayout ?? "he";
      const fixed = fixWrongLayout(text, layout);
      return {
        content: [{ type: "text" as const, text: fixed }],
      };
    },
  );

  server.registerTool(
    "list_keyboard_layouts",
    {
      title: "List Supported Keyboard Layouts",
      description:
        "Returns the list of keyboard layout codes supported for wrong-layout conversion (e.g. he, ru, de). Use this to know which fromLayout values are valid for fix_wrong_keyboard_layout.",
      inputSchema: {},
    },
    async () => {
      const list = LAYOUT_CODES.map((code) => ({
        code,
        name: LAYOUT_NAMES[code] ?? code,
      }));
      return {
        content: [
          { type: "text" as const, text: JSON.stringify(list, null, 2) },
        ],
      };
    },
  );

  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((error) => {
  console.error("Wrong Language MCP server error:", error);
  process.exit(1);
});
