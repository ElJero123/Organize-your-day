// @ts-check
import { defineConfig, envField } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()]
  },

  env: {
    schema: {
      SUPABASE_ANON_KEY: envField.string({ context: 'client', access: 'public' }),
      SUPABASE_URL: envField.string({ context: 'client', access: 'public' }),
      SUPABASE_ROLE_KEY_SERVER: envField.string({ context: 'server', access: 'secret' }),
      SUPABASE_URL_SERVER: envField.string({ context: 'server', access: 'secret' }),
      XP_PER_LEVEL: envField.number({ context: 'client', access: 'public' })
    }
  },

  integrations: [react()]
});