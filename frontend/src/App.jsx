import { useState, useEffect } from "react"
import { Routes, Route, Navigate } from "react-router-dom"
import Signup from "./pages/Signup"
import Login from "./pages/Login"
import MyCards from "./pages/MyCards"
import Study from "./pages/Study"
import Navbar from "./components/Navbar"
import axios from "axios"

const App = () => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios
      .get("/api/login/me")
      .then(response => setUser(response.data))
      .catch(() => setUser(null))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return null

  const handleLogout = async () => {
    await axios.post("/api/logout")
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
