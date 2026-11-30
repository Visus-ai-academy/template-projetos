---
name: ui-design
description: Processo, regras visuais e auditoria para desenhar telas no apps/web (TanStack Start + Base UI + Tailwind). Use SEMPRE antes de criar ou mudar qualquer tela, layout, componente visual, menu, formulário, tabela ou gráfico, e ao revisar telas existentes.
---

# Design de telas

O sistema é ferramenta de trabalho: a pessoa usa para cumprir uma tarefa, muitas vezes o dia inteiro. O critério é **familiaridade conquistada**: a ferramenta some na tarefa. Estranheza sem propósito é o erro mais comum; decoração é o segundo.

O que já existe no projeto (tokens, fontes, ícones, componentes, navegação, marca) está em [sistema.md](sistema.md). Leia antes de desenhar e siga. Mudou uma decisão com o usuário? Atualize o `sistema.md` no mesmo passo. Se uma seção do `sistema.md` ainda está "a definir", pergunte ao usuário antes de inventar.

Como a tela reage (validação, estado na URL, erros por código HTTP, textos de erro e vazio, desfazer, teclado, tempo do skeleton) está em [comportamento.md](comportamento.md). Leia antes de codar qualquer tela com formulário, lista ou ação.

Esta skill complementa a `react-component` (onde e como codar, testes) e o plugin `frontend-design`. Quando conflitarem em algo visual, esta skill e o `sistema.md` mandam.

**Telas existentes:** as regras abaixo valem para o que você cria ou altera. Não refaça telas inteiras que não fazem parte do pedido só para seguir as regras; se achar que vale, sugira ao usuário. Quando uma regra daqui conflitar com o padrão já usado nas telas vizinhas, siga o vizinho e aponte o conflito no resumo.

## Processo (não pule etapas)

1. **Contexto real.** Abra telas parecidas que já existem (`src/routes/…` e `src/components/…`) e anote o que fazem, os dados, as ações e as permissões. Leia a documentação de regras de negócio do projeto quando a tela tocar nelas. Nunca desenhe só de memória.
2. **Brief da tela**, em poucas linhas, antes de qualquer código:
   - Quem usa (papel) e com que frequência (várias vezes por hora? uma vez por mês?).
   - O verbo principal (ex.: "aprovar o pedido", "achar um cliente e trocar o plano").
   - Os dados e o volume (quantas linhas, paginação, filtros).
   - Os estados: vazio, carregando, erro, sem permissão, sucesso.
   - O que é sensível (LGPD, dado pessoal, financeiro, ação irreversível).
   - Onde cada interação acontece (no lugar, popover, painel, diálogo, aba, página...) e por quê; ver "Onde cada interação acontece" abaixo.
3. **Checkpoint por tela** (escreva para si antes de montar): hierarquia (o que se vê primeiro, segundo, terceiro), densidade (px de linha e padding), superfícies, o que é ação primária, e o que você está deliberadamente **não** colocando.
4. **Construir** seguindo as regras abaixo, o `sistema.md` e o `comportamento.md`.
5. **Auditar** com a checklist do fim antes de entregar. Corrija o que falhar; não entregue com "melhorias futuras" que caberiam agora.

## Regras de produto (fixas)

