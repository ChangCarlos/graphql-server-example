# GraphQL Server Example

> Leia em [Português](README.md).

Study project built by following the [GraphQL Course for Beginners](https://www.youtube.com/watch?v=5199E50O7SI&t=4145s) from freeCodeCamp.

## Stack

- [Node.js](https://nodejs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Apollo Server](https://www.apollographql.com/docs/apollo-server/)
- [GraphQL](https://graphql.org/)

## Project structure

```
src/
  _db.ts      # In-memory data (games, authors, reviews)
  schema.ts   # GraphQL type definitions (SDL)
  index.ts    # Resolvers and server setup
```

## Running locally

```bash
npm start
```

Server runs at `http://localhost:4000`. Apollo Sandbox is available at the same address for running queries interactively.

## What was covered

### GraphQL fundamentals

- What GraphQL is and how it differs from REST
- The concept of a single endpoint and client-driven queries
- Scalar types: `String`, `Int`, `Float`, `Boolean`, `ID`
- Non-null (`!`) and list (`[]`) type modifiers

### Schema Definition Language (SDL)

- Defining object types (`type Game`, `type Author`, `type Review`)
- Defining the `Query` type as the entry point for read operations
- Defining the `Mutation` type for write operations
- Using `input` types (`AddGameInput`, `EditGameInput`) to group mutation arguments

### Resolvers

- Resolver structure and how it mirrors the schema
- The four resolver arguments: `parent`, `args`, `context`, `info`
- Using `parent` to resolve nested/related types (e.g. `Game.reviews`, `Review.author`)
- Writing query resolvers to return lists and single items by ID
- Writing mutation resolvers: `addGame`, `deleteGame`, `updateGame`

### Apollo Server

- Setting up an Apollo Server instance with `typeDefs` and `resolvers`
- Starting a standalone server with `startStandaloneServer`

### TypeScript integration

- Typing resolver arguments to eliminate implicit `any` errors
- Using `unknown` for unused resolver parameters
- Defining interfaces (`Game`, `Author`, `Review`, `GameInput`, `GameEdits`) to match the schema shapes
- Compiling TypeScript with `tsc` before running with Node.js

## Reference

- Tutorial: [GraphQL Course for Beginners — freeCodeCamp](https://www.youtube.com/watch?v=5199E50O7SI&t=4145s)
- Apollo Server docs: https://www.apollographql.com/docs/apollo-server/
- GraphQL spec: https://graphql.org/learn/
