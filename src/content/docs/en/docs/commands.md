---
title: Keys and commands
description: Reference for every key, chat command and command-line option.
---

Commands always work in Spanish and English, whatever language the app is in.

## Function keys

| Key | |
|---|---|
| `F1` | help |
| `F2` | symbol |
| `F3` | next timeframe |
| `F4` | indicators |
| `F5` | order |
| `F6` | chat |
| `F7` | agent, model and effort |
| `F8` | accounts |
| `F9` | journal |
| `Ctrl+Q` | quit |

## With the chart focused

`Tab` moves from the chat to the chart.

| Key | |
|---|---|
| `←` `→` | move |
| `+` `-` | zoom |
| `0` | go to the end |
| `[` `]` | previous or next timeframe |
| `f` `t` `p` `z` | Fibonacci, line, channel, zone |
| `n` `a` `v` `r` | level, arrow, vertical, risk and reward |
| `u` | undo |
| `b` `s` | buy, sell |
| `g` | chart as an image or with characters |
| `c` `o` | show or hide the chat, the portfolio |
| `space` `.` `<` `>` | [replay](/en/docs/testing/#replay-the-market) controls |
| `q` | quit |

## Chat commands

`Tab` completes the command you are typing.

| English | Spanish | What it does |
|---|---|---|
| `/help` | `/ayuda` | help |
| `/s BTCUSDT`, `/symbol` | `/s` | changes the symbol |
| `/search gold` | `/buscar` | finds symbols |
| `/tf 4h` | `/tf` | changes the timeframe |
| `/source mt5` | `/fuente` | changes where prices come from |
| `/ema` `/sma` `/bb` `/vwap` `/rsi` `/macd` `/atr` | same | adds an indicator |
| `/fib` | `/fib` | Fibonacci on the visible swing |
| `/level 95000 support` | `/nivel` | marks a price |
| `/zone 94000 95000` | `/zona` | marks a range |
| `/list` | `/lista` | indicators and drawings, with their names |
| `/remove rsi` | `/quitar` | removes one |
| `/undo` | `/deshacer` | undoes |
| `/clear` | `/borrar` | clears the drawings |
| `/buy 1%` | `/comprar` | opens the buy form |
| `/sell 1%` | `/vender` | opens the sell form |
| `/account NAME` | `/cuenta` | switches account |
| `/rules fundednext-2step` | `/reglas` | limits for the simulated account |
| `/journal` | `/diario` | opens the journal |
| `/note …` | `/nota` | adds a note to your last trade |
| `/export` | `/exportar` | saves the journal as CSV |
| `/alert price > 100000` | `/alerta` | creates an alert |
| `/alerts` | `/alertas` | lists alerts |
| `/remove-alert alert1` | `/quitar-alerta` | removes an alert |
| `/backtest crossover` | `/backtest cruce` | tests a strategy |
| `/replay 2026-12-01` | `/repetir` | replays the market |
| `/live` | `/vivo` | returns to the present |
| `/ai codex` | `/ia` | switches agent |
| `/model sonnet` | `/modelo` | switches model |
| `/new` | `/nuevo` | starts another conversation |
| `/language es` | `/idioma` | changes the language |
| `/quit` | `/salir` | closes CandleTui |

## When opening

```bash
candletui EURUSD --source mt5 --tf 15m
```

| Option | Short | What it does |
|---|---|---|
| `--tf` | `-t` | timeframe |
| `--source` | `-f` | `auto`, `binance`, `mt5` or `demo` |
| `--account` | `-c` | account to start with |
| `--ai` | `-a` | `claude` or `codex` |
| `--model` | `-m` | chat model |
| `--lang` | `-l` | `es` or `en`; it is remembered |
| `--hd`, `--no-hd` | | chart as an image or with characters |
| `--version` | | installed version |

## Other commands

| Command | Shortcut | What it does |
|---|---|---|
| `candletui doctor` | | checks the installation |
| `candletui account add` | `-aa` | adds an account |
| `candletui account list` | `-al` | lists accounts |
| `candletui account test NAME` | `-at` | demo test |
| `candletui account remove NAME` | `-ar` | deletes an account |
| `candletui account limits NAME` | | changes its limits |
| `candletui account enable-real NAME` | | enables real money |
| `candletui account disable-real NAME` | | locks it again |
| `candletui mcp` | | [MCP server](/en/docs/mcp/) |
