# Seriesaholic

A TV show tracker with an automatic watch queue, TMDB discovery, TV Time history import, and shared SSO across `daviandrade.dev`.

Live app: [seriesaholic.daviandrade.dev](https://seriesaholic.daviandrade.dev)

---

## English

### What it does

- Organize your TV library (watching, plan to watch, up to date, finished, dropped)
- Automatic home queue sorted by aired episodes you still need to watch
- Browse and search the TMDB catalog, or add custom shows
- Mark single episodes or full seasons as watched
- Import existing history from TV Time (GDPR `.zip`, `.csv`, or `.json`)
- Track watch-time stats, favorite genres, and marathons
- Keyboard command menu (`Cmd+K` / `Ctrl+K`), PT/EN language toggle, light/dark themes, and WCAG 2.2 AA accessibility

Visitors can explore Discover, Search, and a sample library without signing in. Saving your own library uses [auth.daviandrade.dev](https://auth.daviandrade.dev).

### Key design choices

- **Domain-driven watch queue:** Buckets ("Watch now", "Behind", "Up to date", "Finished") are computed from aired vs. watched counts and recent activity rather than manual status alone.
- **Background import jobs:** Large TV Time exports run as trackable import jobs with failure resolution so uploads never block requests.
- **Bilingual data at rest:** Portuguese and English titles/synopses are stored side by side so switching languages stays instant.
- **Shared auth hub:** Sessions come from `auth.daviandrade.dev` via one-time-token bootstrap and client renewal.
- **Shared design system:** Consumes [`@daviandrade/ui`](https://www.npmjs.com/package/@daviandrade/ui) ([GitHub](https://github.com/daviandradedev/daviandrade-ui) · [Storybook](https://ui.daviandrade.dev)), authored by Davi Andrade, for shared UI primitives, theming, and WCAG 2.2 AA accessibility.

### Stack

Next.js 16 · React 19 · TypeScript · `@daviandrade/ui` · Tailwind CSS 4 · Prisma · Neon PostgreSQL · TMDB API · Better Auth · Vitest · `axe-core`

### Run locally

```bash
git clone https://github.com/daviandradedev/seriesaholic.git
cd seriesaholic
pnpm install
cp .env.example .env
pnpm run db:setup
pnpm run dev
```

Fill Neon `DATABASE_URL`, `DIRECT_URL`, `TMDB_API_KEY`, and auth hub variables in `.env`, then open [http://localhost:3500](http://localhost:3500).

### Scripts

| Command | Description |
| --- | --- |
| `pnpm run dev` | Start locally on port 3500 |
| `pnpm test` | Run unit and accessibility tests |
| `pnpm run lint` | Run ESLint |
| `pnpm run db:setup` | Run migrations and seed catalog |
| `pnpm run db:refresh-aired` | Recalculate aired episodes in the library |

---

## Português

### O que faz

- Organiza sua biblioteca pessoal de séries (assistindo, quero ver, em dia, concluídas, abandonadas)
- Fila automática na home ordenada pelos episódios já lançados que faltam assistir
- Explora e busca no catálogo do TMDB ou permite cadastrar séries manuais
- Marca episódios individuais ou temporadas inteiras
- Importa histórico do TV Time (`.zip` do GDPR, `.csv` ou `.json`)
- Mostra estatísticas de tempo assistido, gêneros e maratonas
- Menu de comandos (`Cmd+K` / `Ctrl+K`), idioma PT/EN, tema claro/escuro e acessibilidade WCAG 2.2 AA

Visitantes podem explorar Descobrir, Buscar e uma demonstração sem conta. Para salvar sua biblioteca, o login usa [auth.daviandrade.dev](https://auth.daviandrade.dev).

### Principais decisões

- **Fila guiada por regra de domínio:** Os grupos ("Assistir agora", "Atrasadas", "Em dia", "Finalizadas") são calculados pelos episódios ao ar vs. assistidos e atividade recente.
- **Importação em jobs:** Uploads grandes do TV Time rodam como jobs com resolução de falhas, sem travar requisições.
- **Dados bilíngues salvos:** Títulos e sinopses ficam em PT e EN no banco para trocar o idioma na hora, sem refazer chamadas ao TMDB.
- **Auth hub compartilhado:** Sessões centralizadas em `auth.daviandrade.dev` com bootstrap por token único.
- **Design system compartilhado:** Consome [`@daviandrade/ui`](https://www.npmjs.com/package/@daviandrade/ui) ([GitHub](https://github.com/daviandradedev/daviandrade-ui) · [Storybook](https://ui.daviandrade.dev)), criado por Davi Andrade, para componentes compartilhados, temas e acessibilidade WCAG 2.2 AA.

### Stack

Next.js 16 · React 19 · TypeScript · `@daviandrade/ui` · Tailwind CSS 4 · Prisma · Neon PostgreSQL · TMDB API · Better Auth · Vitest · `axe-core`

### Rodar localmente

```bash
git clone https://github.com/daviandradedev/seriesaholic.git
cd seriesaholic
pnpm install
cp .env.example .env
pnpm run db:setup
pnpm run dev
```

Preencha `DATABASE_URL`, `DIRECT_URL`, `TMDB_API_KEY` e as variáveis do auth hub no `.env`, depois abra [http://localhost:3500](http://localhost:3500).

### Scripts

| Comando | Descrição |
| --- | --- |
| `pnpm run dev` | Sobe o app local na porta 3500 |
| `pnpm test` | Roda testes unitários e de acessibilidade |
| `pnpm run lint` | Roda ESLint |
| `pnpm run db:setup` | Aplica migrations e popula o catálogo |
| `pnpm run db:refresh-aired` | Reconta episódios já lançados na biblioteca |
