---
title: Accounts and brokers
description: How to add an account and what each broker needs.
---

:::caution
Only Alpaca has completed the [demo test](/en/docs/real-money/): on a *paper* account and with `BTC/USD`. It has yet to be completed with Alpaca stocks and with the other brokers, and no connection has been tested with real money. Always start with a demo account.
:::

## Add an account

```bash
candletui account add
```

It asks for the type, a short name, the keys and the risk limits. `candletui -aa` also works.

Then open it with `candletui --account NAME`, or switch with `F8` inside the app.

## What each broker needs

| Broker | What you need | Limits |
|---|---|---|
| **MetaTrader 5** | MT5 open and the [bridge](/en/docs/mt5-linux/) | — |
| **cTrader** | An application at [openapi.ctrader.com](https://openapi.ctrader.com) and a token with trading permission | No order book |
| **Alpaca** | Key and secret. The *paper* account is free | Whole shares. Crypto has no attached stop and no shorts, so you can only trade it [without risk limits](#risk-limits) |
| **Bybit** | USDT futures key | *One-way* mode |
| **Binance** | USDT futures key | *One-way* mode. No stop on limit orders. The stop goes in a separate order: if the answer to the entry is lost, it is placed as soon as the entry is confirmed |
| **Interactive Brokers** | TWS or Gateway open, with the API enabled | Account with USD as its base currency. Only US stocks and currencies quoted in USD. No order book |

:::danger[Create keys without withdrawal permission]
And, if the broker allows it, restricted to your IP. CandleTui stores them **unencrypted** in a file only your user can read. You can avoid that with [environment variables](/en/docs/security/#your-keys).
:::

## Manage accounts

| Command | What it does |
|---|---|
| `candletui account list` | shows your accounts and whether they are locked |
| `candletui account limits NAME` | changes the risk limits |
| `candletui account test NAME` | runs the [demo test](/en/docs/real-money/) |
| `candletui account remove NAME` | deletes the account and its keys from this computer |

## Risk limits

With any limit set, every order needs a stop. To trade crypto on Alpaca, which doesn't support one, remove them with `candletui account limits NAME`: risk per trade at 0 and the other two empty.

## Several MT5 accounts

Each one is tied to the first account it finds open. MT5 keeps only one session at a time: switch it there before switching with `F8`. If they don't match, CandleTui reads and sends nothing.

## Several Interactive Brokers accounts

If your user has more than one, enter its number when you add it. If it isn't one of the open ones, the order isn't sent.

## B3 (Brazil)

There is no direct open API. The way in is a brokerage that offers MetaTrader 5 for B3: open that MT5 and the bridge, and add an `mt5` account. Symbols are the brokerage's own, such as `WINFUT` or `PETR4`. Ask it for a demo account for the test.
