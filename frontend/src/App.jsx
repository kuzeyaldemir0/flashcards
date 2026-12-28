import { useState } from "react"
import { Routes, Route, Navigate } from "react-router-dom"
import Signup from "./pages/Signup"
import Login from "./pages/Login"
import MyCards from "./pages/MyCards"
import Study from "./pages/Study"
import Navbar from "./components/Navbar"
import cardService from "./services/cards"

const savedUser = JSON.parse(localStorage.getItem("user"))
if (savedUser) {
  cardService.setConfig(savedUser.token)
}

const App = () => {
  const [user, setUser] = useState(savedUser)

  const handleLogout = () => {
    cardService.clearConfig()
    localStorage.removeItem("user")
    setUser(null)
  }

  return (
    <>
      {user && <Navbar handleLogout={handleLogout} />}
      <Routes>
        <Route path="/signup" element={<Signup setUser={setUser} />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route
          path="/"
          element={
            user ? <MyCards setUser={setUser} /> : <Navigate to="/login" replace />
          }
        />
        <Route
          path="study"
          element={
            user ? <Study setUser={setUser} /> : <Navigate to="/login" replace />
          }
        />
      </Routes>
    </>
  )
}

export default App
