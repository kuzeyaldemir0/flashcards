import { useState } from "react"
import { Routes, Route, Navigate } from "react-router-dom"
import Navbar from "./components/Navbar"
import Signup from "./pages/Signup"
import Login from "./pages/Login"

const App = () => {
  const [user, setUser] = useState(null)

  return (
    <>
      <Routes>
        <Route
          path="/"
          element={user ? <Navbar /> : <Navigate to="/login" replace />}
        />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
      </Routes>
    </>
  )
}

export default App
