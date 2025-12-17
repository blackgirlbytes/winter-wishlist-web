/**
 * 🎄 Winter Wishlist - MCP Server Route
 * HTTP-based MCP server for ChatGPT Apps SDK
 */

import { createMcpHandler } from "mcp-handler";
import { z } from "zod";
import { baseURL } from "@/baseUrl";
import {
  getWishlist,
  addItem,
  toggleItem,
  removeItem,
  clearWishlist,
  renderWishlistHtml,
} from "@/lib/wishlist";

// Widget metadata for ChatGPT Apps SDK
function widgetMeta(templateUri: string) {
  return {
    "openai/outputTemplate": templateUri,
    "openai/toolInvocation/invoking": "Updating wishlist...",
    "openai/toolInvocation/invoked": "Wishlist updated!",
    "openai/widgetAccessible": false,
    "openai/resultCanProduceWidget": true,
  } as const;
}

const handler = createMcpHandler(async (server) => {
  const templateUri = "ui://wishlist/view";

  // Register the wishlist widget resource
  server.registerResource(
    "wishlist-widget",
    templateUri,
    {
      title: "Winter Wishlist",
      description: "Visual display of your winter wishlist",
      mimeType: "text/html+skybridge",
      _meta: {
        "openai/widgetDescription": "A beautiful winter-themed wishlist display",
        "openai/widgetPrefersBorder": true,
      },
    },
    async (uri) => {
      const items = getWishlist();
      const html = renderWishlistHtml(items);
      return {
        contents: [
          {
            uri: uri.href,
            mimeType: "text/html+skybridge",
            text: html,
            _meta: {
              "openai/widgetDescription": "Winter Wishlist Display",
              "openai/widgetPrefersBorder": true,
              "openai/widgetDomain": baseURL,
            },
          },
        ],
      };
    }
  );

  // Tool: View Wishlist
  server.registerTool(
    "view_wishlist",
    {
      title: "View Wishlist",
      description: "View your current winter wishlist with all items organized by priority",
      inputSchema: {},
      _meta: widgetMeta(templateUri),
    },
    async () => {
      const items = getWishlist();
      return {
        content: [
          {
            type: "text",
            text: `Your wishlist has ${items.length} items (${items.filter(i => i.checked).length} received)`,
          },
        ],
        structuredContent: {
          itemCount: items.length,
          receivedCount: items.filter(i => i.checked).length,
          items: items,
        },
        _meta: widgetMeta(templateUri),
      };
    }
  );

  // Tool: Add Item
  server.registerTool(
    "add_wishlist_item",
    {
      title: "Add Wishlist Item",
      description: "Add an item to your winter wishlist",
      inputSchema: {
        name: z.string().describe("The name of the item you want (e.g., 'Warm mittens', 'Mystery novel')"),
        category: z.enum(["toy", "clothing", "book", "food", "decoration", "other"]).describe("The category of the item"),
        priority: z.enum(["high", "medium", "low"]).describe("Priority level for the item"),
      },
      _meta: widgetMeta(templateUri),
    },
    async ({ name, category, priority }) => {
      const newItem = addItem(name, category, priority);
      const items = getWishlist();
      return {
        content: [
          {
            type: "text",
            text: `Added "${name}" to your wishlist! You now have ${items.length} items.`,
          },
        ],
        structuredContent: {
          action: "added",
          item: newItem,
          totalItems: items.length,
        },
        _meta: widgetMeta(templateUri),
      };
    }
  );

  // Tool: Toggle Item (mark as received/not received)
  server.registerTool(
    "toggle_item",
    {
      title: "Toggle Item",
      description: "Mark an item as received or not received (check/uncheck)",
      inputSchema: {
        item_id: z.string().describe("The ID or name of the item to toggle"),
      },
      _meta: widgetMeta(templateUri),
    },
    async ({ item_id }) => {
      const found = toggleItem(item_id);
      const items = getWishlist();
      return {
        content: [
          {
            type: "text",
            text: found 
              ? `Toggled item "${item_id}"! ${items.filter(i => i.checked).length} items received.`
              : `Could not find item "${item_id}"`,
          },
        ],
        structuredContent: {
          action: "toggled",
          found,
          receivedCount: items.filter(i => i.checked).length,
        },
        _meta: widgetMeta(templateUri),
      };
    }
  );

  // Tool: Remove Item
  server.registerTool(
    "remove_item",
    {
      title: "Remove Item",
      description: "Remove an item from your wishlist",
      inputSchema: {
        item_id: z.string().describe("The ID or name of the item to remove"),
      },
      _meta: widgetMeta(templateUri),
    },
    async ({ item_id }) => {
      const removed = removeItem(item_id);
      const items = getWishlist();
      return {
        content: [
          {
            type: "text",
            text: removed
              ? `Removed "${item_id}" from your wishlist. ${items.length} items remaining.`
              : `Could not find item "${item_id}"`,
          },
        ],
        structuredContent: {
          action: "removed",
          removed,
          totalItems: items.length,
        },
        _meta: widgetMeta(templateUri),
      };
    }
  );

  // Tool: Clear Wishlist
  server.registerTool(
    "clear_wishlist",
    {
      title: "Clear Wishlist",
      description: "Clear all items from your wishlist",
      inputSchema: {},
      _meta: widgetMeta(templateUri),
    },
    async () => {
      clearWishlist();
      return {
        content: [
          {
            type: "text",
            text: "Your wishlist has been cleared!",
          },
        ],
        structuredContent: {
          action: "cleared",
          totalItems: 0,
        },
        _meta: widgetMeta(templateUri),
      };
    }
  );
});

export const GET = handler;
export const POST = handler;
