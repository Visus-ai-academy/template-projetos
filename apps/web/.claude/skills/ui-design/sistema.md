# Sistema visual do projeto

O que já existe no código e vale como padrão. A fonte da verdade são `src/styles.css`, `src/routes/__root.tsx` e `src/components/*`: se divergirem daqui, o código manda e este arquivo é corrigido no mesmo passo. Decisões novas só por pedido explícito do usuário; ao mudar, atualize aqui.

Seções marcadas **a definir** ainda não foram decididas neste projeto. Pergunte ao usuário antes de escolher e registre a decisão aqui.

## Direção visual

**A definir.** Ex.: conteúdo claro, menu lateral com a cor da marca, acento principal. Tema claro e escuro já existem no template (`useTheme`); se o projeto for só claro, registre aqui.

## Cores (tokens em `src/styles.css`)

Tokens no padrão shadcn/ui, em `oklch`, definidos em `:root` (claro) e `.dark` (escuro) e expostos em `@theme inline`. O template vem com a paleta neutra padrão; troque os valores pela marca do projeto e registre os papéis abaixo.

| Papel | Token |
| --- | --- |
| Fundo do app | `background` |
| Superfície (cards, popover) | `card` / `popover` |
| Superfície suave | `muted` |
| Secundário | `secondary` |
| Texto principal | `foreground` |
| Texto secundário | `muted-foreground` |
| Borda e input | `border` / `input` |
| Acento (primário) | `primary` |
| Acento suave | `accent` |
| Foco | `ring` |
| Erro | `destructive` |
| Gráficos | `chart-1` … `chart-5` |
| Menu lateral | `sidebar`, `sidebar-foreground`, `sidebar-accent`, `sidebar-primary`, `sidebar-border`, `sidebar-ring` |

Cores de estado além de `destructive` (sucesso, aviso): **a definir**. Quando surgirem, entram como token em `:root` e `.dark`.

## Tipografia

**A definir.** Fonte da interface, fonte de títulos (se houver) e onde são carregadas (`head` de `__root.tsx`). Números que mudam com `tabular-nums`.

## Medidas

- Raio base `--radius: 0.625rem` (10px); `rounded-sm|md|lg|xl` derivados dele no `@theme inline`.
- Controles com 36px de altura (`h-9`), como o `TextField` e o `SubmitButton` do kit.

## Componentes e padrões

- **Primitivos:** Base UI (`@base-ui/react/<componente>`), sem estilo próprio, estilizados com Tailwind pelos atributos de estado (`data-[open]:`, `data-[invalid]:`, `data-[disabled]:`). Disponíveis, entre outros: `dialog`, `alert-dialog`, `drawer`, `popover`, `menu`, `select`, `combobox`, `tabs`, `tooltip`, `toast`, `checkbox`, `switch`, `field`, `fieldset`, `collapsible`.
- **Formulários:** `useAppForm` em `src/components/form/` (`TextField`, `SubmitButton`).
- **Tabelas:** `DataTable` em `src/components/data-table/`; features (ordenação, paginação) em `dataTableFeatures`.
- **Classes:** `cn()` de `src/lib/cn.ts`.
- **Ícones:** **a definir** (um conjunto só, escolhido pela skill `add-dependency`).
- **Toasts:** **a definir** onde fica o provedor do `Toast` do Base UI quando a primeira tela precisar.
- **Confirmação, painel lateral, paginação, skeleton:** ainda não há componente no kit. O primeiro a precisar cria em `src/components/` sobre o Base UI e registra aqui.

## Navegação

**A definir.** Onde fica o menu (lista de itens, permissão por item), se recolhe, como as subtelas aparecem.

## Marca

**A definir.** Nome, logotipo e cores da marca.
