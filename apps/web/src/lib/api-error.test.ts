import { describe, expect, it } from 'vitest';

import { ApiError, apiErrorAdapter } from './api-error';

describe('apiErrorAdapter', () => {
  it('preserva status e dados ao atravessar do servidor para o navegador', () => {
    const original = new ApiError(422, { message: 'E-mail inválido' });

    const sent = JSON.parse(JSON.stringify(apiErrorAdapter.toSerializable(original)));
    const received = apiErrorAdapter.fromSerializable(sent);

    expect(received).toBeInstanceOf(ApiError);
    expect(received.status).toBe(422);
    expect(received.data).toEqual({ message: 'E-mail inválido' });
  });

  it('só trata ApiError', () => {
    expect(apiErrorAdapter.test(new ApiError(404))).toBe(true);
    expect(apiErrorAdapter.test(new Error('outro'))).toBe(false);
  });
});
