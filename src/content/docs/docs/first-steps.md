---
title: Primeros pasos
description: Un recorrido corto por CandleTui con la cuenta simulada.
---

Este recorrido usa precios inventados y la cuenta simulada, así que no necesitas red ni bróker.

## 1. Abre la demo

```bash
candletui --source demo
```

Arriba verás **DATOS SIMULADOS**. Esa etiqueta te dice siempre de dónde salen los precios.

## 2. Cambia el gráfico desde el chat

El cursor empieza en el chat. Escribe estas frases, con `Enter` después de cada una:

```
agrega una ema de 9
quita la ema de 50
pasa a 15m
```

Son instantáneas porque no pasan por la IA. Si tienes Claude Code o Codex, prueba también: «traza Fibonacci en el último tramo alcista y dime qué puntos usaste».

## 3. Prepara una orden

1. Pulsa `F5`.
2. Escribe `1%` en **Monto**: es lo que arriesgas, no lo que compras.
3. Con `Tab`, ve a **Stop** y pon un precio por debajo del actual.
4. Mira las líneas que aparecen en el gráfico y pulsa `Enter` para enviar.

![Orden con 1 % de riesgo, stop y objetivo marcados en el gráfico](../../../assets/es/orden.png)

La posición aparece en la cartera. La `×` la cierra.

## 4. Pasa a precios de mercado

```bash
candletui BTCUSDT --source binance --tf 1h
```

Son precios públicos de Binance y no hace falta cuenta. Las órdenes siguen siendo simuladas.

## Siguiente paso

- `F1` muestra la ayuda dentro de la app.
- [Teclas y comandos](/docs/commands/) los reúne todos.
- [Cuentas y brókers](/docs/brokers/), cuando quieras conectar el tuyo.
