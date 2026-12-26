const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const User = require("../models/user")
const loginRouter = require("express").Router()
const { validateUser } = require("../utils/validation")

loginRouter.post("/", validateUser, async (request, response) => {
  const { email, password } = request.body

  const user = await User.findOne({ email: email })
  const passwordCorrect =
    user === null ? false : await bcrypt.compare(password, user.passwordHash)

  if (!passwordCorrect) {
    return response.status(401).json({
      error: "invalid email or password",
    })
  }

  const tokenPayload = {
    email: user.email,
    id: user._id,
  }

  const token = jwt.sign(tokenPayload, process.env.SECRET, { expiresIn: "7d" })

  response.status(200).json({ token: token, email: user.email })
})

module.exports = loginRouter
