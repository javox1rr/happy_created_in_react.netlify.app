import React from 'react'
import img1 from '../Images/logo.png'

const Navbar = () => {
  return (
    <div className='navbar'>
        <div className="container-fluid">
            <img src={img1} />
            <ul>
                <li><a href="#">Features</a></li>
                <li><a href="#">Pricing</a></li>
                <li><a href="#">Testimonials</a></li>
                <li><a href="#">Instructions</a></li>
            <button className='btn btn-dark mt-2 b1'>GET TEMPLATE</button>
            </ul>
        </div>
    </div>
  )
}

export default Navbar
