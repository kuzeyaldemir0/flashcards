const express = require("express")
const loginRouter = require("./controllers/login")
const logoutRouter = require("./controllers/logout")
const usersRouter = require("./controllers/users")
const cardRouter = require("./controllers/cards")
const middleware = require("./utils/middleware")
const cookieParser = require("cookie-parser")

const app = express()

app.use(express.static("dist"))

app.use(express.json())
app.use(cookieParser())

app.use(middleware.tokenExtractor)

app.use("/api/login", loginRouter)
app.use("/api/logout", logoutRouter)
app.use("/api/users", usersRouter)
app.use("/api/cards", middleware.userExtractor, cardRouter)

app.get(["/login", "/signup", "/study"], (request, response) => {
  response.sendFile("index.html", { root: "dist" })
})

app.use(middleware.unknownEndpoint)
app.use(middleware.errorHandler)

module.exports = app
