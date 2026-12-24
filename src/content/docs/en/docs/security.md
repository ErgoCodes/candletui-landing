---
title: Security and privacy
description: What CandleTui guarantees, what it doesn't cover, where it keeps your keys and what data leaves your computer.
---

## What it guarantees

| Guarantee | How |
|---|---|
| The chat AI can't send or close orders | No tool does it: it only fills in the form |
| The chat AI can't reach your files or other MCP servers | It opens without a terminal, without files and only with CandleTui's tools |
| The chat AI doesn't see your keys | They are removed from its environment |
| Real money is locked by default | You must [pass the demo test](/en/docs/real-money/) and type the account name. The permission is read again before every send |
| A real order doesn't go out by accident | Separate window where `Enter` isn't enough. Price and risk are checked again when you accept |
| An order is never sent twice | It carries a unique tag. If the answer is lost, the tag is looked up at the broker and the order is never resent |
| No trading blind | After 12 seconds without news from the broker, new orders are blocked |
| Loss limits are respected | They are checked before every order, with a 10% reserve, and require a stop |
| A link in the chat doesn't open by itself | It shows the full address and asks first. Only `https` |

## What it doesn't cover

- **Limits don't close positions.** They only prevent opening more, and don't stop orders sent from another platform.
- **A stop doesn't guarantee the price.** On a gap you can lose more than calculated.
- **The AI can be wrong** in an analysis or when filling in an order. Read it before sending.
- **The MT5 bridge has no password.** Any program on your computer that reaches port 18812 can trade your account. Open it only with `--host 127.0.0.1` and close it when you finish. Take the same care with the TWS API.
- **Codex's isolation depends on what it reports.** CandleTui checks the settings it knows about, and if Codex doesn't confirm them the chat doesn't open. A new Codex feature might not be among them.

## Your keys

They are in `~/.config/candletui/claves.json`, **unencrypted** and readable only by your user. Any program you run can read them.

To keep them off disk, use environment variables with the account name in capitals and `_` instead of `-`. For an account called `my-alpaca`:

```bash
export CANDLETUI_MY_ALPACA_KEY=…
export CANDLETUI_MY_ALPACA_SECRET=…
```

Create keys without withdrawal permission and restricted to your IP. If you suspect anything, revoke them on the broker's site.

## What leaves your computer

- **To Anthropic or OpenAI**, depending on the agent, with every message: what you type, the chart with your drawings, the account name and whether it is real, your equity, limits, positions, pending orders and alerts. If the AI looks them up, also up to 500 candles, an image of the chart and your journal, **including your notes**. To avoid sending it, don't use the chat.
- **To your broker or Binance:** price requests and your orders.

## What this website measures

This is only about the website, not the app. It uses Vercel Web Analytics and Speed Insights, without cookies, to see which pages are visited and how long they take to load. Vercel records the page, where you came from, your approximate location, and your browser, system, device type and network speed. To count visitors it uses an identifier that changes every 24 hours.

## Where your data is stored

| Folder | Contents |
|---|---|
| `~/.config/candletui` | accounts, keys and passed tests |
| `~/.local/share/candletui` | settings, drawings, simulated account and journal |

## Report a problem

Don't publish the details. Use “Report a vulnerability” in the *Security* tab of the CandleTui repository.
