---
title: Seguridad y privacidad
description: Qué garantiza CandleTui, qué no cubre, dónde guarda tus claves y qué datos salen de tu equipo.
---

## Lo que garantiza

| Garantía | Cómo |
|---|---|
| La IA del chat no envía ni cierra órdenes | No existe ninguna herramienta que lo haga: solo rellena el formulario |
| La IA del chat no llega a tus archivos ni a otros servidores MCP | Se abre sin terminal, sin archivos y solo con las herramientas de CandleTui |
| La IA del chat no ve tus claves | Se quitan de su entorno |
| El dinero real viene bloqueado | Hace falta [pasar la prueba en demo](/docs/real-money/) y escribir el nombre de la cuenta. El permiso se vuelve a leer antes de cada envío |
| Una orden real no sale sin querer | Ventana aparte en la que `Enter` no basta. Al aceptar se vuelven a mirar el precio y el riesgo |
| Una orden nunca se envía dos veces | Lleva una marca única. Si se pierde la respuesta, se busca en el bróker y jamás se reenvía |
| No se opera a ciegas | Tras 12 segundos sin noticias del bróker se bloquean las órdenes nuevas |
| Los límites de pérdida se respetan | Se comprueban antes de cada orden, con un 10 % de reserva, y exigen un stop |
| Un enlace del chat no se abre solo | Enseña la dirección completa y pide confirmación. Solo `https` |

## Lo que no cubre

- **Los límites no cierran posiciones.** Solo impiden abrir más, y no frenan órdenes enviadas desde otra plataforma.
- **Un stop no garantiza el precio.** En un hueco puedes perder más de lo calculado.
- **La IA se puede equivocar** en un análisis o al rellenar una orden. Léela antes de enviarla.
- **El puente de MT5 no tiene contraseña.** Cualquier programa de tu equipo que llegue al puerto 18812 puede operar tu cuenta. Ábrelo solo con `--host 127.0.0.1` y ciérralo al terminar. Ten el mismo cuidado con la API de TWS.
- **Que Codex quede aislado depende de lo que él declare.** CandleTui comprueba los ajustes que conoce, y si Codex no los confirma, el chat no se abre. Una función nueva de Codex podría no estar entre ellos.

## Tus claves

Están en `~/.config/candletui/claves.json`, **sin cifrar** y con permisos solo para tu usuario. Cualquier programa que ejecutes tú puede leerlas.

Para no guardarlas en disco, usa variables de entorno con el nombre de la cuenta en mayúsculas y `_` en lugar de `-`. Para una cuenta llamada `mi-alpaca`:

```bash
export CANDLETUI_MI_ALPACA_KEY=…
export CANDLETUI_MI_ALPACA_SECRET=…
```

Crea claves sin permiso de retiro y limitadas a tu IP. Si sospechas algo, revócalas en la web del bróker.

## Qué sale de tu equipo

- **A Anthropic u OpenAI**, según el agente, con cada mensaje: lo que escribes, el gráfico con tus dibujos, el nombre de la cuenta y si es real, tu patrimonio, tus límites, posiciones, órdenes pendientes y alertas. Si la IA lo consulta, también hasta 500 velas, una imagen del gráfico y tu diario, **con tus notas**. Para no enviarlo, no uses el chat.
- **A tu bróker o a Binance:** las peticiones de precios y tus órdenes.

## Qué mide este sitio web

Esto es solo de la web, no de la aplicación. Usa Vercel Web Analytics y Speed Insights, sin cookies, para saber qué páginas se visitan y cuánto tardan en cargar. Vercel registra la página, de dónde vienes, tu ubicación aproximada, y el navegador, el sistema, el tipo de dispositivo y la velocidad de red. Para contar visitantes usa un identificador que cambia cada 24 horas.

## Dónde guarda tus datos

| Carpeta | Contenido |
|---|---|
| `~/.config/candletui` | cuentas, claves y pruebas superadas |
| `~/.local/share/candletui` | ajustes, dibujos, cuenta simulada y diario |

## Avisar de un problema

No publiques los detalles. Usa «Report a vulnerability» en la pestaña *Security* del repositorio de CandleTui.
