> 🚀 **free trading signals — daily picks** — [start here](https://194-242-56-10.sslip.io/m/gh)

# MarketPulse

A self-hosted stock research web app with a Bloomberg Terminal feel. AI comes from Claude Code running in your terminal.

## What it does

- **Stock Analyzer** — a full research page for each ticker: live quote, candlestick chart (TradingView Lightweight Charts), technicals (RSI, MACD, Bollinger Bands, SMAs), fundamentals, analyst ratings, earnings history, insider activity, news, bull/bear signals, and a Research Report.
- **Market Dashboard** — indices, sector heatmap, top movers, market status, and a news feed.
- **Watchlist** — a curated set of tech/AI positions with thesis, catalysts, and risk levels.
- **News Feed** — market news with sentiment scores.
- **Claude Code integration** — the app writes context files that Claude Code reads to produce AI-powered analysis and, optionally, to trade through Robinhood MCP.

## Quick start

```bash
git clone <your-repo-url>
cd marketpulse
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000 — the first run prompts you for a **free Finnhub API key**. MarketPulse uses **real market data only — there is no demo/mock mode**, so you'll need a key before the app loads. (Prices and charts come from Yahoo; Finnhub supplies fundamentals, ratings, earnings, insider activity, and news.)

> **Want the full setup (data, real-money trading, notifications)?** Work through [`SETUP.md`](./SETUP.md) — the operator checklist covering everything needed to make the system fully functional, plus the per-session checklist that any Claude Code agent runs.

## API Keys

### Finnhub (required — the free tier is generous)

Without a key the app won't load — the first-run screen asks for one.

1. Sign up at https://finnhub.io
2. Copy your API key
3. Paste it into the first-run setup screen (or `/settings`), which saves it to `.env.local`.
   You can also set it directly:
   ```
   FINNHUB_API_KEY=your_key_here
   ```

The free tier includes: real-time quotes, candles, company profile, financials, earnings, insider transactions, analyst ratings, and news. **There is no mock/demo mode** — missing data shows as "unavailable" and is never fabricated.

## Claude Code (AI layer)

MarketPulse doesn't use an AI API key. Claude Code running in your terminal **is** the AI.

```bash
npm install -g @anthropic-ai/claude-code
claude
```

When you open a stock page, the app writes `context/stock-TICKER.json`. Copy the generated prompt from the stock page and paste it into your Claude Code session.

## Robinhood MCP (optional trading)

Setup instructions live in `/settings` inside the app. **All trading uses real money** — there is no paper/simulated mode. An order is placed only when the trading **mode** allows it (not `off`/`halt`), the Robinhood MCP heartbeat is live, the agent has synced your portfolio, and the order clears the Trade Fence. See [`SETUP.md`](./SETUP.md).

## Tech stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS + shadcn/ui |
| Charts | Lightweight Charts (TradingView) |
| Database | SQLite + Drizzle ORM |
| Data | Yahoo (quotes/charts/targets/movers) + Finnhub (fundamentals/news; required) |
| AI | Claude Code (terminal) |

## Routes

| Route | Description |
|-------|-------------|
| `/` | → redirect to dashboard |
| `/dashboard` | Market overview |
| `/analyze/[ticker]` | Stock analyzer (anchor feature) |
| `/watchlist` | Tech watchlist |
| `/news` | News feed |
| `/portfolio` | Portfolio (requires Robinhood MCP) |
| `/settings` | API keys, Claude Code setup |

## Disclaimer
**Not financial advice.** All data is for informational purposes only. Research signals are model-generated opinions, not investment recommendations. Always consult a licensed financial advisor.

**Real-money trading is at your own risk.** MarketPulse has no paper/simulated mode — every order placed through the trading feature uses real funds in your connected Robinhood account. The authors accept no liability for losses. The optional trading feature uses Robinhood's **official Agentic Trading MCP** (`agent.robinhood.com/mcp/trading`, per Robinhood's "Connect your AI agent" docs); you're still responsible for complying with Robinhood's terms. Trading is **off by default** (`mode: off`) — you must explicitly set a mode (Confirm or Autopilot) before anything can place.

**Localhost only.** The app has no authentication. Run it locally and never expose the port to the internet; anyone who can reach it can move real money. See [`SETUP.md`](./SETUP.md) for the full security/secrets notes.


---

### 📡 Follow

free trading signals — daily picks → https://194-242-56-10.sslip.io/m/gh
