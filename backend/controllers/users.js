const bcrypt = require("bcrypt")
const User = require("../models/user")
const usersRouter = require("express").Router()
const { validateUser } = require("../utils/validation")

usersRouter.post("/", validateUser, async (request, response) => {
  const { name, email, password } = request.body

  const saltRounds = 10
  const passwordHash = await bcrypt.hash(password, saltRounds)

  const user = new User({
    name: name,
    email: email,
    passwordHash: passwordHash,
  })

  const savedUser = await user.save()

  response.status(201).json(savedUser)
})

module.exports = usersRouter
