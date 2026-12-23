---
title: First steps
description: A short tour of CandleTui on the simulated account.
---

This tour uses invented prices and the simulated account, so you need neither a network nor a broker.

## 1. Open the demo

```bash
candletui --source demo
```

At the top you will see **SIMULATED DATA**. That label always tells you where prices come from.

## 2. Change the chart from the chat

The cursor starts in the chat. Type these phrases, pressing `Enter` after each one:

```
add a 9 ema
remove the 50 ema
switch to 15m
```

They are instant because they don't go through the AI. If you have Claude Code or Codex, also try “draw a Fibonacci on the last upswing and tell me which points you used”.

## 3. Prepare an order

1. Press `F5`.
2. Type `1%` in **Amount**: that is what you risk, not what you buy.
3. Use `Tab` to reach **Stop** and enter a price below the current one.
4. Look at the lines that appear on the chart and press `Enter` to send.

![Order with 1% risk, and the stop and target marked on the chart](../../../../assets/en/orden.png)

The position appears in the portfolio. The `×` closes it.

## 4. Switch to market prices

```bash
candletui BTCUSDT --source binance --tf 1h
```

These are public Binance prices and need no account. Orders are still simulated.

## Next step

- `F1` shows help inside the app.
- [Keys and commands](/en/docs/commands/) lists them all.
- [Accounts and brokers](/en/docs/brokers/), when you want to connect yours.
