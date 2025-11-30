// frontend/astro.config.mjs
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import node from '@astrojs/node';

import netlify from '@astrojs/netlify';

export default defineConfig({
  integrations: [react(), node({
    mode: 'standalone'
  })],

  // EZ A LÉNYEG! Mostantól szerverként viselkedünk.
  output: 'server',

  vite: {
    plugins: [tailwindcss()],
  },

  adapter: netlify()
});