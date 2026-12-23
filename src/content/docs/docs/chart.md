---
title: Gráfico y dibujos
description: Símbolos, temporalidades, indicadores y dibujos en CandleTui.
---

## Elegir qué ves

| Quiero | Tecla | Comando |
|---|---|---|
| Otro símbolo | `F2` | `/s ETHUSDT` |
| Buscar un símbolo | `F2` | `/buscar oro` |
| Otra temporalidad | `F3`, o `[` y `]` | `/tf 4h` |
| Indicadores | `F4` | `/ema 50` |

Hay ocho temporalidades: `1m`, `5m`, `15m`, `30m`, `1h`, `4h`, `1d` y `1w`. Las barras de arriba también responden al ratón.

## De dónde salen los precios

Se elige con `--source` al abrir, o con `/fuente` dentro.

| Fuente | Qué es |
|---|---|
| `binance` | precios públicos, sin cuenta |
| `mt5` | tu MetaTrader 5, a través del [puente](/docs/mt5-linux/) |
| `demo` | precios inventados, sin red |

Si no eliges ninguna, usa MT5 cuando el puente está abierto y Binance cuando no. El libro de órdenes aparece solo si la fuente lo ofrece.

Las horas son UTC, salvo en MT5, que da la hora del servidor del bróker.

## Indicadores

| Comando | Indicador | Valores habituales |
|---|---|---|
| `/ema` | media exponencial | 20 |
| `/sma` | media simple | 50 |
| `/bb` | bandas de Bollinger | 20 y 2 |
| `/vwap` | VWAP | — |
| `/rsi` | RSI | 14 |
| `/macd` | MACD | 12, 26 y 9 |
| `/atr` | ATR | 14 |

Los números van detrás: `/ema 200`, `/macd 8 21 5`. Para quitar uno, usa su nombre: `/quitar ema200`. `/lista` muestra todos los nombres.

## Dibujar

`Tab` pasa del chat al gráfico. Pulsa la letra del dibujo y marca los puntos con clics, que se ajustan al máximo o mínimo cercano.

| Tecla | Dibujo |
|---|---|
| `f` | Fibonacci |
| `t` | línea de tendencia |
| `p` | canal |
| `z` | zona |
| `n` | nivel |
| `a` | flecha |
| `v` | línea vertical |
| `r` | riesgo y beneficio |

`Esc` cancela un dibujo a medias y `u` deshace el último cambio. `/borrar` quita todos los dibujos.

También puedes dibujar con comandos: `/fib` traza el tramo visible, `/nivel 95000 soporte` marca un precio y `/zona 94000 95000`, un rango.

Los dibujos se guardan por símbolo.
