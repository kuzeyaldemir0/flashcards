const logoutRouter = require("express").Router()

logoutRouter.post("/", (request, response) => {
  response.clearCookie("jwt", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  })
  response.status(204).end()
})

module.exports = logoutRouter
