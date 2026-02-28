import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import db from './_db.js';

import { typeDefs } from './schema.js';

interface Game {
    id: string;
    title: string;
    platform: string[];
}

interface Author {
    id: string;
    name: string;
    verified: boolean;
}

interface Review {
    id: string;
    rating: number;
    content: string;
    author_id: string;
    game_id: string;
}

interface GameInput {
    title: string;
    platform: string[];
}

interface GameEdits {
    title?: string;
    platform?: string[];
}

const resolvers = {
    Query: {
        games() {
            return db.games;
        },
        game(_: unknown, { id }: { id: string }) {
            return db.games.find(game => game.id === id);
        },

        reviews() {
            return db.reviews;
        },
        review(_: unknown, { id }: { id: string }) {
            return db.reviews.find(review => review.id === id);
        },

        authors() {
            return db.authors;
        },
        author(_: unknown, { id }: { id: string }) {
            return db.authors.find(author => author.id === id);
        }
    },
    Game: {
        reviews(parent: Game) {
            return db.reviews.filter(review => review.game_id === parent.id)
        }
    },
    Author: {
        reviews(parent: Author) {
            return db.reviews.filter(review => review.author_id === parent.id)
        }
    },
    Review: {
        author(parent: Review) {
            return db.authors.find(author => author.id === parent.author_id)
        },
        game(parent: Review) {
            return db.games.find(game => game.id === parent.game_id)
        }
    },
    Mutation: {
        deleteGame(_: unknown, { id }: { id: string }) {
            db.games = db.games.filter(game => game.id !== id);
            return db.games;
        },
        addGame(_: unknown, { game }: { game: GameInput }) {
            const newGame = {
                id: String(db.games.length + 1),
                ...game
            }
            db.games.push(newGame);
            return newGame;
        },
        updateGame(_: unknown, { id, edits }: { id: string; edits: GameEdits }) {
            db.games = db.games.map(game => {
                if (game.id === id) {
                    return { ...game, ...edits }
                }
                return game;
            })

            return db.games.find(game => game.id === id);
        }
    }
}

const server = new ApolloServer({
    typeDefs,
    resolvers
})

const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 },
});

console.log(`Server ready at ${url}`);