import { useEffect, useState } from "react"
import cardService from "../services/cards"

const Study = ({ setUser }) => {
  const [cards, setCards] = useState([])
  const [selectedTags, setSelectedTags] = useState([])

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

  const handleTagClick = tag => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(previousTags =>
        previousTags.filter(currentTag => currentTag !== tag),
      )
    } else {
      setSelectedTags(previousTags => previousTags.concat(tag))
    }
  }

  const handleStudy = () => {
    console.log("Study started")
  }

  const allTags = [...new Set(cards.map(card => card.tags).flat(1))]
  const filteredCards =
    selectedTags.length === 0
      ? cards
      : cards.filter(card => selectedTags.every(tag => card.tags.includes(tag)))

  return (
    <div className="flex flex-col items-center gap-10 mt-16">
      <h1 className="text-2xl font-bold">Start Practicing!</h1>
      <p>Select tags to narrow down your practice session.</p>
      <div className="flex flex-wrap justify-center gap-2">
        {allTags.map(tag => (
          <button
            key={tag}
            className={`btn ${selectedTags.includes(tag) ? "btn-secondary" : "btn-outline"}`}
            onClick={() => handleTagClick(tag)}
          >
            {tag}
          </button>
        ))}
      </div>
      <p>{filteredCards.length} cards available</p>
      <button
        onClick={handleStudy}
        className="btn text-lg"
        disabled={filteredCards.length === 0}
      >
        Start practicing
      </button>
    </div>
  )
}

export default Study
