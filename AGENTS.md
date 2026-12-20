# AGENTS.md

Orientações para agentes de IA ao trabalhar neste repositório.

## Propósito

`clone-tabnews-ia` — implementação do **TabNews** para o curso.dev.

## Stack

- Next.js com App Router (rotas em `app/`, API em `app/api/v1/`)
- React
- JavaScript puro (sem TypeScript)
- PostgreSQL 19.0 no Docker (`infra/compose.yaml`), acessado pelo `infra/database.js`
- Credenciais do banco local em `.env.development`
- Vitest para os testes (`tests/`)

## Comandos

```bash
npm run dev            # servidor de desenvolvimento
npm run build          # build de produção
npm run start          # serve o build
npm run lint           # verifica o código com o ESLint
npm run format         # formata o código com o Prettier
npm test               # sobe o banco, faz o build e roda os testes E2E
npm run services:up    # sobe o banco local no Docker
npm run services:stop  # para o banco local
npm run services:down  # remove o container do banco (mantém os dados)
```

## Testes

- **Toda rota precisa de um teste E2E.** Isso vale para páginas e endpoints da API. Ao criar ou alterar uma rota, crie ou atualize o teste correspondente em `tests/integration/`, espelhando o caminho da rota (por exemplo, `GET /api/v1/status` → `tests/integration/api/v1/status/get.test.js`).
- Os testes E2E acessam o servidor e o banco de dados **de verdade**: fazem requisições HTTP ao `next start` (endereço obtido com `inject("baseUrl")`) e usam o Postgres local. Não use mocks do servidor, do banco ou do `fetch`.
- O `npm test` cuida de tudo: sobe o banco, faz o build, liga o servidor, roda os testes e desliga o servidor no fim. Confirme que ele passa antes de concluir uma tarefa.

## Convenções

- Textos da interface e mensagens de commit são em português (pt-BR).
