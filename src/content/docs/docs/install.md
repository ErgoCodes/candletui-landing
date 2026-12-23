---
title: Instalar
description: Requisitos, instalación, actualización y desinstalación de CandleTui.
---

## Qué necesitas

- **Linux o macOS.**
- **[uv](https://docs.astral.sh/uv/getting-started/installation/)**, que instala programas de Python aislados.
- **Para el chat con IA:** Claude Code o Codex, con la sesión iniciada. Sin ellos funciona todo lo demás.
- **Una terminal con imágenes**, si quieres el gráfico en alta definición: Kitty, Ghostty o WezTerm, fuera de tmux. En las demás se dibuja con caracteres.

:::note[El código todavía es privado]
Por ahora solo puede instalarlo quien tenga acceso al repositorio `ErgoCodes/candletui`.
:::

## Instalar

```bash
git clone https://github.com/ErgoCodes/candletui.git
cd candletui
sh install.sh
```

No pide permisos de administrador. Al terminar, comprueba la instalación por ti.

Si no quieres las conexiones de todos los brókers, elige qué incluir:

| Comando | Incluye |
|---|---|
| `sh install.sh` | todo |
| `sh install.sh mt5` | MetaTrader 5 |
| `sh install.sh crypto` | Bybit y Binance |
| `sh install.sh ibkr` | Interactive Brokers |
| `sh install.sh none` | ninguno de los anteriores |

cTrader y Alpaca van siempre incluidos.

## Comprobar

```bash
candletui doctor
```

Dice si el chat está listo, si tu terminal muestra imágenes, si el puente de MetaTrader 5 responde y qué cuentas tienes. Un `✓` está listo; un `·` es algo opcional que falta.

Si la terminal no encuentra `candletui`, ejecuta `uv tool update-shell` y abre otra.

## Actualizar

```bash
cd candletui
git pull
sh install.sh
```

## Desinstalar

```bash
uv tool uninstall candletui
```

Tus datos se quedan en `~/.local/share/candletui`, y tus cuentas y claves en `~/.config/candletui`. Borra esas carpetas si no las quieres conservar, y revoca las claves en la web de cada bróker.
