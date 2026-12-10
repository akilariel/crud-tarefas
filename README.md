# CRUD de Tarefas — API em Node.js

API para gerenciamento de tarefas, sem framework (Node.js puro, `node:http`), com persistência em `db.json` e importação em massa via CSV com `csv-parse`.

## Como rodar

```bash
npm install
npm start
# servidor em http://localhost:3333
```

## Rotas

| Método | Rota | Descrição |
| --- | --- | --- |
| `POST` | `/tasks` | Cria uma tarefa. Body: `{ "title", "description" }` → `201` |
| `GET` | `/tasks` | Lista todas as tarefas |
| `GET` | `/tasks?search=texto` | Lista filtrando por `title` ou `description` |
| `PUT` | `/tasks/:id` | Atualiza `title` e/ou `description` → `204` |
| `DELETE` | `/tasks/:id` | Remove a tarefa → `204` |
| `PATCH` | `/tasks/:id/complete` | Marca/desmarca como concluída (`completed_at`) → `204` |

Tarefa criada tem: `id` (UUID), `title`, `description`, `completed_at` (null), `created_at`, `updated_at`.

Erros: `400` quando faltam `title`/`description` no POST (ou nenhum campo no PUT); `404` quando a tarefa não existe no PUT/DELETE/PATCH.

## Importação via CSV

O arquivo `tasks.csv` tem cabeçalho `title,description`. Com a API rodando:

```bash
npm run import
```

O script `src/import-csv.js` lê o CSV em stream, usa `csv-parse` e faz um `POST /tasks` por linha.

## Testando com curl

```bash
# criar
curl -X POST http://localhost:3333/tasks -H 'Content-Type: application/json' -d '{"title":"Estudar Node.js","description":"Revisar streams"}'

# listar e filtrar
curl http://localhost:3333/tasks
curl "http://localhost:3333/tasks?search=node"

# atualizar (troque ID)
curl -X PUT http://localhost:3333/tasks/ID -H 'Content-Type: application/json' -d '{"title":"Estudar Node.js e CSV"}'

# concluir / reabrir
curl -X PATCH http://localhost:3333/tasks/ID/complete

# remover
curl -X DELETE http://localhost:3333/tasks/ID
```

## Estrutura

```
src/
  server.js          # servidor http, roteamento
  routes.js          # rotas do CRUD
  database.js        # persistência em db.json (select/insert/update/delete)
  import-csv.js      # importação em massa via csv-parse
  middlewares/json.js
  utils/build-route-path.js
  utils/extract-query-params.js
tasks.csv            # exemplo para importação
db.json              # gerado automaticamente na primeira execução
```
