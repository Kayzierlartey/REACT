import React from 'react'
import { NavLink} from 'react-router-dom'

const NavBar = () => {
  return (
    <div className="bg-pink-300 flex justify-between text-2xl">

      <NavLink to="/"><h3>Home</h3></NavLink>
      <NavLink to="/Details"><h3>Details</h3></NavLink>
      <NavLink to="/About"><h3>About</h3></NavLink>
      <NavLink to="/Items"><h3>Items</h3></NavLink>
      <NavLink to="/Contact"><h3>Contact</h3></NavLink>


    </div>
  )
}

export default NavBar;

