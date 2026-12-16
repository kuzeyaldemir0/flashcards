import { useState } from "react"
import { Routes, Route, Link } from "react-router-dom"

const Home = () => {
  return <h1>Home Page</h1>
}

const Login = () => {
  return <h1>Login Page</h1>
}

const Card = ({ card }) => {
  const [showAnswer, setShowAnswer] = useState(false)

  const handleTap = () => {
    setShowAnswer(!showAnswer)
  }

  return (
    <div>
      <button onClick={handleTap}>
        {!showAnswer ? (
          <p>Question: {card.question} </p>
        ) : (
          <p>Answer: {card.answer} </p>
        )}
      </button>
    </div>
  )
}

const Study = ({ flashcards, handleCompleted }) => {
  const [cardId, setCardId] = useState(null)

  const handlePractice = () => {
    let idx = Math.floor(Math.random() * flashcards.length)
    setCardId(flashcards[idx].id)
  }

  const card = flashcards.find(card => card.id === cardId)

  return (
    <div>
      <h1>Study Page</h1>
      {cardId === null ? (
        <button onClick={handlePractice}>Start practicing flashcards</button>
      ) : (
        <div>
          <Card key={cardId} card={card} />
          <button onClick={() => handleCompleted(cardId)}>
            Mark as completed
          </button>
          <button onClick={handlePractice}>Next Card</button>
        </div>
      )}
    </div>
  )
}

const initialCards = [
  {
    id: 1,
    question:
      "A cowboy rides into town on Monday, stays for three days, and leaves on Monday. How?",
    answer: "His horse is named Monday.",
    done: false,
  },
  {
    id: 2,
    question: "What is always in front of you but can’t be seen?",
    answer: "The future.",
    done: false,
  },
]

const App = () => {
  const [flashcards, setFlashcards] = useState(initialCards)

  const linkStyle = {
    margin: 20,
  }

  const handleCompleted = id => {
    setFlashcards(cards =>
      cards.map(card => (card.id === id ? { ...card, done: true } : card)),
    )
  }

  return (
    <div>
      <nav>
        <Link to="/" style={linkStyle}>
          Home
        </Link>
        <Link to="/login" style={linkStyle}>
          Login
        </Link>
        <Link to="/study" style={linkStyle}>
          Study
        </Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/login" element={<Login />}></Route>
        <Route
          path="/study"
          element={
            <Study flashcards={flashcards} handleCompleted={handleCompleted} />
          }
        ></Route>
      </Routes>
    </div>
  )
}

export default App
