const validateCard = (request, response, next) => {
  const { question, answer } = request.body ?? {}

  if (typeof question !== "string" || !question.trim()) {
    return response.status(400).json({
      error: "Question must be a non-empty string",
    })
  }

  if (typeof answer !== "string" || !answer.trim()) {
    return response.status(400).json({
      error: "Answer must be a non-empty string",
    })
  }

  next()
}

const validateUser = (request, response, next) => {
  const { email, password } = request.body ?? {}
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (typeof email !== "string" || !emailRegex.test(email.trim())) {
    return response.status(400).json({ error: "Invalid email address" })
  }

  if (typeof password !== "string" || password.length < 4) {
    return response
      .status(400)
      .json({ error: "Password must be at least 4 characters" })
  }

  next()
}

module.exports = { validateCard, validateUser }
