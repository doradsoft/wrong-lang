/**
 * Wrong Language MCP Server
 * Fixes text that was typed with the wrong keyboard layout (e.g. Hebrew instead of English).
 * Uses dynamic import because @modelcontextprotocol/sdk is ESM-only.
 */

const he = require("convert-layout/he");
const ru = require("convert-layout/ru");
const de = require("convert-layout/de");
const uk = require("convert-layout/uk");
const ar = require("convert-layout/ar");
const fa = require("convert-layout/fa");

const layouts: Record<string, { toEn: (s: string) => string; fromEn: (s: string) => string }> = {
  he,
  ru,
  de,
  uk,
  ar,
  fa,
};

const LAYOUT_NAMES: Record<string, string> = {
  he: "Hebrew",
  ru: "Russian",
  de: "German",
  uk: "Ukrainian",
  ar: "Arabic",
  fa: "Persian",
};

function fixWrongLayout(text: string, fromLayout: string): string {
  const conv = layouts[fromLayout];
  if (!conv) return text;
  return conv.toEn(text);
}

function listLayouts(): string[] {
  return Object.keys(layouts);
}

async function main() {
  const [{ McpServer }, { StdioServerTransport }] = await Promise.all([
    import("@modelcontextprotocol/sdk/server/mcp.js"),
    import("@modelcontextprotocol/sdk/server/stdio.js"),
  ]);

  const z = require("zod");

  const server = new McpServer(
    {
      name: "wrong-lang-fixer",
      version: "0.1.0",
    },
    {
      capabilities: {},
      instructions:
        "Use fix_wrong_keyboard_layout to convert text that was typed with the wrong keyboard layout (e.g. user meant to type in English but had Hebrew/Russian/etc. layout active).",
    }
  );

  server.registerTool(
    "fix_wrong_keyboard_layout",
    {
      title: "Fix Wrong Keyboard Layout",
      description:
        "Converts text that was typed with the wrong keyboard layout to the intended language (usually English). Use when text appears as Hebrew, Russian, Arabic, etc. characters but was meant to be English (or another layout). Supports: Hebrew (he), Russian (ru), German (de), Ukrainian (uk), Arabic (ar), Persian (fa).",
      inputSchema: {
        text: z.string().describe("The text that was typed with the wrong keyboard layout"),
        fromLayout: z
          .enum(["he", "ru", "de", "uk", "ar", "fa"])
          .optional()
          .default("he")
          .describe(
            "The keyboard layout that was active when the user typed. 'he' = Hebrew (default), 'ru' = Russian, 'de' = German, 'uk' = Ukrainian, 'ar' = Arabic, 'fa' = Persian."
          ),
      },
    },
    async ({ text, fromLayout }) => {
      const layout = fromLayout ?? "he";
      const fixed = fixWrongLayout(text, layout);
      return {
        content: [{ type: "text" as const, text: fixed }],
      };
    }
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
      const list = listLayouts().map((code) => ({ code, name: LAYOUT_NAMES[code] ?? code }));
      return {
        content: [{ type: "text" as const, text: JSON.stringify(list, null, 2) }],
      };
    }
  );

  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((error) => {
  console.error("Wrong Language MCP server error:", error);
  process.exit(1);
});
