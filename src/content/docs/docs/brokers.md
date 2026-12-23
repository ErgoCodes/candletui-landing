---
title: Cuentas y brókers
description: Cómo añadir una cuenta y qué necesita cada bróker.
---

:::caution
Ninguna de estas conexiones se ha probado todavía contra el bróker real, solo contra servidores simulados. Empieza siempre por una cuenta demo.
:::

## Añadir una cuenta

```bash
candletui account add
```

Te va preguntando el tipo, un nombre corto, las claves y los límites de riesgo. También vale `candletui -aa`.

Después, ábrela con `candletui --account NOMBRE`, o cámbiala con `F8` dentro de la app.

## Qué necesita cada bróker

| Bróker | Qué necesitas | Límites |
|---|---|---|
| **MetaTrader 5** | MT5 abierto y el [puente](/docs/mt5-linux/) | — |
| **cTrader** | Una aplicación en [openapi.ctrader.com](https://openapi.ctrader.com) y un token con permiso de trading | Sin libro de órdenes |
| **Alpaca** | Clave y secreto. La cuenta *paper* es gratis | Acciones enteras. En cripto no admite stop adjunto ni cortos |
| **Bybit** | Clave de futuros USDT | Modo *one-way* |
| **Binance** | Clave de futuros USDT | Modo *one-way*. Sin stop en órdenes límite |
| **Interactive Brokers** | TWS o Gateway abierto, con la API activada | Solo acciones de EE. UU. y divisas cotizadas en USD. Sin libro de órdenes |

:::danger[Crea claves sin permiso de retiro]
Y, si el bróker lo permite, limitadas a tu IP. CandleTui las guarda **sin cifrar** en un archivo que solo puede leer tu usuario. Puedes evitarlo con [variables de entorno](/docs/security/#tus-claves).
:::

## Gestionar cuentas

| Comando | Qué hace |
|---|---|
| `candletui account list` | muestra las cuentas y si están bloqueadas |
| `candletui account limits NOMBRE` | cambia los límites de riesgo |
| `candletui account test NOMBRE` | hace la [prueba en demo](/docs/real-money/) |
| `candletui account remove NOMBRE` | borra la cuenta y sus claves de este equipo |

## Varias cuentas de MT5

Cada una queda unida a la primera que encuentre abierta. MT5 solo mantiene una sesión a la vez: cámbiala ahí antes de cambiarla con `F8`. Si no coinciden, CandleTui no lee ni envía nada.

## B3 (Brasil)

No hay API abierta directa. La vía es una corredora que ofrezca MetaTrader 5 para B3: abre ese MT5 y el puente, y añade una cuenta de tipo `mt5`. Los símbolos son los de la corredora, como `WINFUT` o `PETR4`. Pídele una cuenta demo para la prueba.
