// @vitest-environment node
// Ambiente node: `*.server.ts` não pode ser importado no ambiente de navegador (jsdom).
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { ApiError } from '../lib/api-error';
import { createApiClient } from './api-client.server';

const { getRequestHeader, appendResponseHeader } = vi.hoisted(() => ({
  getRequestHeader: vi.fn<(name: string) => string | undefined>(),
  appendResponseHeader: vi.fn(),
}));
vi.mock('@tanstack/react-start/server', () => ({ getRequestHeader, appendResponseHeader }));

const fetchMock = vi.fn<(request: Request) => Promise<Response>>();

function sentRequest(): Request {
  const call = fetchMock.mock.calls[0];
  if (!call) throw new Error('fetch não foi chamado');
  return call[0];
}

describe('createApiClient', () => {
  beforeEach(() => {
    vi.resetAllMocks();
    vi.stubGlobal('fetch', fetchMock);
    vi.stubEnv('API_URL', 'http://api.local');
    fetchMock.mockImplementation(async () => Response.json({ ok: true }));
  });

  it('chama a API no endereço de API_URL', async () => {
    const { data } = await createApiClient()({ url: '/users' });

    expect(sentRequest().url).toBe('http://api.local/users');
    expect(data).toEqual({ ok: true });
  });

  it('falha com mensagem clara sem API_URL', () => {
    vi.stubEnv('API_URL', '');

    expect(() => createApiClient()).toThrow('API_URL');
  });

  it('repassa à API o cookie de quem fez a requisição', async () => {
    getRequestHeader.mockImplementation((name) => (name === 'cookie' ? 'sid=ana' : undefined));

    await createApiClient()({ url: '/users' });

    expect(sentRequest().headers.get('cookie')).toBe('sid=ana');
  });

  it('não mistura cookies de requisições diferentes', async () => {
    getRequestHeader.mockReturnValueOnce('sid=ana').mockReturnValueOnce(undefined);

    createApiClient();
    await createApiClient()({ url: '/users' });

    expect(sentRequest().headers.get('cookie')).toBeNull();
  });

  it('devolve ao navegador cada cookie definido pela API', async () => {
    const headers = new Headers();
    headers.append('set-cookie', 'sid=1; HttpOnly');
    headers.append('set-cookie', 'b=2');
    fetchMock.mockResolvedValue(Response.json({}, { headers }));

    await createApiClient()({ url: '/login', method: 'POST' });

    expect(appendResponseHeader.mock.calls).toEqual([
      ['set-cookie', 'sid=1; HttpOnly'],
      ['set-cookie', 'b=2'],
    ]);
  });

  it('transforma erro da API em ApiError com status e dados', async () => {
    fetchMock.mockResolvedValue(Response.json({ message: 'Já existe' }, { status: 409 }));

    const error = await createApiClient()({ url: '/users' }).catch((e: unknown) => e);

    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({ status: 409, data: { message: 'Já existe' } });
  });

  it('não expõe o corpo de erros 5xx ao navegador', async () => {
    fetchMock.mockResolvedValue(Response.json({ stack: 'segredo' }, { status: 500 }));

    const error = await createApiClient()({ url: '/users' }).catch((e: unknown) => e);

    expect(error).toMatchObject({ status: 500, data: undefined });
  });
});
