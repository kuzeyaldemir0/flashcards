import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import cardService from "../services/cards"
import loginService from "../services/login"

const Login = ({ setUser }) => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()

  const handleLogin = async event => {
    event.preventDefault()

    const user = await loginService.login({ email, password })
    cardService.setConfig(user.token)
    localStorage.setItem("user", JSON.stringify(user))
    setUser(user)
    setEmail("")
    setPassword("")
    navigate("/", { replace: true })
  }

  return (
    <div className="min-h-screen flex flex-col justify-center items-center">
      <form onSubmit={handleLogin}>
        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
          <legend className="fieldset-legend text-xl">Log in</legend>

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
            Log in
          </button>
        </fieldset>
      </form>
      <p className="text-sm">
        If you don't have an account,
        <Link to="/signup"> click here to sign up.</Link>
      </p>
    </div>
  )
}

export default Login
