# candletui-landing

Landing y documentación de [CandleTui](https://github.com/ErgoCodes/candletui), en español (`/`) e inglés (`/en/`). Es un sitio estático hecho con [Astro](https://astro.build) y [Starlight](https://starlight.astro.build).

```bash
pnpm install
pnpm dev          # http://localhost:4321
pnpm build        # genera dist/
pnpm check:links  # después de build: comprueba enlaces internos y anclas
```

Necesita Node 22.23.4 o posterior y pnpm. No uses npm: crearía un segundo archivo de versiones (`package-lock.json`).

## Dónde está cada cosa

- `src/components/copy.ts`: textos de la landing en los dos idiomas. `Landing.astro` los pinta.
- `src/content/docs/docs/`: documentación en español. `src/content/docs/en/docs/`: la misma en inglés, con los mismos nombres de archivo.
- `astro.config.mjs`: menú de la documentación.
- `src/components/Metrics.astro`: Vercel Web Analytics y Speed Insights, en la landing y, mediante `DocsFooter.astro`, en la documentación. Si cambia lo que se mide, actualiza los dos `security.md`.
- `src/scripts/landing.ts`: las escenas animadas. Todo sale de la posición del scroll; ahí están los momentos de cada cuadro, la cámara y los textos.
- `src/scripts/candles.json`: velas de la portada, en píxeles de la captura `a000`. Por eso el zoom acaba encajando con la app.
- `src/assets/frames/{es,en}`: cuadros grabados de la app. `a000` a `a020`, el recorrido (1920 × 1120); `r000` a `r047`, la repetición, una vela por cuadro (solo el gráfico, 1280 × 866); `base`, la app entera detrás de la repetición.
- `src/assets/{es,en}`: capturas de la documentación.

Con «reducir movimiento», ahorro de datos o sin JavaScript no se anima nada: se ve el mismo recorrido con capturas fijas (`html` sin la clase `live`).

## Al publicar una versión de CandleTui

1. Cambia `VERSION` en `copy.ts` y la versión citada en los dos `index.md` de la documentación.
2. Revisa los comandos y las limitaciones contra el README y `SECURITY.md` de la app.
3. Si cambió la interfaz, repite los cuadros y las capturas: `candletui --source demo` en Kitty, a 1920 × 1120. Si cambian las velas o el margen del gráfico, regenera también `candles.json`.

Mientras el código de CandleTui sea privado, la landing y la página «Instalar» lo dicen. Quita esos avisos cuando se abra (`private` en `copy.ts` y la nota de los dos `install.md`).

## Alojamiento

Cualquier servicio de sitios estáticos: comando `pnpm build`, carpeta `dist`. Define `SITE_URL` con el dominio para generar el sitemap.
