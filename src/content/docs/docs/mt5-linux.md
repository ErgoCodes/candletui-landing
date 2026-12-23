---
title: MetaTrader 5 en Linux
description: Cómo conectar MetaTrader 5 con CandleTui en Linux, usando Wine y un puente.
---

MT5 solo tiene API de Python en Windows. En Linux corre con Wine, y [mt5linux](https://github.com/lucas-campagna/mt5linux) hace de puente:

```
CandleTui (Linux)  ⇄  127.0.0.1:18812  ⇄  Python de Windows en Wine  ⇄  MT5
```

:::caution
Esta guía no se ha probado con un MT5 real. La parte de CandleTui sí se ha probado con el puente y un MT5 simulado.
:::

## Preparar, una sola vez

Todo va en el mismo prefijo de Wine que MT5. El instalador oficial para Linux usa `~/.mt5`; si el tuyo es otro, cámbialo.

```bash
export WINEPREFIX=~/.mt5
wget https://www.python.org/ftp/python/3.12.10/python-3.12.10-amd64.exe
wine python-3.12.10-amd64.exe /quiet PrependPath=1
wine python -m pip install MetaTrader5 mt5linux
```

## Cada vez que lo uses

1. Abre MT5 e inicia sesión. Empieza con una **cuenta demo**.
2. Abre el puente y déjalo corriendo:

   ```bash
   WINEPREFIX=~/.mt5 wine python -m mt5linux --host 127.0.0.1 -p 18812
   ```

3. En otra terminal, comprueba la conexión y abre CandleTui:

   ```bash
   candletui doctor
   candletui --source mt5
   ```

:::danger[No quites `--host 127.0.0.1`]
El puente ejecuta cualquier código que reciba y no pide contraseña. Sin esa opción escucha en todas las redes, también en una VPN. Ciérralo cuando no lo uses.
:::

## Si algo falla

| Mensaje | Qué hacer |
|---|---|
| `wine: cannot find python` | Abre una terminal nueva, o usa la ruta completa de `python.exe` dentro de `~/.mt5/drive_c/` |
| Error de `ucrtbase` o de numpy | Actualiza Wine, o prueba `wine python -m pip install "numpy<2"` |
| «El puente responde, pero MT5 no» | MT5 está cerrado, sin sesión o en otro prefijo de Wine |
| «Tu broker no tiene…» | Los nombres cambian según el bróker. Búscalo con `/buscar EUR` |

Para operar desde ahí, sigue con [Cuentas y brókers](/docs/brokers/).
