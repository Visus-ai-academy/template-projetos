import tailwindcss from '@tailwindcss/vite';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [
    tailwindcss(),
    tanstackStart({
      importProtection: {
        // O navegador não chama a API: o build falha se ele importar o cliente HTTP.
        // A lista substitui a padrão do Start, por isso repete `*.server.*`.
        client: {
          files: ['**/*.server.*', '**/src/gen/clients/**', '**/src/gen/.kubb/client.*'],
        },
        behavior: 'error',
      },
    }),
    react(),
  ],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    passWithNoTests: true,
  },
});
