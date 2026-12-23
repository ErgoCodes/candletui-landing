---
title: Activar dinero real
description: La prueba en demo que desbloquea el dinero real y cómo volver a bloquearlo.
---

El dinero real viene bloqueado. Para desbloquearlo, CandleTui tiene que demostrar en una cuenta demo que maneja bien las órdenes con tu bróker. **La prueba la hace el programa; tú solo la lanzas.**

No la necesitas para ver gráficos ni para usar la cuenta simulada.

## 1. Lanza la prueba

Hazla con el mercado abierto, y mira a la vez la plataforma de tu bróker.

```bash
candletui account test practica
```

`practica` es el nombre que le diste a tu cuenta demo. CandleTui:

1. pone una orden límite, comprueba que se ve y la cancela;
2. compra la cantidad mínima, con stop y objetivo si el bróker los admite;
3. comprueba que la posición coincide con lo pedido;
4. la cierra y la busca en el historial.

Verás un `✓` por paso. Si algo falla, el dinero real sigue bloqueado: **mira en la plataforma del bróker si quedó algo abierto**.

Si quieres probar con un símbolo concreto, añade `--symbol BTC/USD`.

## 2. Activa la cuenta

```bash
candletui account enable-real MI_CUENTA
```

Te pide escribir el nombre de la cuenta para confirmarlo. Desde entonces, cada orden real se confirma además en una ventana aparte.

:::caution
CandleTui es un programa joven y sin auditoría externa. Empieza con cantidades mínimas.
:::

## Cuánto dura

La prueba vale 90 días por tipo de bróker: la de MT5 sirve para tus otras cuentas de MT5, pero no para Alpaca.

También va por mercado. En Alpaca, acciones y cripto se prueban aparte; en Interactive Brokers, acciones y divisas. Elige el mercado con `--symbol`.

Hay que repetirla si una versión nueva cambia cómo se envían las órdenes. **La 0.5.0 lo cambió: si pasaste la prueba antes, repítela.** Si caduca con algo abierto, puedes cerrarlo igual.

## Cuentas fondeadas

Cuentan como dinero real aunque el servidor diga «demo», porque puedes perder la cuenta. La prueba no se puede hacer en ellas: usa una demo normal. Mira también [FundedNext](/docs/fundednext/).

## Volver a bloquear

```bash
candletui account disable-real MI_CUENTA
```
