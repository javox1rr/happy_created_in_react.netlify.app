import React from 'react'

const Res_navbar = () => {
  return (
    <div>
        <button id="gam-tugma">&#9776;</button>
        <div className="res_navbar">
            <ul>
                <li><a href="#">Features</a></li>
                <li><a href="#">Pricing</a></li>
                <li><a href="#">Testimonials</a></li>
                <li><a href="#">Instructions</a></li>
                <br />
                <button className='btn btn-dark mt-2 res-b'>GET TEMPLATE</button>
            </ul>
        </div>
    </div>
  )
}

export default Res_navbar
