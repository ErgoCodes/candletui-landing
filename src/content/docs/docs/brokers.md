---
title: Cuentas y brókers
description: Cómo añadir una cuenta y qué necesita cada bróker.
---

:::caution
Solo Alpaca ha completado la [prueba en demo](/docs/real-money/): en una cuenta *paper* y con `BTC/USD`. Con acciones de Alpaca y con los demás brókers falta completarla, y ninguna conexión se ha probado con dinero real. Empieza siempre por una cuenta demo.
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
| **Alpaca** | Clave y secreto. La cuenta *paper* es gratis | Acciones enteras. En cripto no admite stop adjunto ni cortos, así que solo se puede operar [sin límites de riesgo](#límites-de-riesgo) |
| **Bybit** | Clave de futuros USDT | Modo *one-way* |
| **Binance** | Clave de futuros USDT | Modo *one-way*. Sin stop en órdenes límite. El stop va en otra orden: si se pierde la respuesta de la entrada, se pone en cuanto se confirma que entró |
| **Interactive Brokers** | TWS o Gateway abierto, con la API activada | Cuenta con USD como divisa base. Solo acciones de EE. UU. y divisas cotizadas en USD. Sin libro de órdenes |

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

## Límites de riesgo

Con cualquier límite puesto, cada orden necesita un stop. Para operar cripto en Alpaca, que no lo admite, hay que quitarlos con `candletui account limits NOMBRE`: riesgo por operación en 0 y los otros dos vacíos.

## Varias cuentas de MT5

Cada una queda unida a la primera que encuentre abierta. MT5 solo mantiene una sesión a la vez: cámbiala ahí antes de cambiarla con `F8`. Si no coinciden, CandleTui no lee ni envía nada.

## Varias cuentas en Interactive Brokers

Si tu usuario tiene más de una, escribe su número al añadirla. Si no es una de las abiertas, la orden no se envía.

## B3 (Brasil)

No hay API abierta directa. La vía es una corredora que ofrezca MetaTrader 5 para B3: abre ese MT5 y el puente, y añade una cuenta de tipo `mt5`. Los símbolos son los de la corredora, como `WINFUT` o `PETR4`. Pídele una cuenta demo para la prueba.
