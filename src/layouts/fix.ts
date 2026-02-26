/**
 * Single entry point for "fix wrong layout": text + layout code -> converted text.
 * Used by both CLI and MCP server.
 */

import { layouts } from "./index";

export function fixWrongLayout(text: string, fromLayout: string): string {
  const conv = layouts[fromLayout];
  if (!conv) return text;
  return conv.toEn(text);
}

export function isLayoutCode(code: string): boolean {
  return Object.prototype.hasOwnProperty.call(layouts, code);
}
