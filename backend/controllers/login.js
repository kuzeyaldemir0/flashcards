const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const User = require("../models/user")
const loginRouter = require("express").Router()
const { validateUser } = require("../utils/validation")
const { userExtractor } = require("../utils/middleware")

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

  response.cookie("jwt", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days, match JWT's expiry
  })

  response.status(200).json({ id: user.id, email: user.email, name: user.name })
})

loginRouter.get("/me", userExtractor, (request, response) => {
  response.json({
    id: request.user.id,
    email: request.user.email,
    name: request.user.name,
  })
})

module.exports = loginRouter
