const {gql} = require('apollo-server-express');
const db = require('../database');

const typeDefs = gql`
    extend type Query {
        priorities: [Priority]
        priority(id: ID!): Priority
    }

    type Priority {
        id: ID!
        slug: String
        name: String
    }
`

const resolvers = {
    Query: {
        priorities: async () => db.priorities.findAll(),
        priority: async (obj, args, context, info) =>
            db.priorities.findByPk(args.id),
    },
}

module.exports = {
    typeDefs,
    resolvers
}