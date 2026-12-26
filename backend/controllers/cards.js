const Card = require("../models/card")
const cardRouter = require("express").Router()
const { validateCard } = require("../utils/validation")

cardRouter.get("/", async (request, response) => {
  const cards = await Card.find({ user: request.user._id }).populate("user", {
    email: 1,
    name: 1,
  })
  response.json(cards)
})

cardRouter.get("/:id", async (request, response) => {
  const id = request.params.id
  const card = await Card.findOne({ user: request.user._id, _id: id }).populate(
    "user",
    {
      email: 1,
      name: 1,
    },
  )
  if (!card) {
    return response.status(404).json({ error: "Card not found" })
  }
  response.json(card)
})

cardRouter.post("/", validateCard, async (request, response) => {
  const body = request.body
  const user = request.user

  const card = new Card({
    question: body.question,
    answer: body.answer,
    tags: body.tags,
    user: user._id,
  })

  const savedCard = await card.save()
  await savedCard.populate("user", { email: 1, name: 1 })
  user.cards = user.cards.concat(savedCard._id)
  await user.save()
  response.status(201).json(savedCard)
})

cardRouter.delete("/:id", async (request, response) => {
  const id = request.params.id
  const user = request.user
  const card = await Card.findById(id)

  if (!card) {
    return response.status(400).json({ error: "Card doesn't exist" })
  }

  if (card.user.toString() === user._id.toString()) {
    await Card.deleteOne({ _id: id })
    user.cards = user.cards.filter(cardId => cardId.toString() !== id)
    await user.save()
    response.status(204).end()
  } else {
    response.status(403).json({ error: "User is not authorized delete this card" })
  }
})

cardRouter.put("/:id", validateCard, async (request, response) => {
  const { question, answer } = request.body
  const user = request.user
  const id = request.params.id

  const card = await Card.findOne({ _id: id, user: user._id })

  if (!card) {
    return response.status(404).json({ error: "Card not found" })
  }

  card.question = question
  card.answer = answer

  const updatedCard = await card.save()

  response.json(updatedCard)
})

module.exports = cardRouter
