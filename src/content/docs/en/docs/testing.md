---
title: Alerts, replay and backtesting
description: Price alerts, market replay and strategy tests.
---

## Alerts

```
/alert price > 100000
/alert rsi14 < 30
```

They fire once, when the condition starts being met, with a sound and a desktop notification if your system supports it.

:::caution
They only work **while CandleTui is open**. They don't replace a stop.
:::

`/alerts` lists them. `/remove-alert alert1` removes one, and `/remove-alert all` removes them all.

## Replay the market

```
/replay 2026-12-01
```

![Market replay running](../../../../assets/en/repeticion.png)

| Key | |
|---|---|
| `space` | play or pause |
| `.` | step one candle |
| `<` `>` | change speed |

`/live` returns to the present.

Neither you nor the AI sees anything after the current candle, and the order book is hidden. You can trade on a separate simulated account that starts from zero in each replay.

If the source doesn't keep candles that old, choose a more recent date or a higher timeframe.

## Test a strategy

| Command | Enters when |
|---|---|
| `/backtest crossover` | EMA 9 crosses EMA 21 |
| `/backtest breakout` | the close passes the high or low of 20 candles |
| `/backtest rsi` | RSI 14 rises above 30 or falls below 70 |

For another one, describe it to the agent in the chat.

![Backtest result in the chat](../../../../assets/en/backtest.png)

### How it calculates

- It decides at the candle's close and enters at the next open.
- If one candle touches both stop and target, the stop counts.
- By default: a 2 ATR stop, a target of twice the risk and 1% risk per trade.
- It charges a 0.05% fee and 0.02% slippage per side.

### How to read it

The result separates the first 70% of candles from the last 30%. If it only wins at the beginning, be suspicious. With fewer than 30 trades, almost everything is luck.

Something working in the past doesn't mean it will keep working.
