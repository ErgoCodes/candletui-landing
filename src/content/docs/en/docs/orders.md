---
title: Orders and risk
description: How to prepare, send and close orders, and how loss limits work.
---

## Prepare and send

`F5` opens the form. With the chart focused, `b` starts a buy and `s` a sell.

| Field | What to enter |
|---|---|
| **Amount** | a size, or a risk such as `1%` |
| **Price** | empty to trade at market; a price for a limit order |
| **Stop** | the price where you accept the loss |
| **Target** | the price where you take the profit |

`Enter` sends and `Esc` discards. On a real-money account a confirmation window also opens: `Enter` doesn't accept it, you must press `E`. It ignores the first second and expires after 30.

Prices can use a decimal point or comma: `1.1055` or `1,1055`. If a number can be read two ways, such as `1,105`, the order isn't sent and CandleTui tells you what they are.

## Work out the size from a percentage

Type `1%` and a stop. CandleTui works out the size that would lose 1% of the balance if the stop is hit, always rounding down.

It is an estimate: if price gaps past your stop, you can lose more.

## Close

The `×` in the portfolio closes the position. You can close even when limits have blocked new orders.

## Loss limits

Each account can have a maximum risk per trade, a maximum loss per day and a maximum total loss. They are checked before every order. With any of them set, **every order needs a stop**.

- The block arrives **slightly before** the limit: a 10% reserve is kept for slippage.
- If you reach the daily limit, the block lasts until the next day even if you recover.
- Limits **don't close positions** or stop orders sent from another platform.

`F8` shows what you can lose today in each account. Limits are changed outside the app, so you don't loosen them in the heat of the moment:

```bash
candletui account limits NAME
```

## The simulated account

It starts with 10,000 per price source. It charges no fees, spread or slippage, so real results would be worse.

It has no limits, unless you want to practice with a challenge's: `/rules fundednext-2step`. `/rules own` removes them again.

## Journal

`F9` shows the result per day, statistics and closed trades.

- `/note got in late` adds a note to your last trade.
- `/export` saves every trade to a CSV in your home folder.
