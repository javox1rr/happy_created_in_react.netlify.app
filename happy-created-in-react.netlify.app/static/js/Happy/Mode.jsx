import React from 'react'
import img from './Images/Frame (2).png'

const Mode = () => {
  return (
    <div className='Mode'>
      <h2>Dark mode</h2>
      <h3>Also available in dark.</h3>
      <p>Don't get blinded when using the H(app)y app at night, just turn <br /> off the lights. Lorem ipsum dolor sit amet.</p>
      <div className="phon">
        <img src={img} />
      </div>
      <div className="icon">
      <i class="fa-regular fa-sun fa-2x"></i>
      <br />
      <i class="fa-solid fa-moon fa-2x"></i>
      </div>
      <div className="text-icon">
        <h2>Light Mode</h2>
        <h2>Dark Mode</h2>
      </div>

    </div>
  )
}

export default Mode
