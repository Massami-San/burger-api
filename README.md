# Burger API

API REST de uma hamburgueria, feita com Node.js, Express e Sequelize (PostgreSQL).

O front-end (telas de login e cadastro em React) está em [burger-web](https://github.com/Massami-San/burger-web).

> 🚧 **Projeto em desenvolvimento.** Algumas rotas ainda não estão completas.

## Tecnologias

- [Node.js](https://nodejs.org/) (ES Modules)
- [Express 5](https://expressjs.com/)
- [Sequelize](https://sequelize.org/) + [PostgreSQL](https://www.postgresql.org/)
- [Yup](https://github.com/jquense/yup) para validar os dados das requisições
- [bcryptjs](https://github.com/dcodeIO/bcrypt.js) para gerar o hash das senhas
- [Biome](https://biomejs.dev/) para lint e formatação

## Como rodar

### Pré-requisitos

- Node.js 22 ou superior
- pnpm
- PostgreSQL rodando em `localhost:5432` com um banco chamado `burguer-massami-db`

### Passo a passo

```bash
# 1. Instale as dependências
pnpm install

# 2. Crie o arquivo .env a partir do exemplo e preencha com seu usuário e senha do Postgres
cp .env.example .env

# 3. Rode as migrations para criar as tabelas
pnpm sequelize-cli db:migrate

# 4. Inicie o servidor (reinicia sozinho quando um arquivo muda)
pnpm dev
```

O servidor roda em `http://localhost:3001`.

## Rotas

| Método | Rota        | Descrição                      | Status                         |
| ------ | ----------- | ------------------------------ | ------------------------------ |
| POST   | `/users`    | Cadastra um usuário (nunca admin) | ✅ Pronta                      |
| POST   | `/session`  | Faz login com email e senha    | ✅ Pronta                      |
| POST   | `/products` | Cadastra um produto            | 🚧 Só valida, ainda não salva  |

### POST `/users`

```json
{
  "name": "Gabriel",
  "email": "gabriel@email.com",
  "password": "123456"
}
```

### POST `/session`

```json
{
  "email": "gabriel@email.com",
  "password": "123456"
}
```

### POST `/products`

```json
{
  "name": "X-Bacon",
  "price": 30,
  "category": "Hambúrgueres"
}
```

## Estrutura

```
src/
├── app/
│   ├── controllers/   # Lógica de cada rota
│   └── models/        # Models do Sequelize (User, Product)
├── config/            # Configuração do banco
├── database/
│   ├── migrations/    # Migrations das tabelas
│   └── index.js       # Conexão e inicialização dos models
├── app.js             # Configuração do Express
├── routes.js          # Definição das rotas
└── server.js          # Ponto de entrada
```

## Próximos passos

- [ ] Salvar o produto no banco em `POST /products`
- [ ] Upload da imagem do produto (campo `path`)
- [ ] Autenticação com token (JWT)
- [ ] Rotas para listar produtos
