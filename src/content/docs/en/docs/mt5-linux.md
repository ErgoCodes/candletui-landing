---
title: MetaTrader 5 on Linux
description: How to connect MetaTrader 5 to CandleTui on Linux, using Wine and a bridge.
---

MT5 only has a Python API on Windows. On Linux it runs with Wine, and [mt5linux](https://github.com/lucas-campagna/mt5linux) acts as a bridge:

```
CandleTui (Linux)  ⇄  127.0.0.1:18812  ⇄  Windows Python in Wine  ⇄  MT5
```

:::caution
This guide has not been tested with a real MT5. CandleTui's side has been tested with the bridge and a simulated MT5.
:::

## Set up, once

Everything goes in the same Wine prefix as MT5. The official Linux installer uses `~/.mt5`; if yours is different, change it.

```bash
export WINEPREFIX=~/.mt5
wget https://www.python.org/ftp/python/3.12.10/python-3.12.10-amd64.exe
wine python-3.12.10-amd64.exe /quiet PrependPath=1
wine python -m pip install MetaTrader5 mt5linux
```

## Every time you use it

1. Open MT5 and sign in. Start with a **demo account**.
2. Open the bridge and leave it running:

   ```bash
   WINEPREFIX=~/.mt5 wine python -m mt5linux --host 127.0.0.1 -p 18812
   ```

3. In another terminal, check the connection and open CandleTui:

   ```bash
   candletui doctor
   candletui --source mt5
   ```

:::danger[Don't remove `--host 127.0.0.1`]
The bridge runs any code it receives and asks for no password. Without that option it listens on every network, including a VPN. Close it when you aren't using it.
:::

## If something fails

| Message | What to do |
|---|---|
| `wine: cannot find python` | Open a new terminal, or use the full path of `python.exe` inside `~/.mt5/drive_c/` |
| `ucrtbase` or numpy error | Update Wine, or try `wine python -m pip install "numpy<2"` |
| “The bridge responds, but MT5 doesn't” | MT5 is closed, signed out or in another Wine prefix |
| “Your broker doesn't have…” | Names vary by broker. Look it up with `/search EUR` |

To trade from there, continue with [Accounts and brokers](/en/docs/brokers/).
