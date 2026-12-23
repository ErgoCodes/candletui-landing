---
title: Chat y modelos
description: Qué hace el chat al instante, qué hace el agente y cómo elegir modelo.
---

El chat tiene dos velocidades. Las frases sencillas se hacen al instante, sin IA. El resto lo responde Claude Code o Codex.

## Al instante

- «agrega una ema de 9»
- «quita el rsi»
- «pasa a 15m»
- «deshacer»

Se reconocen en español y en inglés. Si CandleTui no entiende la frase entera, se la pasa al agente en vez de adivinar.

## Con el agente

- «traza Fibonacci en el último tramo alcista y dime qué puntos usaste»
- «marca las aperturas de Londres y Nueva York»
- «prepárame una compra con stop bajo el último mínimo»
- «avísame si el RSI baja de 30»
- «prueba comprar cuando el RSI cruza 30 con el precio sobre la EMA 200»

El agente recibe el estado del gráfico con cada mensaje: indicadores, dibujos, alertas, tu saldo y tus posiciones. `Esc` detiene la respuesta.

:::note
El agente puede dejar una orden escrita en el formulario. **No tiene ninguna herramienta para enviarla ni para cerrar posiciones.**
:::

## Elegir agente, modelo y esfuerzo

`F7` abre el selector. También puedes usar comandos:

```
/ia codex
/modelo sonnet
/nuevo
```

O elegirlo al abrir:

```bash
candletui ETHUSDT --ai claude --model haiku
```

La lista de modelos la da cada programa, así que verás los que tengas disponibles. Cambiar de modelo conserva la conversación, y cada agente guarda la suya.

Para acciones rápidas elige un modelo ligero o un esfuerzo bajo; para análisis, uno más potente.

## Tu suscripción o tu API key

CandleTui usa tu sesión iniciada y quita `ANTHROPIC_API_KEY` y `OPENAI_API_KEY` del entorno del chat. Si prefieres pagar por API:

```bash
CANDLETUI_USE_API_KEY=1 candletui
```

## Qué se envía

Lo que escribes, el estado del gráfico, tu saldo y tus posiciones van a Anthropic u OpenAI, según el agente. Las claves de tus brókers no. Más en [Seguridad y privacidad](/docs/security/).
