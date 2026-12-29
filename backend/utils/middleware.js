const jwt = require("jsonwebtoken")
const User = require("../models/user")

const tokenExtractor = (request, response, next) => {
  request.token = request.cookies.jwt
  next()
}

const userExtractor = async (request, response, next) => {
  if (!request.token) {
    return response.status(401).json({ error: "Token missing" })
  }

  const decodedToken = jwt.verify(request.token, process.env.SECRET)

  if (!decodedToken.id) {
    return response.status(401).json({ error: "Invalid token" })
  }

  const user = await User.findById(decodedToken.id)

  if (!user) {
    return response.status(401).json({ error: "User not found" })
  }

  request.user = user
  next()
}

const unknownEndpoint = (request, response) => {
  response.status(404).json({ error: "unknown endpoint" })
}

const errorHandler = (error, request, response, next) => {
  console.error(error)

  if (error.name === "CastError") {
    return response.status(400).json({ error: "Invalid id" })
  }

  if (error.name === "ValidationError") {
    return response.status(400).json({ error: "Validation failed" })
  }

  if (error.name === "MongoServerError" && error.code === 11000) {
    return response.status(400).json({ error: "Email already exists" })
  }

  if (error.name === "JsonWebTokenError") {
    return response.status(401).json({ error: "Invalid token" })
  }

  if (error.name === "TokenExpiredError") {
    return response.status(401).json({ error: "Token expired" })
  }

  next(error)
}

module.exports = {
  tokenExtractor,
  userExtractor,
  unknownEndpoint,
  errorHandler,
}
