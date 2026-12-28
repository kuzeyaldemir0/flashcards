import { useEffect, useState } from "react"
import cardService from "../services/cards"
import TagSelection from "../components/TagSelection"

const Study = ({ setUser }) => {
  const [cards, setCards] = useState([])
  const [cardsToStudy, setCardsToStudy] = useState([])
  const [selectedTags, setSelectedTags] = useState([])
  const [isStudying, setIsStudying] = useState(false)
  const [showAnswer, setShowAnswer] = useState(false)
  const [userAnswer, setUserAnswer] = useState("")
  const [currentIdx, setCurrentIdx] = useState(0)
  const [completedCardIds, setCompletedCardIds] = useState([])
  const [isFinished, setIsFinished] = useState(false)

  const currentCard = cardsToStudy[currentIdx]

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

  const filteredCards =
    selectedTags.length === 0
      ? cards
      : cards.filter(card => selectedTags.every(tag => card.tags.includes(tag)))

  const remainingCardsCount = filteredCards.length - completedCardIds.length

  const handleStudy = () => {
    setIsStudying(true)
    setCardsToStudy(filteredCards)
  }

  const handleFlip = () => {
    setShowAnswer(!showAnswer)
  }

  const handlePrev = () => {
    setShowAnswer(false)
    setUserAnswer("")
    setCurrentIdx(currentIdx - 1)
  }

  const handleNext = () => {
    setShowAnswer(false)
    setUserAnswer("")
    setCurrentIdx(currentIdx + 1)
  }

  const handleCompleted = event => {
    event.stopPropagation()

    setCompletedCardIds(prevIds =>
      prevIds.includes(currentCard.id) ? prevIds : prevIds.concat(currentCard.id),
    )

    if (currentIdx < cardsToStudy.length - 1) {
      setShowAnswer(false)
      setUserAnswer("")
      setCurrentIdx(currentIdx + 1)
    } else if (currentIdx === cardsToStudy.length - 1) {
      setIsStudying(false)
      setIsFinished(true)
    }
  }

  const handleRedo = event => {
    event.stopPropagation()

    // Remove the card from completed cards if applicable.
    setCompletedCardIds(prevIds => prevIds.filter(id => id !== currentCard.id))

    if (currentIdx < cardsToStudy.length - 1) {
      setShowAnswer(false)
      setUserAnswer("")
      setCurrentIdx(currentIdx + 1)
    } else if (currentIdx === cardsToStudy.length - 1) {
      setIsStudying(false)
      setIsFinished(true)
    }
  }

  const handleRestart = () => {
    setIsStudying(true)
    setIsFinished(false)
    setShowAnswer(false)
    setUserAnswer("")
    setCurrentIdx(0)
    setCardsToStudy(
      filteredCards.filter(card => !completedCardIds.includes(card.id)),
    )
  }

  const handleStudyAgain = () => {
    setIsStudying(true)
    setIsFinished(false)
    setShowAnswer(false)
    setUserAnswer("")
    setCurrentIdx(0)
    setCardsToStudy(filteredCards)
    setCompletedCardIds([])
  }

  const handleEndSession = () => {
    setIsStudying(false)
    setIsFinished(false)
    setShowAnswer(false)
    setUserAnswer("")
    setCurrentIdx(0)
    setCardsToStudy([])
    setCompletedCardIds([])
    setSelectedTags([])
  }

  if (isStudying) {
    return (
      <div className="flex flex-col items-center gap-6 mt-10">
        <h1 className="text-xl font-bold">
          Progress: {currentIdx + 1}/{cardsToStudy.length}
        </h1>
        <div className="card bg-base-100 w-96 shadow-sm">
          {!showAnswer && (
            <div className="card-body" onClick={handleFlip}>
              <h2 className="card-title">{currentCard.question}</h2>
              <textarea
                className="textarea"
                placeholder="Enter your answer"
                onClick={e => e.stopPropagation()}
                value={userAnswer}
                onChange={e => setUserAnswer(e.target.value)}
              ></textarea>
            </div>
          )}
          {showAnswer && (
            <div className="card-body" onClick={handleFlip}>
              <h2 className="card-title">Correct answer</h2>
              <p>{currentCard.answer} </p>
              <h2 className="card-title">Your answer</h2>
              <p>{userAnswer} </p>
              <button className="btn btn-error" onClick={event => handleRedo(event)}>
                Redo
              </button>
              <button
                className="btn btn-success"
                onClick={event => handleCompleted(event)}
              >
                Got it
              </button>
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
            disabled={currentIdx >= cardsToStudy.length - 1}
          >
            Next
          </button>
        </div>
      </div>
    )
  } else if (isFinished && remainingCardsCount > 0) {
    return (
      <div className="flex flex-col items-center gap-6 mt-10">
        <h1>
          You've completed {completedCardIds.length} cards. {remainingCardsCount}{" "}
          remaining.
        </h1>
        <button className="btn" onClick={handleRestart}>
          Redo the cards you haven't marked as completed?
        </button>
      </div>
    )
  } else if (isFinished && remainingCardsCount === 0) {
    return (
      <div className="flex flex-col items-center gap-6 mt-10">
        <h1 className="text-xl">Congratulations!</h1>
        <p className="text-lg">You've completed all {filteredCards.length} cards.</p>
        <button className="btn" onClick={handleStudyAgain}>
          Study again
        </button>
        <button className="btn" onClick={handleEndSession}>
          End session
        </button>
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
