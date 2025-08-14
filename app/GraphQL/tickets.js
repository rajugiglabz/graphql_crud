const {gql} = require('apollo-server-express');
const db = require('../database');

const typeDefs = gql`
    extend type Query {
        tickets: [Ticket]
        ticket(id: ID!): Ticket
    }

    extend type Mutation {
        createTicket(subject: String!, user_id: Int!, status_id: Int!, priority_id: Int!): Ticket
        updateTicket(id: ID!, subject: String, status_id: Int, priority_id: Int): Ticket
        deleteTicket(id: ID!): Boolean
    }

    type Ticket {
        id: ID!
        subject: String
        priority_id: Int
        priority: Priority
        status_id: Int
        status: Status
        user_id: Int
        user: User
        assigned_to_user_id: Int
        assigned_to_user: User
    }
`

const resolvers = {
    Query: {
        tickets: async () => db.tickets.findAll(),
        ticket: async (obj, args, context, info) =>
            db.tickets.findByPk(args.id),
    },
    Mutation: {
      createTicket: async (obj, args) => {
        return await db.tickets.create({
          subject: args.subject,
          user_id: args.user_id,
          status_id: args.status_id,
          priority_id: args.priority_id,
        });
      },

      updateTicket: async (obj, args) => {
        const ticket = await db.tickets.findByPk(args.id);
        if (!ticket) throw new Error("Ticket not found");

        await ticket.update({
          subject: args.subject ?? ticket.subject,
          status_id: args.status_id ?? ticket.status_id,
          priority_id: args.priority_id ?? ticket.priority_id,
        });

        return ticket;
      },

      deleteTicket: async (obj, args) => {
        const ticket = await db.tickets.findByPk(args.id);
        if (!ticket) return false;

        await ticket.destroy();
        return true;
      },
  },
    Ticket: {
        user: async (obj, args, context, info) =>
            db.users.findByPk(obj.user_id),
        priority: async (obj, args, context, info) =>
            db.priorities.findByPk(obj.priority_id),
        status: async (obj, args, context, info) =>
            db.status.findByPk(obj.status_id),
        assigned_to_user: async (obj, args, context, info) =>
            db.users.findByPk(obj.assigned_to_user_id),
    },
}

module.exports = {
    typeDefs,
    resolvers
}