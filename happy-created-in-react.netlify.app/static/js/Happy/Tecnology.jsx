import React from 'react'
import img from './Images/Frame (1).png'

const Tecnology = () => {
  return (
    <div className='tecnology'>
      <div className="container text-center">
        <div className="row tec-row1">
            <div className="col-md-6 col-sm-12 tec-col">
                <h1>TEchnology</h1>
                <div className="clr"></div>
                <h3>Use H(app)y to give your <br /> digital photos some pop.</h3>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc ut sem vitae risus tristique posuere.  Lorem ipsum dolor sit amet, consectetur adipiscing elit. </p>
            </div>
            <div className="col-md-6 col-sm-12">
                <img className='img-fluid' src={img} />
            </div>
        </div>
      </div>
    </div>
  )
}

export default Tecnology
