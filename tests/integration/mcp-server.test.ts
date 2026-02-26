/**
 * Integration tests: run the MCP server and call tools via the MCP SDK client.
 * No LLM involved — we send tools/call directly and assert on results.
 */

import { join } from "node:path";
import { describe, expect, it, beforeAll, afterAll } from "vitest";

const projectRoot = join(__dirname, "../..");
const serverPath = join(projectRoot, "out/mcp-server/index.js");

type McpSession = Awaited<ReturnType<typeof createClient>>;
let session: McpSession | undefined;

async function createClient() {
  const [{ Client }, { StdioClientTransport }] = await Promise.all([
    import("@modelcontextprotocol/sdk/client/index.js"),
    import("@modelcontextprotocol/sdk/client/stdio.js"),
  ]);
  const transport = new StdioClientTransport({
    command: process.execPath,
    args: [serverPath],
    cwd: projectRoot,
    stderr: "pipe",
  });
  const client = new Client(
    { name: "wrong-lang-integration-test", version: "0.1.0" },
    { capabilities: {} },
  );
  await client.connect(transport);
  return { client, transport };
}

beforeAll(async () => {
  session = await createClient();
}, 15_000);

afterAll(async () => {
  if (session) {
    await session.client.close();
    await session.transport.close();
  }
});

describe("MCP server integration", () => {
  it("lists tools including fix_wrong_keyboard_layout and list_keyboard_layouts", async () => {
    const { tools } = await session!.client.listTools();
    const names = tools.map((t) => t.name);
    expect(names).toContain("fix_wrong_keyboard_layout");
    expect(names).toContain("list_keyboard_layouts");
  });

  it("fix_wrong_keyboard_layout(руддщ, ru) returns hello", async () => {
    const result = await session!.client.callTool({
      name: "fix_wrong_keyboard_layout",
      arguments: { text: "руддщ", fromLayout: "ru" },
    });
    expect("content" in result && result.content).toBeDefined();
    const content = (result as { content: Array<{ type: string; text?: string }> }).content;
    expect(Array.isArray(content)).toBe(true);
    const textBlock = content.find((c) => c.type === "text");
    expect(textBlock).toBeDefined();
    expect((textBlock as { text: string }).text).toBe("hello");
  });

  it("fix_wrong_keyboard_layout with Hebrew roundtrip", async () => {
    const { layouts } = await import("../../out/layouts/index.js");
    const hebrewForHello = layouts.he.fromEn("hello");
    const result = await session!.client.callTool({
      name: "fix_wrong_keyboard_layout",
      arguments: { text: hebrewForHello, fromLayout: "he" },
    });
    const content = (result as { content: Array<{ type: string; text?: string }> }).content;
    const textBlock = content.find((c) => c.type === "text");
    expect((textBlock as { text: string }).text).toBe("hello");
  });

  it("list_keyboard_layouts returns he and ru with names", async () => {
    const result = await session!.client.callTool({
      name: "list_keyboard_layouts",
      arguments: {},
    });
    const content = (result as { content: Array<{ type: string; text?: string }> }).content;
    const textBlock = content.find((c) => c.type === "text");
    const json = (textBlock as { text: string }).text;
    const list = JSON.parse(json) as Array<{ code: string; name: string }>;
    expect(list.some((x) => x.code === "he" && x.name === "Hebrew")).toBe(true);
    expect(list.some((x) => x.code === "ru" && x.name === "Russian")).toBe(true);
  });
});
