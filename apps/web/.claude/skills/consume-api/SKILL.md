---
name: consume-api
description: Integra o apps/web com a API pelo BFF (server functions do TanStack Start que usam o cliente gerado pelo Kubb). Use ao buscar ou enviar dados para a API a partir do front.
---

# Consumindo a API no apps/web (BFF)

O servidor do TanStack Start é o BFF (backend for frontend) do projeto:

```
navegador → server function (createServerFn) → API Nest
```

**O navegador nunca chama a API.** O build falha se código do navegador importar o cliente HTTP (`importProtection` no `vite.config.ts`).

## Onde fica cada coisa

| Arquivo                              | Conteúdo                                                          |
| ------------------------------------ | ----------------------------------------------------------------- |
| `src/server/api-client.server.ts`    | `createApiClient()`: URL da API, cookies e erros. Só no servidor  |
| `src/server/<dominio>.functions.ts`  | Server functions do domínio. Pode ser importado em qualquer lugar |
| `src/server/<dominio>.queries.ts`    | `queryOptions` que chamam as server functions                     |
| `src/lib/api-error.ts`               | `ApiError` (`status` e `data`), que chega inteiro ao navegador    |
| `src/start.ts`                       | CSRF e serialização do `ApiError`                                 |
| `src/gen/types/`, `src/gen/zod/`     | Tipos e schemas Zod 4 gerados; podem ir ao navegador              |
| `src/gen/clients/`                   | Uma função por operação da API; só dentro de server functions     |

## Gerando o cliente

- A API documenta os endpoints com `@nestjs/swagger` → `pnpm generate` na raiz exporta `apps/api/openapi.json` e roda o Kubb → código em `src/gen/`.
- Rode `pnpm generate` sempre que a API mudar e versione `apps/api/openapi.json` e `src/gen/` junto. Nunca edite `src/gen/` à mão.
- Endpoint sem decorators do Swagger gera tipos `unknown`. Documente-o na API antes de consumi-lo.

## Padrão

```ts
// src/server/users.functions.ts
import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

import { getUser } from '../gen/clients/getUser';
import { createApiClient } from './api-client.server';

export const fetchUser = createServerFn()
  .validator(z.object({ id: z.string() }))
  .handler(({ data }) => getUser({ path: { id: data.id }, client: createApiClient() }).unwrap());
```

```ts
// src/server/users.queries.ts
export const userQueryOptions = (id: string) =>
  queryOptions({ queryKey: ['users', id], queryFn: () => fetchUser({ data: { id } }) });
```

- **Sempre** passe `client: createApiClient()`, criado dentro do handler. Nunca o guarde em variável de módulo: o cookie de um usuário vazaria para outro.
- Confira a assinatura gerada em `src/gen/clients/` antes de usar; o exemplo acima é só o formato.
- **Leitura na rota**: `loader` com `context.queryClient.ensureQueryData(userQueryOptions(id))`; no componente, `useSuspenseQuery(userQueryOptions(id))`.
- **Escrita**: `createServerFn({ method: 'POST' })`, chamada com `useServerFn` dentro de `useMutation`. Invalide o `queryKey` no `onSuccess`.
- **Entrada**: toda server function que recebe dados tem `.validator()` com Zod (use os schemas de `src/gen/zod/`).
- **Tela que precisa de vários endpoints**: junte as chamadas numa server function só (`Promise.all`) e devolva apenas os campos que a tela usa.
- **Formulários**: `useAppForm` com o schema de `src/gen/zod/` em `validators`; no submit, a mutation.
- **Listagens**: `DataTable`. Use uma constante de módulo como fallback de vazio, não `data ?? []` inline.
- **Erros**: `error instanceof ApiError` e trate por `error.status` (401, 403, 404, 409, 422). O corpo de erros 5xx não chega ao navegador.

## O que não vai no BFF

Regra de negócio, acesso ao banco e permissões ficam na API. O BFF só repassa a sessão, junta chamadas e molda dados para a tela.

## TDD

- Server functions: mocke a função de `src/gen/clients/`. Componentes: mocke a server function. Nunca use rede real.
- Teste que importa um `*.server.ts` começa com `// @vitest-environment node` e **não** se chama `*.server.test.ts`. Sem isso, o Start troca o módulo por um mock vazio. Exemplo: `src/server/api-client.test.ts`.
- Não escreva testes para o código gerado.

## Segurança

- Toda server function é um endpoint público. A API valida sessão e permissão em cada chamada; `beforeLoad` só melhora a navegação.
- Leia `process.env` dentro do handler, nunca no topo do módulo. Nada secreto em variáveis `VITE_`.
- A sessão é um cookie `httpOnly` emitido pela API e repassado pelo BFF nos dois sentidos. A API não deve definir `Domain` nele, para que valha no domínio do front.
- Resposta com dados do usuário nunca leva `Cache-Control: public`.
- Para a API, as requisições vêm do IP do BFF. Considere isso ao criar rate limit por IP.
