import { createSerializationAdapter } from '@tanstack/react-router';

/** Erro da API que chega ao navegador: só o status e, nos 4xx, o corpo da resposta. */
export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly data?: unknown,
  ) {
    super(`A API respondeu com status ${status}`);
    this.name = 'ApiError';
  }
}

// Sem este adapter, o Start envia ao navegador só a mensagem do erro, sem o status.
export const apiErrorAdapter = createSerializationAdapter({
  key: 'api-error',
  test: (value): value is ApiError => value instanceof ApiError,
  toSerializable: ({ status, data }) => ({ status, data: JSON.stringify(data) ?? null }),
  fromSerializable: ({ status, data }: { status: number; data: string | null }) =>
    new ApiError(status, data === null ? undefined : JSON.parse(data)),
});
