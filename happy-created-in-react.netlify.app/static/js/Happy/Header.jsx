import React from 'react'
import img1 from './Images/Frame.png'
import img2 from './Images/logo.png'

const Header = () => {
  return (
    <div className='header'>
      <div className="container">
        <div className="row">
            <div className="col-md-8 text-center column">
                <img src={img2}  className="m1"/>
                <h2>The future of <br /> digital photos.</h2>
                <p>The H(app)y app is the latest & greatest in <br /> phone photography. It's available in the App <br /> Store right now. Go check it out!</p>
                <button className='btn btn-dark b2'>DOWNLOAD</button>
                <button className='btn btn-dark b2'>READ MORE</button>
            </div>

            <div className="col-md-4 column">
                <img src={img1} className="img-fluid m2" />
            </div>
        </div>
      </div>
    </div>
  )
}

export default Header