- **Menu só com telas de trabalho.** Subtelas viram filhos do item ou abas dentro da tela. Item que o papel não permite não aparece (nunca aparece desabilitado).
- **Campo obrigatório leva `*`** no rótulo (cor de erro, `aria-hidden`) + `required`. Formulário com campos opcionais leva a legenda "* Campo obrigatório".
- **Ícones: um só conjunto**, o definido no `sistema.md` (se ainda não houver, escolha pela skill `add-dependency` e registre lá). 16–18px em botões e linhas, 20px no menu. Ícone sozinho só em ação óbvia e sempre com `aria-label`; no resto, ícone + texto. Nunca emoji nem caractere Unicode como ícone.
- **Texto em pt-BR.** Frase com inicial maiúscula (sentence case), sem caixa alta em rótulos. Botão diz a ação ("Enviar convite", não "Confirmar"); a mesma ação mantém o nome no fluxo inteiro (botão "Desativar" → aviso "Usuário desativado").
- **Toda lista que pode passar de ~10 itens é paginada**, com o total ("1–10 de 26"), inclusive as que ficam dentro de um painel. Dado sem limite: paginação no servidor. Lista curta que a API já devolve inteira: paginação no navegador.
- **Dado pessoal** só em tela que precisa e para quem tem permissão; documentos (CPF etc.) mascarados por padrão.
- **Ação destrutiva ou irreversível** (excluir, desativar, fechar período) pede confirmação (`AlertDialog`) que diz a consequência ("6 usuários perdem o acesso"). Ação comum não pede confirmação; se é reversível, o toast oferece "Desfazer" (ver `comportamento.md`).
- **Sem texto de marketing** dentro do sistema: nada de slogan, "tudo em um só lugar", números de vaidade.

## Regras visuais (modo operação)

**Tipografia**
- Fontes do `sistema.md`. Monoespaçada só para código e chaves técnicas, nunca como enfeite.
- Escala fixa sobre base 14px: 12 · 13 · 14 · 16 · 18 · 22 · 28 (`text-xs` · `text-[13px]` · `text-sm` · `text-base` · `text-lg` · `text-[22px]` · `text-[28px]`). Corpo 14px; título de página 22–24px; nada acima de 28px dentro do app.
- Hierarquia por peso e cor antes de tamanho. Pesos: 400, 500, 600 (700 só no título de página).
- `tabular-nums` em todo número que muda (tabelas, valores, datas, contadores).
- Mais espaço acima de um título do que abaixo dele.

**Espaçamento e densidade**
- Base 4px (escala do Tailwind: 1 · 2 · 3 · 4 · 5 · 6 · 8 · 10 · 12). Nada fora da escala (sem `p-[13px]`).
- Densidade casa com a frequência de uso: telas usadas o dia inteiro são densas. Linha de tabela 40–44px; padding de painel 16px (20–24px só em formulários curtos); controles com 36px (`h-9`).
- Agrupe por proximidade antes de criar caixa. Uma caixa só existe se separa algo que o espaço não separa.

**Superfícies e profundidade**
- **Uma estratégia de profundidade por elemento.** Conteúdo com borda de 1px; sombra só no que flutua (popover, menu, diálogo). Nunca borda forte + sombra forte no mesmo elemento.
- Raio a partir de `--radius`: `rounded-md` em controles, `rounded-lg` em painéis e tabelas, `rounded-xl` em modal. Pílula só para status pequenos.
- **Raios concêntricos:** peça encostada na borda de outra arredondada usa raio interno = raio de fora − distância entre elas. Nunca canto reto ou raio maior dentro de canto arredondado.
- Proibido card dentro de card. Evite grade de cards iguais (ícone + título + texto) como estrutura de página: prefira lista com divisórias. Cards de KPI em painel são aceitos quando o número importa.

**Cor**
- Neutros + o `primary` como acento. O acento aparece em ação primária, item selecionado, foco, link e na série principal de gráfico.
- Cores de estado com papel fixo (`destructive` e as definidas no `sistema.md`). Fundo claro + texto escuro da mesma matiz, sempre com rótulo escrito; cor nunca é o único sinal (diferenciar também por ícone ou texto).
- Contraste: texto 4,5:1 (inclusive cinza de legenda e placeholder), texto ≥24px 3:1, ícones, bordas de controle e anel de foco 3:1. Confira nos dois temas (claro e `.dark`).
- Em código: só tokens semânticos (`bg-card`, `text-muted-foreground`, `border-border`, `bg-primary/10`); cor crua falha no lint. Cor nova vira token em `src/styles.css` (`:root` **e** `.dark`, exposta em `@theme inline`).

**Navegação**
- Item ativo: fundo `sidebar-accent` + texto em peso 500/600. Não usar barra colorida grossa na lateral do item.
- Título da página com o caminho só quando há hierarquia real (Configurações › Usuários).

