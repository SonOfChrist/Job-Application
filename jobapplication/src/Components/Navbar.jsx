import React from 'react'
import logo from '../assets/logo.svg'; 
import { NavLink } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {

const navigate = useNavigate()

  return (
    <div className="navbar">
        <img src={logo} alt="Company-Logo" width='130px' />
        <ul>
            <NavLink to='/'><li>Home</li></NavLink>
            <NavLink to='/products'><li>Products</li></NavLink>
            <NavLink to='/about'><li>About</li></NavLink>
            <NavLink to='/services'><li>Services</li></NavLink>
            <NavLink to='/contact'><li>Contact</li></NavLink>
            <NavLink to='/jobs'><li>Jobs</li></NavLink>
        </ul>
        <button onClick={()=> navigate('/', {replace:true})}>Get Started</button>
    </div>
  )
}

export default Navbar
