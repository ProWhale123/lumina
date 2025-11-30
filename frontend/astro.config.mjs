import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import netlify from '@astrojs/netlify';

// https://astro.build/config
export default defineConfig({
  // Csak a React kell ide, a node() NEM!
  integrations: [react()],
  
  output: 'server',
  
  // Itt mondjuk meg, hogy Netlify-t használunk
  adapter: netlify(),
  
  vite: {
    plugins: [tailwindcss()],
  }
});