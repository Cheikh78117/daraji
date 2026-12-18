// @ts-check
import { defineConfig } from 'astro/config';

// Le site est publié sur le domaine personnalisé https://sall-educa.sn
// (configuré dans Settings → Pages → Custom domain sur GitHub).
export default defineConfig({
  site: 'https://sall-educa.sn',
  trailingSlash: 'ignore',
});