**Tabelas**
- `DataTable` (`src/components/data-table/`). Cabeçalho 12–13px, peso 500, cor secundária. Texto à esquerda, números à direita, datas em formato curto (`12/11 22:31`, `Hoje, 09:12`).
- Sem zebra; divisória de 1px entre linhas; hover sutil; linha selecionada com `bg-accent`.
- Ações da linha: a linha inteira abre o detalhe (cursor de mãozinha; o nome é um `<Link>`, que o teclado alcança e o Ctrl/⌘+clique abre em outra aba); ações raras num menu "⋯" (`Menu` do Base UI). No máximo uma ação visível por linha.
- Filtros acima da tabela, na mesma faixa da busca; contagem e paginação no rodapé.
- Tabela larga rola dentro da própria caixa (`overflow-x-auto`), nunca a página inteira na horizontal.

**Formulários**
- `useAppForm` + Zod (`src/components/form/`); campo novo entra no kit (`fieldComponents`), não solto na tela.
- **Campo de formato fixo tem máscara** (CPF, CNPJ, CEP, telefone): formata enquanto a pessoa digita, sem pular o cursor, com teclado numérico no celular.
- Rótulo acima do campo, ajuda abaixo, erro abaixo (texto que diz o problema e como resolver). Largura de leitura: 480–640px.
- Seleção com mais de 7 opções usa busca (`Combobox` do Base UI). Lista curta (situação, tipo) fica com `Select`.
- Campo numérico com faixa (`min`/`max`) nunca corrige sozinho para o limite: mostra o erro ("Use um valor entre 1 e 1440.").
- Todo campo de texto tem placeholder com um exemplo do formato (`nome@empresa.com.br`, `000.000.000-00`). O placeholder nunca substitui o rótulo.
- Um botão primário por formulário, à direita no rodapé; "Cancelar" secundário ao lado.
- Campos com texto de 16px no celular e 14px a partir de `sm` (`text-base sm:text-sm`), para o iOS não dar zoom ao focar.

**Gráficos**
- Escolha pela pergunta: evolução no tempo → linha ou coluna; comparação entre itens → barra horizontal ordenada; parte do todo → barra empilhada. Pizza ou rosca só com até 5 fatias.
- O gráfico diz a granularidade (dia, semana, mês, período) e, quando faz sentido, deixa trocar. Eixos e rótulos com números e datas em pt-BR (`Intl`).
- Legenda junto do gráfico (ou rótulo direto na linha); dica com o valor exato. Cor nunca é o único sinal.
- Cores das séries pelos tokens `chart-*`; a série principal usa o acento, as de comparação ficam neutras. Linhas de grade bem claras.
- Estados iguais aos das tabelas: skeleton com o formato do gráfico, vazio que diz por quê, erro com "Tentar de novo".
- Todo gráfico tem como ver os números: tabela abaixo, aba "Tabela" ou exportação.
- Sem animação de entrada do gráfico.

**Onde cada interação acontece**

Nem toda funcionalidade é uma tela nova. Antes de desenhar, pondere onde a interação cabe melhor e escreva a escolha (e o porquê) no brief.

Perguntas para decidir:

- **Quanto contexto a pessoa precisa manter à vista?** Se ela compara com a lista ou volta a ela em seguida, não tire a lista da tela (edição na linha, painel lateral, linha que expande).
- **Qual o tamanho da tarefa?** Um campo ou um clique resolve no lugar; um formulário curto cabe num painel ou diálogo; um fluxo longo pede página.
- **Precisa de endereço próprio?** Se alguém vai mandar o link, voltar pelo histórico ou recarregar, o estado vai para a URL (rota ou search params, como o `?id=` de um painel).
- **É para interromper?** Modal só quando bloquear o resto é o objetivo: confirmação destrutiva, decisão obrigatória, tarefa curta que não faz sentido fazer pela metade.
- **Com que frequência?** Ação feita dezenas de vezes por dia não pode custar abrir e fechar camadas; prefira o caminho mais curto (na linha, atalho, ação em massa).
- **Como fica no celular (390px)?** Painel lateral vira tela cheia; tabela larga rola dentro da caixa.

