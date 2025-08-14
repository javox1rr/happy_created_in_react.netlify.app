import React from 'react'
import img from './Images/Frame.png'

const Tec = () => {
  return (
    <div className='tec'>
      <div className="container">
      <div className="row tec-r">
            <div className="col-md-6 col-sm-6 imm">
                <img className='img-fluid' src={img} />
            </div>
            <div className="col-md-6 col-sm-6 tec-col">
                <h1>Speed & security</h1>
                <h3>State-of-the-art <br /> processing capabilities.</h3>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc ut sem vitae risus tristique posuere.  Lorem ipsum dolor sit amet, consectetur adipiscing elit. </p>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Tec
