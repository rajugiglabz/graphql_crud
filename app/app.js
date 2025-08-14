const express = require('express')
const { ApolloServer } = require('apollo-server-express')
const bodyParser = require('body-parser')
const cors = require('cors')

const tickets = require('./GraphQL/tickets')
const status = require('./GraphQL/status')
const users = require('./GraphQL/users')
const priorities = require('./GraphQL/priorities')

const startServer = async () => {
    const app = express()

    app.use(cors())

    const server = new ApolloServer({
        modules: [tickets, status, users, priorities],
    })

    //app.use(bodyParser.json())
    //app.use(bodyParser.urlencoded({ extended: true }))
    


    await server.start()
    server.applyMiddleware({ app })

    app.get('/', (req, res) => res.send('Hello World!'))

    app.listen({ port: 5000 }, () =>
        console.log(`🚀 Server ready at http://localhost:5000${server.graphqlPath}`),
    )
}

startServer()