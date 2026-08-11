# 💰 Controle de Gastos Residenciais

Sistema web para controle de gastos residenciais: cadastro de pessoas, cadastro de transações (receitas e despesas) e consulta de totais consolidados.

![.NET](https://img.shields.io/badge/.NET-8%2F10-512BD4?logo=dotnet&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-EF%20Core-003B57?logo=sqlite&logoColor=white)

---

## ✨ Visão geral

| | |
|---|---|
| 🧑‍🤝‍🧑 **Cadastro de pessoas** | Criação, listagem e exclusão (com remoção em cascata das transações) |
| 💸 **Cadastro de transações** | Criação e listagem de receitas/despesas, vinculadas a uma pessoa |
| 📊 **Consulta de totais** | Total de receitas, despesas e saldo por pessoa, além do total geral |
| 🔒 **Regra de negócio** | Pessoas menores de 18 anos só podem registrar despesas |
| 💾 **Persistência** | Banco SQLite local — os dados sobrevivem ao fechar a aplicação |

## 🗂️ Estrutura do projeto

controle-gastos/
├── backend/GastosApi/ # API em .NET (C#)
│ ├── Models/ # Entidades: Pessoa, Transacao
│ ├── Data/ # AppDbContext (Entity Framework Core)
│ ├── DTOs/ # Objetos de entrada/saída da API
│ ├── Controllers/ # PessoasController, TransacoesController, TotaisController
│ └── Program.cs # Configuração e inicialização
│
└── frontend/ # SPA em React + TypeScript (Vite)
└── src/
├── components/ # PessoaForm, PessoaList, TransacaoForm, TransacaoList, Totais
├── api.ts # Camada de comunicação com a API
├── types.ts # Tipos compartilhados
└── App.tsx # Componente raiz

## 🚀 Como rodar

### Pré-requisitos
- [.NET SDK](https://dotnet.microsoft.com/download) (8 ou superior)
- [Node.js](https://nodejs.org) (LTS)

### 1️⃣ Back-end (API)

```bash
cd backend/GastosApi
dotnet restore
dotnet run
```

A API sobe em **http://localhost:5000** (Swagger disponível em `/swagger`).
O banco SQLite (`gastos.db`) é criado automaticamente na primeira execução.

### 2️⃣ Front-end

Em um segundo terminal:

```bash
cd frontend
npm install
npm run dev
```

A aplicação sobe em **http://localhost:5173** e já está configurada para conversar com a API em `http://localhost:5000/api`.

> 💡 Se a API rodar em outra porta ou host, crie um arquivo `.env` em `frontend/` com:
> `VITE_API_URL=http://SEU_HOST/api`

## 🧭 Uso

1. Cadastre uma ou mais **pessoas** (nome e idade).
2. Cadastre **transações** vinculadas a elas — escolhendo descrição, valor e tipo (receita ou despesa).
   - Pessoas menores de 18 anos só podem registrar despesas; a opção "Receita" fica bloqueada automaticamente.
3. Acompanhe a **consulta de totais**, que mostra receitas, despesas e saldo por pessoa, e o total geral ao final.

## 🛠️ Stack técnica

- **Back-end:** ASP.NET Core Web API, Entity Framework Core, SQLite
- **Front-end:** React, TypeScript, Vite
- **Comunicação:** REST (JSON), CORS restrito à origem do front-end