import React from 'react'
import './Navbar.css'
import {NavLink} from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='navbar'>
 
      
            <NavLink to="/">Home</NavLink>
         
         
            <NavLink to="/paste">Paste</NavLink>
          
    </div>
  )
}

export default Navbar
