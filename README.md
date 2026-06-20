# CRUD de Usuários com Node.js, Express e SQLite

API REST para gerenciamento de usuários utilizando Node.js, Express e SQLite(`better-sqlite3`).

## Tecnologias Utilizadas

* Express
* better-sqlite3

## Funcionalidades

* Criar usuário
* Listar todos os usuários
* Buscar usuário por ID
* Atualizar usuário
* Remover usuário

## Estrutura do Projeto

```text
.
├── routes/
│   └── users.js
├── database.js
├── index.js
├── package.json
└── db.sqlite
```

## Instalação

Clone o repositório:

```bash
git clone https://github.com/dev-eduard/CRUD_DB.git
cd CRUD_DB
```

Instale as dependências:

```bash
npm i
```

ou

```bash
bun i
```

## Executando o Projeto

Inicie o servidor:

```bash
npm run start
```

ou

```bash
bun run start
```

O servidor vai rodar em:

```text
http://localhost:3000
```

## Endpoints

### Criar Usuário

**POST** `/users`

#### Body

```json
{
  "name": "João Silva",
  "email": "joao@example.com"
}
```

#### Resposta

```json
{
  "id": 1,
  "name": "João Silva",
  "email": "joao@example.com"
}
```

---

### Listar Usuários

**GET** `/users`

#### Resposta

```json
{
  "users": [
    {
      "id": 1,
      "name": "João Silva",
      "email": "joao@example.com"
    }
  ]
}
```

---

### Buscar Usuário por ID

**GET** `/users/:id`

#### Exemplo

```http
GET /users/1
```

#### Resposta

```json
{
  "user": {
    "id": 1,
    "name": "João Silva",
    "email": "joao@example.com"
  }
}
```

---

### Atualizar Usuário

**PUT** `/users/:id`

#### Body

```json
{
  "name": "João Atualizado",
  "email": "joao.novo@example.com"
}
```

#### Resposta

```json
{
  "updatedID": 1
}
```

---

### Remover Usuário

**DELETE** `/users/:id`

#### Exemplo

```http
DELETE /users/1
```

#### Resposta

```json
{
  "deletedID": 1
}
```

## Banco de Dados

O arquivo `db.sqlite` é criado automaticamente na primeira execução da aplicação.

Estrutura da tabela:

```sql
CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL
);
```

## Testando a API

Você pode utilizar ferramentas como:

* Postman
* Thunder Client(VS Code)
* cURL

#

Projeto desenvolvido para fins acadêmicos e de aprendizado.
