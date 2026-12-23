---
title: FundedNext
description: Qué permite FundedNext con CandleTui y qué límites se aplican en cada plan.
---

:::danger[CandleTui cuenta como herramienta automática para ellos]
Pregunta a su soporte antes de usarlo. Si lo interpretan de otra forma, puedes perder la cuenta.
:::

Esto es lo que entendemos de sus reglas de diciembre de 2026. Pueden cambiar.

| Tu cuenta | Qué permite CandleTui |
|---|---|
| **Free Trial** | Solo lectura: gráfico, posiciones, límites y análisis |
| **MT5, menos de 50 000 USD** | Operar, pero solo si has contratado su *add-on* de EA, que es de pago |
| **MT5, desde 50 000 USD** | Solo lectura: exigen operar a mano |
| **cTrader y Match-Trader** | Solo lectura: no admiten automatización |

CandleTui no comprueba si tienes el *add-on*: contrátalo antes de operar.

## Usar una Free Trial

En el MT5 del ordenador, entra con la **contraseña de inversor**, que tampoco permite operar. Envía las órdenes desde tu teléfono y usa CandleTui para mirar y analizar.

## Añadir la cuenta

```bash
candletui account add
```

Elige el tipo `mt5` y tu plan en «Límites de riesgo». Quedan puestos estos límites, el reinicio del día a la hora del servidor y el stop obligatorio:

| Plan | Pérdida diaria | Pérdida total |
|---|---|---|
| Free Trial | 5 % | 10 % |
| Stellar 1-Step | 3 % | 6 % |
| Stellar 2-Step | 5 % | 10 % |
| Stellar Lite | 4 % | 8 % |
| Stellar Instant | sin límite | 6 %, sube con las ganancias |

Comprueba que coinciden con los de tu contrato. Puedes hacerlos más estrictos con `candletui account limits NOMBRE`, pero no más flojos.

## Practicar sin cuenta

```
/reglas fundednext-2step
```

Aplica los límites de ese plan a la cuenta simulada.
