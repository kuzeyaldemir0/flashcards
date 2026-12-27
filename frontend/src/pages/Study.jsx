import { useEffect, useState } from "react"
import cardService from "../services/cards"
import TagSelection from "../components/TagSelection"

const Study = ({ setUser }) => {
  const [cards, setCards] = useState([])
  const [selectedTags, setSelectedTags] = useState([])
  const [isStudying, setIsStudying] = useState(false)
  const [showAnswer, setShowAnswer] = useState(false)
  const [userAnswer, setUserAnswer] = useState("")
  const [currentIdx, setCurrentIdx] = useState(0)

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

  const handleStudy = () => {
    setIsStudying(true)
  }

  const filteredCards =
    selectedTags.length === 0
      ? cards
      : cards.filter(card => selectedTags.every(tag => card.tags.includes(tag)))

  const handleFlip = () => {
    setShowAnswer(!showAnswer)
  }

  const handlePrev = () => {
    setCurrentIdx(currentIdx - 1)
    setUserAnswer("")
    setShowAnswer(false)
  }

  const handleNext = () => {
    setCurrentIdx(currentIdx + 1)
    setUserAnswer("")
    setShowAnswer(false)
  }

  if (isStudying) {
    return (
      <div className="flex flex-col items-center gap-6 mt-10">
        <h1 className="text-xl font-bold">
          Progress: {currentIdx + 1}/{filteredCards.length}
        </h1>
        <div className="card bg-base-100 w-96 shadow-sm">
          {!showAnswer && (
            <div className="card-body" onClick={handleFlip}>
              <h2 className="card-title">{filteredCards[currentIdx].question}</h2>
              <textarea
                className="textarea"
                placeholder="Enter your answer"
                onClick={event => event.stopPropagation()}
                value={userAnswer}
                onChange={e => setUserAnswer(e.target.value)}
              ></textarea>
            </div>
          )}
          {showAnswer && (
            <div className="card-body" onClick={handleFlip}>
              <h2 className="card-title">Correct answer</h2>
              <p>{filteredCards[currentIdx].answer} </p>
              <h2 className="card-title">Your answer</h2>
              <p>{userAnswer} </p>
            </div>
          )}
        </div>
        <div className="flex justify-between w-90">
          <button
            className="btn btn-secondary w-20"
            onClick={handlePrev}
            disabled={currentIdx <= 0}
          >
            Previous
          </button>
          <button
            className="btn btn-secondary w-20"
            onClick={handleNext}
            disabled={currentIdx >= filteredCards.length - 1}
          >
            Next
          </button>
        </div>
      </div>
    )
  } else {
    return (
      <TagSelection
        cards={cards}
        filteredCards={filteredCards}
        selectedTags={selectedTags}
        setSelectedTags={setSelectedTags}
        handleStudy={handleStudy}
      />
    )
  }
}

export default Study
