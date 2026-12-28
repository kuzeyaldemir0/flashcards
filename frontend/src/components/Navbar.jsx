import { NavLink } from "react-router-dom"

const Navbar = ({ handleLogout }) => {
  return (
    <nav className="navbar bg-base-200 shadow-sm w-2/3 mx-auto my-4 rounded-xl">
      <NavLink className="btn btn-ghost text-lg gap-2" to={"/"}>
        My Cards
      </NavLink>
      <NavLink className="btn btn-ghost text-lg gap-2" to={"/study"}>
        Study
      </NavLink>
      <button className="btn btn-ghost text-lg gap-2 ml-auto" onClick={handleLogout}>
        Logout
      </button>
    </nav>
  )
}

export default Navbar
