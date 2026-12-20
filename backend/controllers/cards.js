const Card = require("../models/card")
const cardRouter = require("express").Router()

cardRouter.get("/", async (request, response) => {
  const cards = await Card.find({ user: request.user._id }).populate("user", {
    email: 1,
    name: 1,
  })
  response.json(cards)
})

cardRouter.post("/", async (request, response) => {
  const body = request.body
  const user = request.user

  const card = new Card({
    question: body.question,
    answer: body.answer,
    user: user._id,
  })

  const savedCard = await card.save()
  await savedCard.populate("user", { email: 1, name: 1 })
  user.cards = user.cards.concat(card._id)
  await user.save()
  response.status(201).json(savedCard)
})

module.exports = cardRouter
