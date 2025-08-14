import React from 'react'
import img from './Images/Group-2.png'

const Footer = () => {
  return (
    <div className='Footer'>
      <div className="container text-center Ftr-c">
        <img src={img} />
        <br />
        <a href="#"> <i class="fa-brands fa-twitter fa-2x net"></i> </a>
        <a href="#"> <i class="fa-brands fa-instagram fa-2x net"></i> </a>
        <a href="#"> <i class="fa-brands fa-facebook fa-2x net"></i> </a>
        <p>Powered by <span id='Ftr-t'>Weblow.</span> All rights reserved by Happy Apps, Inc. <span id='Ftr-t'>Licensina</span> </p>
      </div>
    </div>
  )
}

export default Footer