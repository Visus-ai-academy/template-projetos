import { createCsrfMiddleware, createStart } from '@tanstack/react-start';

import { apiErrorAdapter } from './lib/api-error';

// Com este arquivo, a proteção CSRF padrão do Start deixa de ser automática: mantenha-a aqui.
const csrfMiddleware = createCsrfMiddleware({
  filter: (ctx) => ctx.handlerType === 'serverFn',
});

export const startInstance = createStart(() => ({
  requestMiddleware: [csrfMiddleware],
  serializationAdapters: [apiErrorAdapter],
}));
