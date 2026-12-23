# candletui-landing

Landing y documentación de [CandleTui](https://github.com/ErgoCodes/candletui), en español (`/`) e inglés (`/en/`). Es un sitio estático hecho con [Astro](https://astro.build) y [Starlight](https://starlight.astro.build).

```bash
npm install
npm run dev          # http://localhost:4321
npm run build        # genera dist/
npm run check:links  # después de build: comprueba enlaces internos y anclas
```

Necesita Node 22.23.4 o posterior.

## Dónde está cada cosa

- `src/components/copy.ts`: textos de la landing en los dos idiomas. `Landing.astro` los pinta.
- `src/content/docs/docs/`: documentación en español. `src/content/docs/en/docs/`: la misma en inglés, con los mismos nombres de archivo.
- `astro.config.mjs`: menú de la documentación.
- `src/assets/es` y `src/assets/en`: capturas de la app.

## Al publicar una versión de CandleTui

1. Cambia `VERSION` en `copy.ts` y la versión citada en los dos `index.md` de la documentación.
2. Revisa los comandos y las limitaciones contra el README y `SECURITY.md` de la app.
3. Repite las capturas si cambió la interfaz: `candletui --source demo` en Kitty, a 1920 × 1120.

Mientras el código de CandleTui sea privado, la landing y la página «Instalar» lo dicen. Quita esos avisos cuando se abra (`private` en `copy.ts` y la nota de los dos `install.md`).

## Alojamiento

Cualquier servicio de sitios estáticos: comando `npm run build`, carpeta `dist`. Define `SITE_URL` con el dominio para generar el sitemap.
