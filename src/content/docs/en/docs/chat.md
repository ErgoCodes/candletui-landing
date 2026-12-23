---
title: Chat and models
description: What the chat does instantly, what the agent does and how to choose a model.
---

The chat has two speeds. Simple phrases run instantly, without AI. Claude Code or Codex answers the rest.

## Instantly

- “add a 9 ema”
- “remove the rsi”
- “switch to 15m”
- “undo”

They are recognized in Spanish and English. If CandleTui doesn't understand the whole phrase, it passes it to the agent instead of guessing.

## With the agent

- “draw a Fibonacci on the last upswing and tell me which points you used”
- “mark the London and New York opens”
- “prepare a buy with the stop below the last low”
- “tell me if the RSI drops below 30”
- “test buying when RSI crosses 30 with price above the 200 EMA”

The agent receives the chart's state with every message: indicators, drawings, alerts, your balance and your positions. `Esc` stops the answer.

:::note
The agent can leave an order written in the form. **It has no tool to send it or to close positions.**
:::

## Choose the agent, model and effort

`F7` opens the picker. You can also use commands:

```
/ai codex
/model sonnet
/new
```

Or choose when opening:

```bash
candletui ETHUSDT --ai claude --model haiku
```

The model list comes from each program, so you see the ones available to you. Switching models keeps the conversation, and each agent keeps its own.

For quick actions choose a light model or low effort; for analysis, a more powerful one.

## Your subscription or your API key

CandleTui uses your existing sign-in and removes `ANTHROPIC_API_KEY` and `OPENAI_API_KEY` from the chat's environment. If you would rather pay through the API:

```bash
CANDLETUI_USE_API_KEY=1 candletui
```

## What is sent

What you type, the chart's state, your balance and your positions go to Anthropic or OpenAI, depending on the agent. Your broker keys don't. More in [Security and privacy](/en/docs/security/).
