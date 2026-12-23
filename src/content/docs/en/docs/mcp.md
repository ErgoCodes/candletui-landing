---
title: MCP server
description: Control CandleTui from your own Claude Code or Codex session.
---

Your usual Claude Code or Codex session can drive the chart you have open in another window.

## Connect it

```bash
claude mcp add --scope user candletui -- candletui mcp
```

```bash
codex mcp add candletui -- candletui mcp
```

Keep CandleTui open while you use it: the server only forwards requests to the app.

## Tools

| Tool | What it does |
|---|---|
| `get_chart` | reads the state and up to 500 candles |
| `see_chart` | captures the chart as an image |
| `search_symbols` | finds symbols |
| `set_chart` | changes symbol and timeframe |
| `update_indicators` | adds and removes indicators |
| `draw`, `remove_drawings` | draws and removes drawings |
| `prepare_order` | writes an order in the form, **without sending it** |
| `add_alert`, `remove_alert` | manages alerts |
| `backtest` | tests a strategy |
| `journal` | reads the account's journal |

None of them sends orders, closes positions or changes limits.

## How it differs from the app's chat

The chat's agent only has these tools. Your usual session also keeps its own: terminal, files and other MCP servers. If one of those servers belongs to your broker, your agent could trade through it, outside CandleTui's control.

Communication goes through a socket only your user can open. It opens no network ports.
