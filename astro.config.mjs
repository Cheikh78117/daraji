// @ts-check
import { defineConfig } from 'astro/config';

// Adresse de publication sur GitHub Pages : https://cheikh78117.github.io/daraji/
// Si vous utilisez un nom de domaine (ex. sall-educa.sn), mettez site: 'https://sall-educa.sn' et supprimez base.
export default defineConfig({
  site: 'https://cheikh78117.github.io',
  base: '/daraji',
  trailingSlash: 'ignore',
});
