import { NavLink } from 'react-router'
import { IoMdNotifications } from "react-icons/io"
import logo from '../../assets/img/logo.png'

const Navbar = () => {
  return (
    <div className="navbar bg-base-300 px-4 py-3 shadow-md fixed top-0 left-0 w-full z-50">
      <div className="max-w-[1440px] mx-auto w-full flex justify-between items-center">
        
        <div className="navbar-start flex items-center gap-3">
          <div className="dropdown">
            <label tabIndex={0} className="btn btn-ghost lg:hidden">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </label>
            <ul tabIndex={0} className="menu menu-sm dropdown-content bg-base-100 rounded-box z-50 mt-3 w-52 p-2 shadow ">
              <li><NavLink to="/">Home</NavLink></li>
              <li><NavLink to="/about">About</NavLink></li>
              <li><NavLink to="/learning">Learning</NavLink></li>
              <li><NavLink to="/friends">Friends</NavLink></li>
            </ul>
          </div>
          <img src={logo} alt="Logo" className="h-12 w-auto" />
        </div>

        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 gap-3 ">
            <li><NavLink to="/" className="text-[18px] uppercase">Home</NavLink></li>
            <li><NavLink to="/about" className="text-[18px] uppercase">About</NavLink></li>
            <li><NavLink to="/learning" className="text-[18px] uppercase">Learning</NavLink></li>
            <li><NavLink to="/friends" className="text-[18px] uppercase">Friends</NavLink></li>
          </ul>
        </div>

        <div className="navbar-end flex items-center gap-3">
          <button className="btn btn-outline btn-primary px-6">
            Sign Up
          </button>
          <button className="btn btn-primary px-8">Login</button>
        </div>

      </div>
    </div>
  )
}

export default Navbar
