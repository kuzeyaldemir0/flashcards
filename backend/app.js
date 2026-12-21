const express = require("express")
const loginRouter = require("./controllers/login")
const usersRouter = require("./controllers/users")
const cardRouter = require("./controllers/cards")
const middleware = require("./utils/middleware")

const app = express()

app.use(express.json())

app.use(middleware.tokenExtractor)

app.use("/api/login", loginRouter)
app.use("/api/users", usersRouter)
app.use("/api/cards", middleware.userExtractor, cardRouter)

app.use(middleware.unknownEndpoint)
app.use(middleware.errorHandler)

module.exports = app
