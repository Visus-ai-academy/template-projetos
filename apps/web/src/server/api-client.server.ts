import { appendResponseHeader, getRequestHeader } from '@tanstack/react-start/server';

import { createClient } from '../gen/.kubb/client';
import { ApiError } from '../lib/api-error';

/**
 * Cliente da API para uma requisição. Crie um a cada chamada, dentro do handler de um
 * `createServerFn`: guardado em variável de módulo, o cookie de um usuário vazaria para outro.
 */
export function createApiClient() {
  const baseURL = process.env.API_URL;
  if (!baseURL) throw new Error('Defina API_URL no ambiente do apps/web');

  const cookie = getRequestHeader('cookie');
  const client = createClient({ baseURL, headers: cookie ? { cookie } : {} });

  client.interceptors.response.use((result) => {
    for (const value of result.headers.getSetCookie()) appendResponseHeader('set-cookie', value);
    return result;
  });

  client.interceptors.error.use((error) => {
    // O corpo de um 5xx pode ter detalhes internos da API.
    throw new ApiError(error.status, error.status < 500 ? error.data : undefined);
  });

  return client;
}
