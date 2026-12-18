<div align="center">

# 🏎️ Formula 1 — Minimal API

### API REST desenvolvida com Node.js e Fastify

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Fastify](https://img.shields.io/badge/Fastify-000000?style=for-the-badge&logo=fastify&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)

Projeto desenvolvido para o desafio de programação da DIO.

</div>

---

## 📖 Sobre o projeto

Esta aplicação consiste em uma API REST para gerenciamento
de pilotos e equipes de Fórmula 1, desenvolvida utilizando
Node.js e Fastify.

O projeto explora operações CRUD, validação de dados,
tratamento de erros e organização de rotas HTTP.

## 🚀 Tecnologias

| Tecnologia | Finalidade |
|------------|------------|
| Node.js 22+ | Ambiente de execução |
| Fastify 5 | Framework HTTP |
| JavaScript | Linguagem de programação |
| JSON Schema | Validação dos dados |
| Node Test Runner | Testes automatizados |
| Git e GitHub | Versionamento |

## ⚙️ Funcionalidades

- [x] Cadastro de pilotos
- [x] Listagem de pilotos
- [x] Consulta por ID
- [x] Atualização de pilotos
- [x] Exclusão de pilotos
- [x] Gerenciamento de equipes
- [x] Transferência de pilotos
- [x] Validação de dados
- [x] Tratamento de erros
- [x] Testes automatizados

## 📂 Estrutura do projeto

```text
api-f1/
├── src/
│   ├── app.js
│   └── server.js
├── test/
│   └── api.test.js
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## 💻 Como executar

É necessário ter Node.js 22 ou superior instalado.

### Clone o repositório

```bash
git clone https://github.com/gabrielaalvesx/minimal-api-formula-1.git
cd minimal-api-formula-1
```

### Instale as dependências

```bash
npm ci
```

### Inicie o servidor

```bash
npm start
```

A API estará disponível em:

http://127.0.0.1:3333

## 🏁 Endpoints

### Pilotos

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | /pilotos | Listar pilotos |
| GET | /pilotos/:id | Buscar piloto |
| POST | /pilotos | Cadastrar piloto |
| PUT | /pilotos/:id | Atualizar piloto |
| DELETE | /pilotos/:id | Excluir piloto |

### Equipes

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | /equipes | Listar equipes |
| GET | /equipes/:id | Buscar equipe |
| POST | /equipes | Cadastrar equipe |
| PUT | /equipes/:id | Atualizar equipe |
| DELETE | /equipes/:id | Excluir equipe |

## 📡 Exemplos de requisições

### Cadastrar piloto

`POST /pilotos`

```json
{
  "nome": "Gabriel Silva",
  "numero": 27,
  "equipeId": 1
}
```

### Cadastrar equipe

`POST /equipes`

```json
{
  "nome": "Veloz Racing",
  "pais": "Brasil"
}
```

### Exemplo de resposta

`GET /pilotos/1`

```json
{
  "id": 1,
  "nome": "Charles Leclerc",
  "numero": 16,
  "equipeId": 1
}
```

## 🛡️ Regras de negócio

- Cada piloto possui um número exclusivo entre 1 e 99.
- Todo piloto deve pertencer a uma equipe existente.
- Equipes possuem nomes exclusivos.
- Equipes com pilotos vinculados não podem ser excluídas.
- Os identificadores são gerados automaticamente.

## 📋 Códigos HTTP

| Código | Significado |
|--------|-------------|
| 200 | Operação realizada |
| 201 | Registro criado |
| 204 | Registro excluído |
| 400 | Dados inválidos |
| 404 | Registro não encontrado |
| 409 | Conflito de dados |
| 500 | Erro interno |

## 🧪 Testes automatizados

```bash
npm test
```

A aplicação possui testes para operações CRUD,
validação de dados, conflitos e transferência de pilotos.

## 💾 Armazenamento

Os dados são armazenados em memória e restaurados
ao estado inicial quando o servidor é reiniciado.

## 🎯 Aprendizados

- Desenvolvimento de APIs REST
- Métodos HTTP
- Programação assíncrona
- Manipulação de JSON
- Validação de requisições
- Testes automatizados
- Controle de versão

## 🔮 Melhorias futuras

- [ ] Integração com banco de dados
- [ ] Documentação Swagger
- [ ] Autenticação JWT
- [ ] Cadastro de circuitos
- [ ] Histórico de corridas
- [ ] Classificação de pilotos

---

<div align="center">

## 👨‍💻 Autoria

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github)](https://github.com/gabrielaalvesx)

Desenvolvido por [@gabrielaalvesx](https://github.com/gabrielaalvesx)

🏁 Projeto educacional — Digital Innovation One

</div>
