import { Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Signup from "./pages/Signup"

const App = () => {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </>
  )
}

export default App
