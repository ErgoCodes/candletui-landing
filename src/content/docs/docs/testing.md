---
title: Alertas, repetición y backtesting
description: Avisos de precio, repetición de mercado y pruebas de estrategias.
---

## Alertas

```
/alerta precio > 100000
/alerta rsi14 < 30
```

Avisan una vez, cuando la condición empieza a cumplirse, con un sonido y una notificación del escritorio si tu sistema la admite.

:::caution
Solo funcionan **mientras CandleTui está abierta**. No sustituyen a un stop.
:::

`/alertas` las lista. `/quitar-alerta alerta1` quita una, y `/quitar-alerta todas`, todas.

## Repetir el mercado

```
/repetir 2026-12-01
```

![Repetición de mercado en marcha](../../../assets/es/repeticion.png)

| Tecla | |
|---|---|
| `espacio` | reproduce o pausa |
| `.` | avanza una vela |
| `<` `>` | cambia la velocidad |

`/vivo` vuelve al presente.

Ni tú ni la IA veis nada posterior a la vela actual, y el libro de órdenes se oculta. Puedes operar con una cuenta simulada aparte, que empieza de cero en cada repetición.

Si la fuente no guarda velas tan antiguas, elige una fecha más cercana o una temporalidad mayor.

## Probar una estrategia

| Comando | Entra cuando |
|---|---|
| `/backtest cruce` | la EMA 9 cruza la EMA 21 |
| `/backtest ruptura` | el cierre supera el máximo o el mínimo de 20 velas |
| `/backtest rsi` | el RSI 14 sube de 30 o baja de 70 |

Para otra, descríbesela al agente en el chat.

![Resultado de un backtest en el chat](../../../assets/es/backtest.png)

### Cómo calcula

- Decide al cerrar la vela y entra en la apertura de la siguiente.
- Si una vela toca stop y objetivo, cuenta el stop.
- De serie: stop de 2 ATR, objetivo de 2 veces el riesgo y 1 % de riesgo por operación.
- Cobra 0,05 % de comisión y 0,02 % de deslizamiento por lado.

### Cómo leerlo

El resultado separa el primer 70 % de las velas y el último 30 %. Si solo gana al principio, desconfía. Con menos de 30 operaciones, casi todo es azar.

Que algo funcionara en el pasado no dice que vaya a funcionar.