| Padrão | Costuma servir para | Evite quando |
| --- | --- | --- |
| No lugar (edição na linha, alternar, campo que salva sozinho) | Ajuste rápido e frequente de um valor | A mudança tem consequência que precisa de explicação |
| Popover / menu suspenso (`Popover`, `Menu`) | Ação rara de um item (menu "⋯"), filtro, escolha curta | O conteúdo tem formulário ou passa de poucas linhas |
| Painel lateral (`Drawer` ou `Dialog` lateral) | Ver ou editar um item de uma lista, com vários campos; detalhe com abas ou histórico | A tarefa é longa com etapas (página) ou é o trabalho principal da tela |
| Diálogo (`Dialog`, `AlertDialog`) | Confirmar ação destrutiva, decisão que bloqueia, formulário curto pontual | É só para mostrar detalhe, ou o conteúdo tem rolagem longa |
| Linha que expande (`Collapsible`) | Detalhe secundário de itens de uma lista | O detalhe tem ações ou formulário próprios |
| Aba (`Tabs`) | Subtelas do mesmo assunto | As partes são independentes e mereciam item no menu |
| Página / rota nova | Trabalho principal, fluxo longo, conteúdo que merece link | Um painel ou a própria lista resolveriam sem trocar de contexto |
| Toast (`Toast`) | Confirmar que algo foi feito | A mensagem é a única fonte de informação essencial |

Antes de escolher entre painel lateral e diálogo para um cadastro, veja o que as telas vizinhas do mesmo assunto usam e siga o mesmo: o mesmo tipo de item abre sempre no mesmo lugar.

**Estados**
- Todo controle: padrão, hover, foco visível (anel `ring`), ativo, desabilitado (estilize pelos atributos do Base UI: `data-[disabled]:`, `data-[open]:`, `data-[invalid]:`).
- **Cursor diz o que dá para fazer:** botão, link, linha que abre, aba e caixa de marcar mostram `cursor-pointer`; desabilitado mostra o proibido.
- Todo bloco de dados: carregando (skeleton com o formato do conteúdo, não spinner no meio), vazio (diz o que fazer e oferece a ação), erro (o que houve + como tentar de novo), sem permissão.
- Sucesso de uma ação vira toast; nunca uma mensagem de sucesso dentro do componente, que empurra a tela. Erro que pede ação continua no fluxo, junto do que falhou.
- **Nunca deixar a pessoa sem resposta.** Todo clique e toda espera mostram algo em até ~100ms; nada de área em branco (`return null` enquanto carrega).
  - Carregando dados: **skeleton** com o formato do conteúdo, na mesma posição e tamanho. O que já se sabe aparece na hora (título, abas); só o que falta vira skeleton. Rota inteira: `pendingComponent` da rota.
  - Recarregando o que já está na tela (filtro, página seguinte, atualização automática): mantém os dados antigos à vista (`placeholderData: keepPreviousData` do TanStack Query), esmaecidos ou com indicador discreto.
  - Ação em andamento: o botão fica desabilitado e diz que está trabalhando ("Salvando…"); terminou, confirma ou explica o erro.
  - Espera longa (importação, exportação, relatório): progresso ou etapa atual, e a pessoa pode seguir usando o resto.

**Movimento**
- Leve animação no que abre e fecha por cima da tela (painel, modal, lista suspensa, dica): 150–200ms, ease-out, só opacidade e posição/escala, com `tw-animate-css` e os atributos `data-[starting-style]`/`data-[ending-style]` do Base UI.
- No Tailwind 4, `scale-*` e `translate-*` são propriedades próprias: a transição lista o que muda (`transition-[opacity,scale]`).
- Nada de animação de entrada da página nem de conteúdo. Respeitar `prefers-reduced-motion` (`motion-reduce:transition-none`).

## Anti-padrões (recuse)

