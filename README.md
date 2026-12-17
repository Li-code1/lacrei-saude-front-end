# Lacrei Saúde — Desafio Técnico Front-end

Aplicação com duas páginas (**Início** e **Buscar atendimento**) feita em **Next.js 15 (App Router) + TypeScript + Styled-Components**, seguindo os princípios do Marsha Design System da Lacrei Saúde.

- **Deploy:** https://lacrei-saude-front-end.vercel.app
- **Trilha:** Front-end


## Capturas de tela

| Início (desktop) | Buscar atendimento (desktop) |
| --- | --- |
| ![Página inicial no desktop](docs/home-desktop.jpg) | ![Página de busca no desktop](docs/buscar-desktop.jpg) |
Testes com NVDA

## Rodar localmente

```bash
npm install
npm run dev        # http://localhost:3000
```

## Build e deploy

```bash
npm run build && npm start
```

Deploy sugerido na **Vercel**: importe o repositório do GitHub; nenhuma variável de ambiente é necessária. Cada push em `main` gera um deploy de produção e cada branch/PR gera um Preview Deploy.

## Rollback

Na Vercel, abra _Deployments_, escolha um deploy anterior estável e use **Promote to Production** (ou _Instant Rollback_). Alternativamente, `git revert <commit>` e novo push.

## Testes

```bash
npm test             # Jest + React Testing Library
npm run test:coverage
```

| Componente | O que é verificado |
| --- | --- |
| `Header` | navegação principal, `aria-current`, menu mobile com `aria-expanded` |
| `Footer` | landmark `contentinfo`, links externos com `rel="noopener noreferrer"` |
| `Button` / `ButtonLink` | clique, estado desabilitado, navegação por `href` |
| `SearchProfessionals` | filtro por texto e especialidade, estado vazio, limpar filtros |
| `ProfessionalCard` | expandir/recolher detalhes, registrar interesse com `role="status"` |

## Funcionalidades

- Componentes: `Button` (primary, secondary, danger) e `TextField` (default, hover, focus, disabled, success, error). Histórico em `CHANGELOG.md`.

- 2 páginas com roteamento (`/` e `/buscar`).
- Botões com ação real: **Buscar atendimento** (navega), **Sou profissional de saúde** (expande painel), **Limpar filtros**, **Ver detalhes** e **Tenho interesse** (nos cards).
- Mock de API (bônus): `src/lib/professionals.ts` simula uma chamada assíncrona lendo `src/data/professionals.json`. Os dados são fictícios.

## Acessibilidade e responsividade

- HTML semântico (`header`, `nav`, `main`, `footer`, `section`, `article`), link "Pular para o conteúdo", um `h1` por página.
- Alvos de toque de no mínimo 48px, foco visível de 3px, `prefers-reduced-motion` respeitado.
- Regiões `role="status"` anunciam o número de resultados e a confirmação de interesse.
- Mobile-first: menu recolhível no mobile, grade de 1, 2 e 3 colunas.
- Contraste: o verde `#018762` com texto branco tem cerca de 4,5:1 (limite AA), por isso links de texto usam o tom mais escuro `#016B4E`.

## Teste com leitor de tela

Teste básico feito com o **NVDA** (Windows, Chrome) no site publicado. O Visualizador de Fala do NVDA registrou a leitura de:

- o título de cada página ("Lacrei Saúde — cuidado com acolhimento" e "Buscar atendimento — Lacrei Saúde");
- o link da página atual, anunciado como "página atual";
- o texto alternativo da ilustração da página inicial;
- o nome e a cidade dos cards de profissionais (ex.: "Dr. Caio Ferraz (fictício)" e "Rio de Janeiro, RJ").

![Visualizador de Fala do NVDA durante o teste](docs/nvda.jpg)

Em um segundo teste na página **Buscar atendimento**, o NVDA anunciou o título como "título nível 1 Buscar atendimento", leu o parágrafo de apoio ("Filtre por nome, cidade ou especialidade...") e leu, nos cards, o nome do profissional, a especialidade e a modalidade (ex.: "Dra. Laís Moreira (fictícia)", "Psicologia", "Online").

![Visualizador de Fala do NVDA na página de busca](docs/nvda-busca.jpg)

Os estados dos controles (`aria-expanded`, `role="status"`) também são verificados nos testes automatizados. Como teste complementar, a leitura em voz alta do Chrome na página de busca leu o título, o texto de apoio e a dica do campo em ordem lógica.

![Leitura em voz alta do Chrome na página de busca](docs/leitura-em-voz-alta.jpg)

## Notas de Lighthouse

Medição local (`localhost:3000`, modo Mobile, aba anônima):

| Categoria | Nota | Mínimo exigido |
| --- | --- | --- |
| Performance | 90 | 80 |
| Acessibilidade | 100 | 90 |
| Boas práticas | 96 | n/a |
| SEO | 92 | n/a |

![Relatório do Lighthouse (medição local)](docs/lighthouse-local.jpg)

_Medição no deploy público (Vercel):_ Performance: 90 / Acessibilidade: 100

![Relatório do Lighthouse no deploy da Vercel](docs/lighthouse-vercel.jpg)

## Justificativas visuais e técnicas

- **Tokens** em `src/styles/theme.ts`, com nomes inspirados na Marsha (`color-background-default`, `border-radius-md`, `spacing-inset-xs`...). Itens confirmados no guia: Nunito, verde `#018762`, raio de 16px, espaçamento de 8px e alvo de 48px. As demais cores e a escala tipográfica são **provisórias** e precisam ser conferidas no Figma.
- **Fonte** Nunito (subset latin) servida localmente com `next/font/local`, com preload e `display: swap`.
- **Styled-Components com App Router:** `StyledComponentsRegistry` em `src/lib/registry.tsx` garante SSR sem quebra de estilo.
- **Imagem** com `next/image` e `loading="lazy"`.

## Uso de IA e Refatoração

- A estrutura inicial do projeto, dos componentes e dos testes foi gerada com apoio do Claude (Anthropic), a partir do enunciado e de prints do Guia de Estilo. Nenhum dado pessoal real ou credencial foi enviado nos prompts.
- Limitações encontradas no primeiro rascunho: tokens de cor e tipografia não confirmados no Figma; teste do Header falhou porque o menu mobile começa oculto (corrigido abrindo o menu no teste); testes perderam o `ThemeProvider` no `rerender` (corrigido com `wrapper`); TypeScript 6 não reconhecia o import de CSS (adicionado `css.d.ts` e fixado TypeScript 5).

