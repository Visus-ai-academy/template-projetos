import { pluginFetch } from '@kubb/plugin-fetch';
import { pluginTs } from '@kubb/plugin-ts';
import { pluginZod } from '@kubb/plugin-zod';
import { defineConfig } from 'kubb/config';

export default defineConfig({
  // Spec exportada pelo apps/api (`pnpm generate` na raiz exporta e gera em sequência).
  input: '../api/openapi.json',
  output: { path: './src/gen', clean: true },
  plugins: [
    pluginTs({ output: { path: './types' } }),
    pluginZod({ output: { path: './zod' }, inferred: true }),
    // Só para o servidor do Start (BFF). A URL vem de `createApiClient`, nunca daqui.
    pluginFetch({ output: { path: './clients' }, validator: 'zod' }),
  ],
});