- Rótulo em caixa alta com espaçamento largo acima de títulos ("eyebrow"); rótulos de seção em caixa alta.
- Card dentro de card; o mesmo raio em tudo.
- Bloco de "métrica herói" (número grande + gradiente) sem necessidade real.
- Gradiente, vidro/desfoque ou sombra dramática como enfeite; borda colorida lateral em cards ou alertas.
- Cor diferente por seção; cor forte em estado inativo; cor crua no componente.
- Frases de marketing, slogans, números inventados, texto de preenchimento.
- "→" pendurado em botões; numeração 01/02/03 sem sequência real.
- Modal como primeira opção; tooltip para informação essencial.
- Área em branco ou spinner no meio enquanto carrega, quando dá para mostrar o skeleton; clique sem resposta visível.
- Ícones de mais de um conjunto, emoji, ícone decorativo sem função.
- Componente reinventado (select, checkbox, diálogo feitos à mão) quando há no kit (`src/components/`) ou no Base UI.
- Telas do mesmo tipo com padrões diferentes (cada lista com um jeito de filtrar, cada formulário com um jeito de salvar).

## Auditoria (antes de entregar)

1. **Teste do apertar de olhos:** borrando a tela, dá para ver o que é principal, secundário e terciário? A ação primária é óbvia?
2. **Teste da troca:** se trocasse o logo, a tela serviria a qualquer sistema? Se sim, faltou contexto do domínio (termos, dados e fluxo reais).
3. **Escalas:** fontes, espaçamentos e raios estão nas escalas acima?
4. **Profundidade:** uma estratégia por elemento; sombra só no que flutua?
5. **Cor:** só tokens; acento só em ação, seleção, foco, link e série principal? Status têm rótulo além da cor? Contrastes passam nos dois temas?
6. **Estados:** vazio, carregando (skeleton), erro, sem permissão e foco previstos? Algum clique ou espera fica sem resposta visível?
7. **Regras de produto:** `*` nos obrigatórios, um só conjunto de ícones, pt-BR, paginação com total, dado pessoal protegido, confirmação só no destrutivo.
8. **Anti-padrões:** passe a lista acima item por item.
9. **Onde cada interação acontece:** cada ação está no padrão que o brief escolheu? Nada virou tela nova, modal ou painel por hábito?
10. **Celular:** a tela funciona em 390px (menu vira gaveta, tabela rola dentro da caixa, filtros quebram linha)? Campos com 16px no celular?
11. **Comportamento:** passe o `comportamento.md` item por item.
12. **Só teclado e zoom:** faça o verbo principal só com o teclado e confira com zoom de 200%. Nada some, nada fica coberto.
13. **Dados extremos:** nome longo, número grande, lista vazia e cheia, cliques repetidos, rede lenta e API fora.
14. **Custo do verbo principal:** conte os cliques e as trocas de contexto. Dá para tirar algum?
15. **Pelos olhos de quem usa:** percorra a tela como 2–3 papéis reais do projeto com a tarefa deles. Anote onde cada um trava.

Valide no navegador com o plugin `playwright` (claro, escuro e 390px).

**Severidade** de cada problema achado:

| Nível | Quando | O que fazer |
| --- | --- | --- |
| P0 | Impede a tarefa, perde dado ou mostra estado errado | Corrigir antes de entregar |
| P1 | Dificulta muito, viola acessibilidade AA, ou a pessoa ligaria para o suporte | Corrigir antes de entregar |
| P2 | Incomoda, mas tem caminho | Corrigir se couber no passo; senão, listar no resumo |
| P3 | Acabamento | Listar no resumo |

## Onde codar

- Rotas, componentes e testes: skill `react-component`. Dados da API: skill `consume-api`.
- **Kit primeiro:** antes de montar qualquer peça, confira `src/components/`; se não tiver, monte sobre o primitivo do Base UI (`@base-ui/react/<componente>`) e, se for reaproveitável, coloque no kit. HTML puro só onde não há equivalente.
- **Permissão:** ações sensíveis checam a permissão no servidor (API ou `createServerFn`), não só escondendo o botão.
- Dependência nova só pela skill `add-dependency`.
