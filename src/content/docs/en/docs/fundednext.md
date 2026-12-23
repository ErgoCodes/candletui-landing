---
title: FundedNext
description: What FundedNext allows with CandleTui and which limits apply to each plan.
---

:::danger[CandleTui counts as an automated tool for them]
Ask their support before using it. If they read it differently, you can lose the account.
:::

This is our understanding of their December 2026 rules. They can change.

| Your account | What CandleTui allows |
|---|---|
| **Free Trial** | Read only: chart, positions, limits and analysis |
| **MT5, below 50,000 USD** | Trading, but only if you have bought their paid EA add-on |
| **MT5, from 50,000 USD** | Read only: they require trading by hand |
| **cTrader and Match-Trader** | Read only: they don't allow automation |

CandleTui doesn't check whether you have the add-on: buy it before trading.

## Use a Free Trial

In MT5 on your computer, sign in with the **investor password**, which can't trade either. Send orders from your phone and use CandleTui to watch and analyze.

## Add the account

```bash
candletui account add
```

Choose the `mt5` type and your plan under “Risk limits”. That sets these limits, the daily reset at the server's time and the mandatory stop:

| Plan | Daily loss | Total loss |
|---|---|---|
| Free Trial | 5% | 10% |
| Stellar 1-Step | 3% | 6% |
| Stellar 2-Step | 5% | 10% |
| Stellar Lite | 4% | 8% |
| Stellar Instant | no limit | 6%, rises with profits |

Check that they match your contract. You can make them stricter with `candletui account limits NAME`, but not looser.

## Practice without an account

```
/rules fundednext-2step
```

Applies that plan's limits to the simulated account.
