/**
 * 🎄 Winter Wishlist - Storage & Rendering Logic
 * Shared between Goose (stdio) and ChatGPT (HTTP) versions
 */

import { promises as fs } from 'fs';
import path from 'path';

export interface WishlistItem {
  id: string;
  name: string;
  category: string;
  priority: string;
  checked: boolean;
  created_at: string;
}

// In-memory storage for serverless (Vercel)
// For production, you'd use a database like Vercel KV, Postgres, etc.
let wishlistStore: Record<string, WishlistItem[]> = {};

export function getWishlist(userId: string = "default"): WishlistItem[] {
  return wishlistStore[userId] || [];
}

export function saveWishlist(items: WishlistItem[], userId: string = "default"): void {
  wishlistStore[userId] = items;
}

export function addItem(name: string, category: string, priority: string, userId: string = "default"): WishlistItem {
  const validCategories = ["toy", "clothing", "book", "food", "decoration", "other"];
  const validPriorities = ["high", "medium", "low"];
  
  const normalizedCategory = validCategories.includes(category.toLowerCase()) 
    ? category.toLowerCase() 
    : "other";
  const normalizedPriority = validPriorities.includes(priority.toLowerCase()) 
    ? priority.toLowerCase() 
    : "medium";

  const newItem: WishlistItem = {
    id: crypto.randomUUID(),
    name,
    category: normalizedCategory,
    priority: normalizedPriority,
    checked: false,
    created_at: new Date().toISOString(),
  };

  const items = getWishlist(userId);
  items.push(newItem);
  saveWishlist(items, userId);
  
  return newItem;
}

export function toggleItem(itemId: string, userId: string = "default"): boolean {
  const items = getWishlist(userId);
  let found = false;

  for (const item of items) {
    if (item.id === itemId || item.id.startsWith(itemId) || item.name.toLowerCase().includes(itemId.toLowerCase())) {
      item.checked = !item.checked;
      found = true;
      break;
    }
  }

  if (found) {
    saveWishlist(items, userId);
  }
  return found;
}

export function removeItem(itemId: string, userId: string = "default"): boolean {
  const items = getWishlist(userId);
  const originalLength = items.length;
  
  const filtered = items.filter(item => 
    !(item.id === itemId || item.id.startsWith(itemId) || item.name.toLowerCase().includes(itemId.toLowerCase()))
  );

  if (filtered.length < originalLength) {
    saveWishlist(filtered, userId);
    return true;
  }
  return false;
}

export function clearWishlist(userId: string = "default"): void {
  saveWishlist([], userId);
}

function getCategoryEmoji(category: string): string {
  const emojis: Record<string, string> = {
    toy: "🎮",
    clothing: "🧥",
    book: "📚",
    food: "🍪",
    decoration: "🎄",
    other: "🎁",
  };
  return emojis[category.toLowerCase()] || "🎁";
}

export function renderWishlistHtml(items: WishlistItem[]): string {
  const high = items.filter(i => i.priority === "high");
  const medium = items.filter(i => i.priority === "medium");
  const low = items.filter(i => i.priority === "low");
  const receivedCount = items.filter(i => i.checked).length;

  const renderItem = (item: WishlistItem): string => {
    const checkbox = item.checked ? "☑" : "☐";
    const opacity = item.checked ? "opacity: 0.6;" : "";
    const strikethrough = item.checked ? "text-decoration: line-through;" : "";
    const categoryEmoji = getCategoryEmoji(item.category);
    const receivedBadge = item.checked ? ' <span class="received">(received!)</span>' : "";

    return `<div class="item" style="${opacity}">
      <span class="checkbox">${checkbox}</span>
      <div class="item-content" style="${strikethrough}">
        <span>${categoryEmoji} ${item.name}</span>${receivedBadge}
        <div class="category">${item.category.charAt(0).toUpperCase() + item.category.slice(1)}</div>
      </div>
    </div>`;
  };

  const renderSection = (title: string, emoji: string, sectionItems: WishlistItem[], color: string): string => {
    if (sectionItems.length === 0) return "";
    const itemsHtml = sectionItems.map(renderItem).join("");
    return `<div class="section">
      <div class="section-header" style="background: ${color};">${emoji} ${title}</div>
      <div class="section-content">${itemsHtml}</div>
    </div>`;
  };

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Winter Wishlist</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    
    body {
      font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
      margin: 0;
      padding: 16px;
      background: linear-gradient(135deg, #1e3a5f 0%, #0f172a 100%);
      color: #e2e8f0;
      min-height: 100vh;
    }
    
    .container {
      max-width: 600px;
      margin: 0 auto;
    }
    
    .header {
      text-align: center;
      padding: 20px;
      background: rgba(255,255,255,0.05);
      border-radius: 12px;
      margin-bottom: 20px;
    }
    
    .header h1 {
      font-size: 1.8em;
      font-weight: 600;
      margin-bottom: 8px;
    }
    
    .header p {
      color: #94a3b8;
      font-size: 0.95em;
    }
    
    .section {
      margin-bottom: 16px;
      border-radius: 8px;
      overflow: hidden;
    }
    
    .section-header {
      color: white;
      padding: 10px 16px;
      font-weight: 600;
      font-size: 0.9em;
    }
    
    .section-content {
      background: rgba(0,0,0,0.2);
      padding: 8px;
    }
    
    .item {
      padding: 12px 16px;
      margin: 6px 0;
      background: rgba(255,255,255,0.08);
      border-radius: 8px;
      display: flex;
      align-items: center;
      gap: 12px;
    }
    
    .checkbox {
      font-size: 1.3em;
    }
    
    .item-content {
      flex: 1;
    }
    
    .category {
      font-size: 0.8em;
      color: #64748b;
      margin-top: 2px;
    }
    
    .received {
      color: #22c55e;
      font-size: 0.8em;
      margin-left: 8px;
    }
    
    .empty {
      text-align: center;
      color: #64748b;
      font-style: italic;
      padding: 40px 20px;
    }
    
    .footer {
      text-align: center;
      margin-top: 20px;
      padding: 16px;
      background: rgba(255,255,255,0.05);
      border-radius: 12px;
      color: #94a3b8;
      font-size: 0.9em;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🎄 Winter Wishlist</h1>
      <p>✨ Make your holiday wishes come true! ✨</p>
    </div>
    
    ${renderSection("HIGH PRIORITY", "🔴", high, "#dc2626")}
    ${renderSection("MEDIUM PRIORITY", "🟡", medium, "#ca8a04")}
    ${renderSection("LOW PRIORITY", "🟢", low, "#16a34a")}
    
    ${items.length === 0 ? '<div class="empty">Your wishlist is empty!<br>Add some items to get started. 🎁</div>' : ""}
    
    <div class="footer">
      📊 ${items.length} items | ✅ ${receivedCount} received<br>
      <span style="font-size: 0.85em; color: #475569;">❄️ Works in ChatGPT & Goose ❄️</span>
    </div>
  </div>

  <script>
    // Auto-resize for iframe containers (Goose & ChatGPT)
    if (window.ResizeObserver) {
      new ResizeObserver(entries => {
        entries.forEach(entry => {
          window.parent.postMessage({
            type: "ui-size-change",
            payload: { height: entry.contentRect.height + 50 }
          }, "*");
        });
      }).observe(document.documentElement);
    }
  </script>
</body>
</html>`;
}
