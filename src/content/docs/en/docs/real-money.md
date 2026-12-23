---
title: Enable real money
description: The demo test that unlocks real money, and how to lock it again.
---

Real money is locked by default. To unlock it, CandleTui has to show on a demo account that it handles orders correctly with your broker. **The program runs the test; you only start it.**

You don't need it to view charts or use the simulated account.

## 1. Start the test

Run it while the market is open, and watch your broker's platform at the same time.

```bash
candletui account test practice
```

`practice` is the name you gave your demo account. CandleTui:

1. places a limit order, checks that it is visible and cancels it;
2. buys the minimum size, with a stop and target if the broker supports them;
3. checks that the position matches the request;
4. closes it and looks for it in the history.

You will see a `✓` per step. If something fails, real money stays locked: **check the broker's platform for anything left open**.

To test with a specific symbol, add `--symbol BTC/USD`.

## 2. Enable the account

```bash
candletui account enable-real MY_ACCOUNT
```

It asks you to type the account name to confirm. From then on, every real order is also confirmed in a separate window.

:::caution
CandleTui is a young program with no external audit. Start with minimum sizes.
:::

## How long it lasts

The test is valid for 90 days per type of broker: the MT5 one covers your other MT5 accounts, but not Alpaca.

It also goes by market. On Alpaca, stocks and crypto are tested separately; on Interactive Brokers, stocks and currencies. Choose the market with `--symbol`.

You have to repeat it if a new version changes how orders are sent. **0.5.0 did: if you passed the test before, repeat it.** If it expires with something open, you can still close it.

## Funded accounts

They count as real money even if the server says “demo”, because you can lose the account. The test can't be run on them: use an ordinary demo. See also [FundedNext](/en/docs/fundednext/).

## Lock it again

```bash
candletui account disable-real MY_ACCOUNT
```
