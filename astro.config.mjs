import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const page = (slug, es, en) => ({ slug: slug ? `docs/${slug}` : 'docs', label: es, translations: { en } });
const group = (es, en, items) => ({ label: es, translations: { en }, items });

export default defineConfig({
  // Al tener dominio, define SITE_URL en el alojamiento: activa el sitemap y las direcciones canónicas.
  site: process.env.SITE_URL || undefined,
  integrations: [
    starlight({
      title: 'CandleTui',
      logo: { src: './src/assets/logo.svg' },
      favicon: '/favicon.svg',
      defaultLocale: 'root',
      locales: {
        root: { label: 'Español', lang: 'es' },
        en: { label: 'English', lang: 'en' },
      },
      components: { Footer: './src/components/DocsFooter.astro' },
      customCss: [
        '@fontsource-variable/inter',
        '@fontsource-variable/jetbrains-mono',
        './src/styles/docs.css',
      ],
      sidebar: [
        group('Empezar', 'Start here', [
          page('', 'Qué es CandleTui', 'What CandleTui is'),
          page('install', 'Instalar', 'Install'),
          page('first-steps', 'Primeros pasos', 'First steps'),
        ]),
        group('Usarlo', 'Using it', [
          page('chart', 'Gráfico y dibujos', 'Chart and drawings'),
          page('chat', 'Chat y modelos', 'Chat and models'),
          page('orders', 'Órdenes y riesgo', 'Orders and risk'),
          page('testing', 'Alertas, repetición y backtesting', 'Alerts, replay and backtesting'),
        ]),
        group('Conectar un bróker', 'Connect a broker', [
          page('brokers', 'Cuentas y brókers', 'Accounts and brokers'),
          page('real-money', 'Activar dinero real', 'Enable real money'),
          page('mt5-linux', 'MetaTrader 5 en Linux', 'MetaTrader 5 on Linux'),
          page('fundednext', 'FundedNext', 'FundedNext'),
        ]),
        group('Referencia', 'Reference', [
          page('commands', 'Teclas y comandos', 'Keys and commands'),
          page('mcp', 'Servidor MCP', 'MCP server'),
          page('security', 'Seguridad y privacidad', 'Security and privacy'),
        ]),
      ],
    }),
  ],
});
