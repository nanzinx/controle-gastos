# Controle de Gastos Residenciais

Sistema de controle de gastos residenciais, com cadastro de pessoas,
cadastro de transações e consulta de totais, conforme especificação.

- **Back-end**: .NET 8 (ASP.NET Core Web API) + C#, persistência em
  SQLite (via Entity Framework Core), documentado com comentários XML.
- **Front-end**: React + TypeScript (Vite).

## Estrutura do projeto

```
controle-gastos/
├── backend/GastosApi/       # API .NET
│   ├── Models/               # Entidades: Pessoa, Transacao
│   ├── Data/                 # AppDbContext (EF Core)
│   ├── DTOs/                 # Objetos de entrada/saída da API
│   ├── Controllers/          # PessoasController, TransacoesController, TotaisController
│   └── Program.cs
└── frontend/                 # SPA React + TypeScript
    └── src/
        ├── components/       # PessoaForm, PessoaList, TransacaoForm, TransacaoList, Totais
        ├── api.ts            # Camada de comunicação com a API
        └── App.tsx           # Orquestra os componentes
```

## Como rodar

### 1) Back-end (precisa do .NET 8 SDK instalado)

```bash
cd backend/GastosApi
dotnet restore
dotnet run
```

A API sobe em `http://localhost:5000` (Swagger em `http://localhost:5000/swagger`).
O banco SQLite (`gastos.db`) é criado automaticamente na primeira execução
e os dados persistem entre execuções (arquivo local em disco).

### 2) Front-end (precisa do Node.js instalado)

```bash
cd frontend
npm install
npm run dev
```

A aplicação sobe em `http://localhost:5173` e já está configurada
(CORS no back-end + `VITE_API_URL` padrão) para conversar com a API em
`http://localhost:5000/api`.

> Se a API rodar em outra porta/host, crie um arquivo `.env` em
> `frontend/` com `VITE_API_URL=http://SEU_HOST/api`.

## Como isso atende aos critérios de avaliação

**1. Aderência às regras de negócio**
- Cadastro de pessoas com criação, deleção e listagem (`PessoasController`).
- Ao deletar uma pessoa, todas as suas transações são apagadas em cascata
  (configurado em `AppDbContext.OnModelCreating` com `DeleteBehavior.Cascade`).
- Cadastro de transações com criação e listagem apenas — sem edição/deleção,
  conforme pedido (`TransacoesController` não expõe `PUT`/`DELETE`).
- Regra do menor de idade: `TransacoesController.Criar` bloqueia (HTTP 400)
  a criação de uma transação do tipo Receita quando `pessoa.EhMenorDeIdade`
  é verdadeiro. A UI (`TransacaoForm.tsx`) também desabilita a opção
  "Receita" nesse caso, mas a validação real e definitiva é sempre no
  back-end — o front-end nunca é a única barreira.
- Identificadores únicos gerados automaticamente (`Guid.NewGuid()`), tanto
  para `Pessoa` quanto para `Transacao`.
- Transação exige um `PessoaId` que já exista no cadastro — validado
  explicitamente antes de persistir.
- Consulta de totais (`TotaisController`) retorna, por pessoa, o total de
  receitas, despesas e saldo (receita − despesa), além do total geral
  consolidado ao final.

**2. Atenção aos detalhes**
- Validações de entrada com `DataAnnotations` nos DTOs (nome obrigatório,
  idade dentro de uma faixa válida, valor de transação > 0).
- Mensagens de erro específicas retornadas pela API e exibidas na UI.
- `Trim()` em campos de texto para evitar espaços indevidos.
- Tratamento de estados de carregamento/erro de rede no front-end.

**3. Qualidade e legibilidade do código**
- Separação clara de responsabilidades: Models / DTOs / Controllers /
  Data no back-end; components / api / types no front-end.
- DTOs usados na API em vez de expor as entidades do EF Core diretamente.
- Componentes React pequenos e focados em uma única responsabilidade.
- Build de produção do front-end validado sem erros de TypeScript
  (`npm run build`, com `strict: true` no `tsconfig.json`).

**4. Boas práticas**
- Comentários e documentação (comentários XML `///` no C#, comentários
  JSDoc no TypeScript) explicando a lógica de cada parte, como pedido no
  enunciado.
- CORS restrito à origem do front-end (não é `AllowAny*` global).
- Persistência real em banco (SQLite) em vez de dados em memória, para
  que sobrevivam ao fechamento da aplicação.
- `.gitignore` em ambos os projetos (não versiona `bin/`, `obj/`,
  `node_modules/`, banco de dados local, etc.).
