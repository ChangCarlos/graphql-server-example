# GraphQL Server Example

> Read this in [English](README.en.md).

Projeto de estudo desenvolvido acompanhando o [GraphQL Course for Beginners](https://www.youtube.com/watch?v=5199E50O7SI&t=4145s) do freeCodeCamp.

## Stack

- [Node.js](https://nodejs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Apollo Server](https://www.apollographql.com/docs/apollo-server/)
- [GraphQL](https://graphql.org/)

## Estrutura do projeto

```
src/
  _db.ts      # Dados em memória (games, authors, reviews)
  schema.ts   # Definição de tipos GraphQL (SDL)
  index.ts    # Resolvers e configuração do servidor
```

## Executando localmente

```bash
npm start
```

O servidor sobe em `http://localhost:4000`. O Apollo Sandbox fica disponível no mesmo endereço para executar queries interativamente.

## O que foi estudado

### Fundamentos do GraphQL

- O que é GraphQL e como se diferencia do REST
- O conceito de endpoint único com queries orientadas pelo cliente
- Tipos escalares: `String`, `Int`, `Float`, `Boolean`, `ID`
- Modificadores de tipo: não-nulo (`!`) e lista (`[]`)

### Schema Definition Language (SDL)

- Definição de tipos de objeto (`type Game`, `type Author`, `type Review`)
- Definição do tipo `Query` como ponto de entrada para operações de leitura
- Definição do tipo `Mutation` para operações de escrita
- Uso de tipos `input` (`AddGameInput`, `EditGameInput`) para agrupar argumentos de mutations

### Resolvers

- Estrutura dos resolvers e como espelham o schema
- Os quatro argumentos de um resolver: `parent`, `args`, `context`, `info`
- Uso do `parent` para resolver tipos relacionados (ex: `Game.reviews`, `Review.author`)
- Resolvers de query para retornar listas e itens individuais por ID
- Resolvers de mutation: `addGame`, `deleteGame`, `updateGame`

### Apollo Server

- Configuração de uma instância do Apollo Server com `typeDefs` e `resolvers`
- Iniciando o servidor standalone com `startStandaloneServer`

### Integração com TypeScript

- Tipagem dos argumentos dos resolvers para eliminar erros de `any` implícito
- Uso de `unknown` para parâmetros de resolver não utilizados
- Definição de interfaces (`Game`, `Author`, `Review`, `GameInput`, `GameEdits`) correspondentes ao schema
- Compilação com `tsc` antes de executar com Node.js

## Referências

- Tutorial: [GraphQL Course for Beginners — freeCodeCamp](https://www.youtube.com/watch?v=5199E50O7SI&t=4145s)
- Documentação Apollo Server: https://www.apollographql.com/docs/apollo-server/
- Especificação GraphQL: https://graphql.org/learn/
