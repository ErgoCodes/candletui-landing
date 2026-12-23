---
title: Install
description: Requirements, installation, updating and uninstalling CandleTui.
---

## What you need

- **Linux or macOS.**
- **[uv](https://docs.astral.sh/uv/getting-started/installation/)**, which installs isolated Python programs.
- **For the AI chat:** Claude Code or Codex, signed in. Everything else works without them.
- **A terminal that shows images**, if you want the chart in high definition: Kitty, Ghostty or WezTerm, outside tmux. Others draw it with characters.

:::note[The code is still private]
For now, only people with access to the `ErgoCodes/candletui` repository can install it.
:::

## Install

```bash
git clone https://github.com/ErgoCodes/candletui.git
cd candletui
sh install.sh
```

It doesn't ask for administrator rights. When it finishes, it checks the installation for you.

If you don't want every broker connection, choose what to include:

| Command | Includes |
|---|---|
| `sh install.sh` | everything |
| `sh install.sh mt5` | MetaTrader 5 |
| `sh install.sh crypto` | Bybit and Binance |
| `sh install.sh ibkr` | Interactive Brokers |
| `sh install.sh none` | none of the above |

cTrader and Alpaca are always included.

## Check

```bash
candletui doctor
```

It tells you whether the chat is ready, whether your terminal shows images, whether the MetaTrader 5 bridge responds and which accounts you have. A `✓` is ready; a `·` is something optional that is missing.

If the terminal can't find `candletui`, run `uv tool update-shell` and open a new one.

## Update

```bash
cd candletui
git pull
sh install.sh
```

## Uninstall

```bash
uv tool uninstall candletui
```

Your data stays in `~/.local/share/candletui`, and your accounts and keys in `~/.config/candletui`. Delete those folders if you don't want to keep them, and revoke the keys on each broker's site.
