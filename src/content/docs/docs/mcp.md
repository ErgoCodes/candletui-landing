---
title: Servidor MCP
description: Controla CandleTui desde tu propia sesión de Claude Code o Codex.
---

Tu sesión habitual de Claude Code o Codex puede manejar el gráfico que tienes abierto en otra ventana.

## Conectarlo

```bash
claude mcp add --scope user candletui -- candletui mcp
```

```bash
codex mcp add candletui -- candletui mcp
```

Deja CandleTui abierta mientras lo usas: el servidor solo reenvía las peticiones a la app.

## Herramientas

| Herramienta | Qué hace |
|---|---|
| `get_chart` | lee el estado y hasta 500 velas |
| `see_chart` | captura el gráfico como imagen |
| `search_symbols` | busca símbolos |
| `set_chart` | cambia símbolo y temporalidad |
| `update_indicators` | añade y quita indicadores |
| `draw`, `remove_drawings` | dibuja y borra dibujos |
| `prepare_order` | escribe una orden en el formulario, **sin enviarla** |
| `add_alert`, `remove_alert` | gestiona alertas |
| `backtest` | prueba una estrategia |
| `journal` | lee el diario de la cuenta |

Ninguna envía órdenes, cierra posiciones ni cambia límites.

## Qué cambia respecto al chat de la app

El agente del chat solo tiene estas herramientas. Tu sesión habitual conserva además las suyas: terminal, archivos y otros servidores MCP. Si alguno de esos servidores es de tu bróker, tu agente podría operar por ahí, fuera del control de CandleTui.

La comunicación va por un socket que solo puede abrir tu usuario. No abre puertos de red.
