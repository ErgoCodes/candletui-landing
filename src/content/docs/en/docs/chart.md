---
title: Chart and drawings
description: Symbols, timeframes, indicators and drawings in CandleTui.
---

## Choose what you see

| I want | Key | Command |
|---|---|---|
| Another symbol | `F2` | `/s ETHUSDT` |
| To find a symbol | `F2` | `/search gold` |
| Another timeframe | `F3`, or `[` and `]` | `/tf 4h` |
| Indicators | `F4` | `/ema 50` |

There are eight timeframes: `1m`, `5m`, `15m`, `30m`, `1h`, `4h`, `1d` and `1w`. The bars at the top also respond to the mouse.

## Where prices come from

Choose with `--source` when opening, or `/source` inside.

| Source | What it is |
|---|---|
| `binance` | public prices, no account |
| `mt5` | your MetaTrader 5, through the [bridge](/en/docs/mt5-linux/) |
| `demo` | invented prices, no network |

If you don't choose one, it uses MT5 when the bridge is open and Binance when it isn't. The order book appears only if the source provides one.

Times are UTC, except on MT5, which gives the broker server's time.

## Indicators

| Command | Indicator | Usual values |
|---|---|---|
| `/ema` | exponential moving average | 20 |
| `/sma` | simple moving average | 50 |
| `/bb` | Bollinger bands | 20 and 2 |
| `/vwap` | VWAP | — |
| `/rsi` | RSI | 14 |
| `/macd` | MACD | 12, 26 and 9 |
| `/atr` | ATR | 14 |

Numbers go after the name: `/ema 200`, `/macd 8 21 5`. To remove one, use its name: `/remove ema200`. `/list` shows every name.

## Draw

`Tab` moves from the chat to the chart. Press the drawing's letter and mark the points with clicks, which snap to the nearby high or low.

| Key | Drawing |
|---|---|
| `f` | Fibonacci |
| `t` | trend line |
| `p` | channel |
| `z` | zone |
| `n` | level |
| `a` | arrow |
| `v` | vertical line |
| `r` | risk and reward |

`Esc` cancels a half-finished drawing and `u` undoes the last change. `/clear` removes every drawing.

You can also draw with commands: `/fib` traces the visible swing, `/level 95000 support` marks a price and `/zone 94000 95000` marks a range.

Drawings are saved per symbol.
