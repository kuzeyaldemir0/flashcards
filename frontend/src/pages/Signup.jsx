import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import cardService from "../services/cards"
import loginService from "../services/login"
import userService from "../services/users"

const Signup = ({ setUser }) => {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()

  const handleSignup = async event => {
    event.preventDefault()

    await userService.signup({ name, email, password })
    const user = await loginService.login({ email, password })
    cardService.setConfig(user.token)
    localStorage.setItem("user", JSON.stringify(user))
    setUser(user)
    setName("")
    setEmail("")
    setPassword("")
    navigate("/", { replace: true })
  }

  return (
    <div className="min-h-screen flex flex-col justify-center items-center">
      <form onSubmit={handleSignup}>
        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
          <legend className="fieldset-legend text-xl">Sign up</legend>

          <label className="label">Name</label>
          <input
            type="text"
            className="input"
            placeholder="Name"
            value={name}
            onChange={e => setName(e.target.value)}
          />

          <label className="label">Email</label>
          <input
            type="email"
            className="input"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />

          <label className="label">Password</label>
          <input
            type="password"
            className="input"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />

          <button type="submit" className="btn btn-neutral mt-4">
            Sign up
          </button>
        </fieldset>
      </form>
      <p className="text-sm">
        If you already signed up, <Link to="/login">click here to log in.</Link>
      </p>
    </div>
  )
}

export default Signup
