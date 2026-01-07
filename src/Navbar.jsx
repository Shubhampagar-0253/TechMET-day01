import React from 'react'
import './Navbar.css'
import img1 from './assets/T.png'


const Navbar = () => {
  return (<>
  
      <div className="navbar">
        <img src={img1} alt="" />
        <h4>trafalgar</h4>
        <p>Home</p>
        <p>Find a doctor</p>
        <p>Apps</p>
        <p>Testimonials</p> 
        <p>About us</p>
      </div>
      
    </>
  )
}

export default Navbar