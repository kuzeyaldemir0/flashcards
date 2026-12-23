import { Link } from "react-router-dom"

const Navbar = () => {
  return (
    <nav className="navbar bg-base-200 shadow-sm w-2/3 mx-auto my-4 rounded-xl">
      <Link className="btn btn-ghost text-xl gap-2" to={"/"}>
        Home
      </Link>
      <Link className="btn btn-ghost text-xl gap-2" to={"/signup"}>
        Signup
      </Link>
      <Link className="btn btn-ghost text-xl gap-2" to={"/login"}>
        Login
      </Link>
    </nav>
  )
}

export default Navbar
