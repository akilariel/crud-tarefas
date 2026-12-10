import fs from 'node:fs'
import { parse } from 'csv-parse'

const csvPath = new URL('../tasks.csv', import.meta.url)

// Uso: npm run import
// Lê tasks.csv em stream, parseia linha a linha com csv-parse
// e envia cada tarefa para POST /tasks. A API precisa estar rodando.
async function importTasks() {
  const parser = fs
    .createReadStream(csvPath)
    .pipe(parse({
      delimiter: ',',
      skip_empty_lines: true,
      from_line: 2, // pula o cabeçalho: title,description
    }))

  for await (const record of parser) {
    const [title, description] = record

    await fetch('http://localhost:3333/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, description }),
    })

    console.log(`Importada: ${title}`)
  }

  console.log('Importação concluída!')
}

importTasks()
