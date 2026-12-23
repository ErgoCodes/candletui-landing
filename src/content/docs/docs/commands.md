---
title: Teclas y comandos
description: Referencia de todas las teclas, comandos del chat y opciones de la línea de comandos.
---

Los comandos funcionan siempre en español y en inglés, sea cual sea el idioma de la app.

## Teclas de función

| Tecla | |
|---|---|
| `F1` | ayuda |
| `F2` | símbolo |
| `F3` | siguiente temporalidad |
| `F4` | indicadores |
| `F5` | orden |
| `F6` | chat |
| `F7` | agente, modelo y esfuerzo |
| `F8` | cuentas |
| `F9` | diario |
| `Ctrl+Q` | salir |

## Con el gráfico enfocado

`Tab` pasa del chat al gráfico.

| Tecla | |
|---|---|
| `←` `→` | mover |
| `+` `-` | zoom |
| `0` | ir al final |
| `[` `]` | temporalidad anterior o siguiente |
| `f` `t` `p` `z` | Fibonacci, línea, canal, zona |
| `n` `a` `v` `r` | nivel, flecha, vertical, riesgo y beneficio |
| `u` | deshacer |
| `b` `s` | comprar, vender |
| `g` | gráfico como imagen o con caracteres |
| `c` `o` | mostrar u ocultar el chat, la cartera |
| `espacio` `.` `<` `>` | controles de la [repetición](/docs/testing/#repetir-el-mercado) |
| `q` | salir |

## Comandos del chat

`Tab` completa el comando que estás escribiendo.

| Español | Inglés | Qué hace |
|---|---|---|
| `/ayuda` | `/help` | ayuda |
| `/s BTCUSDT` | `/symbol` | cambia el símbolo |
| `/buscar oro` | `/search` | busca símbolos |
| `/tf 4h` | `/tf` | cambia la temporalidad |
| `/fuente mt5` | `/source` | cambia de dónde salen los precios |
| `/ema` `/sma` `/bb` `/vwap` `/rsi` `/macd` `/atr` | igual | añade un indicador |
| `/fib` | `/fib` | Fibonacci del tramo visible |
| `/nivel 95000 soporte` | `/level` | marca un precio |
| `/zona 94000 95000` | `/zone` | marca un rango |
| `/lista` | `/list` | indicadores y dibujos, con sus nombres |
| `/quitar rsi` | `/remove` | quita uno |
| `/deshacer` | `/undo` | deshace |
| `/borrar` | `/clear` | borra los dibujos |
| `/comprar 1%` | `/buy` | abre el formulario de compra |
| `/vender 1%` | `/sell` | abre el formulario de venta |
| `/cuenta NOMBRE` | `/account` | cambia de cuenta |
| `/reglas fundednext-2step` | `/rules` | límites de la cuenta simulada |
| `/diario` | `/journal` | abre el diario |
| `/nota …` | `/note` | anota tu última operación |
| `/exportar` | `/export` | guarda el diario en CSV |
| `/alerta precio > 100000` | `/alert` | crea una alerta |
| `/alertas` | `/alerts` | lista las alertas |
| `/quitar-alerta alerta1` | `/remove-alert` | quita una alerta |
| `/backtest cruce` | `/backtest crossover` | prueba una estrategia |
| `/repetir 2026-12-01` | `/replay` | repite el mercado |
| `/vivo` | `/live` | vuelve al presente |
| `/ia codex` | `/ai` | cambia de agente |
| `/modelo sonnet` | `/model` | cambia de modelo |
| `/nuevo` | `/new` | empieza otra conversación |
| `/idioma en` | `/language` | cambia el idioma |
| `/salir` | `/quit` | cierra CandleTui |

## Al abrir

```bash
candletui EURUSD --source mt5 --tf 15m
```

| Opción | Corta | Qué hace |
|---|---|---|
| `--tf` | `-t` | temporalidad |
| `--source` | `-f` | `auto`, `binance`, `mt5` o `demo` |
| `--account` | `-c` | cuenta con la que empezar |
| `--ai` | `-a` | `claude` o `codex` |
| `--model` | `-m` | modelo del chat |
| `--lang` | `-l` | `es` o `en`; se recuerda |
| `--hd`, `--no-hd` | | gráfico como imagen o con caracteres |
| `--version` | | versión instalada |

## Otros comandos

| Comando | Atajo | Qué hace |
|---|---|---|
| `candletui doctor` | | comprueba la instalación |
| `candletui account add` | `-aa` | añade una cuenta |
| `candletui account list` | `-al` | lista las cuentas |
| `candletui account test NOMBRE` | `-at` | prueba en demo |
| `candletui account remove NOMBRE` | `-ar` | borra una cuenta |
| `candletui account limits NOMBRE` | | cambia sus límites |
| `candletui account enable-real NOMBRE` | | activa el dinero real |
| `candletui account disable-real NOMBRE` | | lo vuelve a bloquear |
| `candletui mcp` | | [servidor MCP](/docs/mcp/) |
