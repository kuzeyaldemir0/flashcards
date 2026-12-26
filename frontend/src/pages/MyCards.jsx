import { useState, useEffect } from "react"
import cardService from "../services/cards"

const MyCards = ({ setUser }) => {
  const [cards, setCards] = useState([])
  const [question, setQuestion] = useState("")
  const [answer, setAnswer] = useState("")
  const [tags, setTags] = useState("")

  useEffect(() => {
    const getAllCards = async () => {
      try {
        const cards = await cardService.getAll()
        setCards(cards)
      } catch (error) {
        if (error.response?.status === 401) {
          localStorage.removeItem("user")
          setUser(null)
        } else {
          console.error(error)
        }
      }
    }

    getAllCards()
  }, [setUser])

  const handleAdd = async event => {
    event.preventDefault()

    try {
      const tagList = tags
        .split(",")
        .map(tag => tag.trim())
        .filter(tag => tag !== "")
      const newCard = await cardService.create({ question, answer, tags: tagList })
      setCards(previousCards => previousCards.concat(newCard))
      setQuestion("")
      setAnswer("")
      setTags("")
    } catch (error) {
      if (error.response?.status === 401) {
        localStorage.removeItem("user")
        setUser(null)
      } else {
        console.error(error)
      }
    }
  }

  const handleDelete = async id => {
    try {
      await cardService.deleteCard(id)
      setCards(previousCards => previousCards.filter(card => card.id !== id))
    } catch (error) {
      if (error.response?.status === 401) {
        localStorage.removeItem("user")
        setUser(null)
      } else {
        console.error(error)
      }
    }
  }

  return (
    <div>
      <form onSubmit={handleAdd} className="my-8">
        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs mx-auto border p-4">
          <legend className="fieldset-legend text-xl">Add a new card</legend>

          <label className="label">Question</label>
          <input
            type="text"
            className="input"
            placeholder="Question"
            value={question}
            onChange={e => setQuestion(e.target.value)}
          />

          <label className="label">Answer</label>
          <input
            type="text"
            className="input"
            placeholder="Answer"
            value={answer}
            onChange={e => setAnswer(e.target.value)}
          />

          <label className="label">Tags</label>
          <input
            type="text"
            className="input"
            placeholder="Tags"
            value={tags}
            onChange={e => setTags(e.target.value)}
          />

          <button type="submit" className="btn btn-neutral mt-4">
            Add Card
          </button>
        </fieldset>
      </form>
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-4/5 mx-auto">
        {cards.map(card => (
          <div key={card.id} className="card card-dash bg-base-200">
            <div className="card-body">
              <h2 className="card-title">Question</h2>
              <p>{card.question}</p>
              <h2 className="card-title">Answer</h2>
              <p>{card.answer}</p>
              {card.tags.length !== 0 && <h2 className="card-title">Tags</h2>}
              {card.tags?.map(tag => (
                <span key={tag} className="badge badge-secondary">
                  {tag}
                </span>
              ))}
              <div className="card-actions justify-end">
                <button
                  className="btn btn-outline btn-error"
                  onClick={() => handleDelete(card.id)}
                >
                  Delete Card
                </button>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  )
}

export default MyCards
