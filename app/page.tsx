export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-6xl font-bold mb-4">🎄 Winter Wishlist</h1>
          <p className="text-xl text-slate-300">
            A cross-platform MCP UI app that works in both{" "}
            <span className="text-green-400 font-semibold">ChatGPT</span> and{" "}
            <span className="text-orange-400 font-semibold">Goose</span>!
          </p>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white/5 backdrop-blur rounded-2xl p-6 border border-white/10">
            <h2 className="text-2xl font-semibold mb-4">✨ Features</h2>
            <ul className="space-y-3 text-slate-300">
              <li>📝 Add items with categories & priorities</li>
              <li>👀 View your wishlist with beautiful UI</li>
              <li>✅ Mark items as received</li>
              <li>🗑️ Remove items you no longer want</li>
              <li>🔄 Real-time sync across platforms</li>
            </ul>
          </div>

          <div className="bg-white/5 backdrop-blur rounded-2xl p-6 border border-white/10">
            <h2 className="text-2xl font-semibold mb-4">🎯 Categories</h2>
            <div className="grid grid-cols-2 gap-3 text-slate-300">
              <div>🎮 Toys</div>
              <div>🧥 Clothing</div>
              <div>📚 Books</div>
              <div>🍪 Food</div>
              <div>🎄 Decorations</div>
              <div>🎁 Other</div>
            </div>
          </div>
        </div>

        {/* Connection Instructions */}
        <div className="bg-white/5 backdrop-blur rounded-2xl p-8 border border-white/10 mb-16">
          <h2 className="text-3xl font-semibold mb-6 text-center">🔌 Connect</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* ChatGPT */}
            <div>
              <h3 className="text-xl font-semibold text-green-400 mb-4">ChatGPT</h3>
              <ol className="space-y-2 text-slate-300 text-sm">
                <li>1. Go to <strong>Settings → Connectors → Create</strong></li>
                <li>2. Add your MCP server URL:</li>
                <li className="bg-black/30 rounded px-3 py-2 font-mono text-xs break-all">
                  {typeof window !== 'undefined' ? window.location.origin : 'https://your-app.vercel.app'}/mcp
                </li>
                <li>3. Start chatting! Try: &quot;Add warm mittens to my wishlist&quot;</li>
              </ol>
            </div>

            {/* Goose */}
            <div>
              <h3 className="text-xl font-semibold text-orange-400 mb-4">Goose</h3>
              <ol className="space-y-2 text-slate-300 text-sm">
                <li>1. Use the <strong>stdio version</strong> from the repo</li>
                <li>2. Add to <code className="bg-black/30 px-1 rounded">~/.config/goose/config.yaml</code></li>
                <li>3. Or run: <code className="bg-black/30 px-1 rounded">goose configure</code></li>
                <li>4. Start chatting! Try: &quot;Show my wishlist&quot;</li>
              </ol>
            </div>
          </div>
        </div>

        {/* MCP Endpoint */}
        <div className="text-center">
          <p className="text-slate-400 mb-2">MCP Server Endpoint:</p>
          <code className="bg-black/30 px-4 py-2 rounded-lg text-green-400 font-mono">
            /mcp
          </code>
        </div>

        {/* Footer */}
        <div className="text-center mt-16 text-slate-500 text-sm">
          <p>Built with ❄️ for the Advent of AI Challenge</p>
          <p className="mt-2">
            <a 
              href="https://github.com/blackgirlbytes/winter-wishlist" 
              className="text-blue-400 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              View on GitHub
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
