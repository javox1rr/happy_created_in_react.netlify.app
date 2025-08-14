import React from 'react'
import img1 from './Images/IMAGE.png'
import img2 from './Images/IMAGE (1).png'
import img3 from './Images/Frame.png'
import img4 from  './Images/IMAGE (2).png'


const Features = () => {
  return (
    <div className='features'>
      <div className="container text-center text-white featur">
        <h4>FEATURES</h4>
        <h5>The latest & greatest in phone <br /> photography.</h5>
        <div className="row">
            <div className="col-lg-4 col-sm-6  cards">
                <div className="card">
                <img src={img1} className="img-fluid" />
                </div> 
                <div className="tex">
                <h2>Calendar view</h2>
                <p>Lorem ipsum dolor sit amet, <br /> consectetur adipiscing elit. Nullam <br /> scelerisque aliquam odio et faucibus.</p>
                </div>
            </div>

            <div className="col-lg-4 col-sm-6 cards">
                <div className="card">
                <img src={img2} className="img-fluid" />
                </div> 
                <div className="tex">
                <h2 className='l'>Lists</h2>
                <p>Lorem ipsum dolor sit amet, <br /> consectetur adipiscing elit. Nullam <br /> scelerisque aliquam odio et faucibus.</p>
                </div>
            </div>

            <div className="col-lg-4 col-sm-6 cards">
                <div className="card">
                <img src={img1} className="img-fluid" />
                </div> 
                <div className="tex">
                <h2 className='V'>Varied type</h2>
                <p>Lorem ipsum dolor sit amet, <br /> consectetur adipiscing elit. Nullam <br /> scelerisque aliquam odio et faucibus.</p>
                </div>
            </div>

            <div className="col-lg-4 col-sm-6 cards">
                <div className="card">
                <img src={img3} className="img-fluid" />
                </div> 
                <div className="tex">
                <h2 className='S'>Split-screen</h2>
                <p>Lorem ipsum dolor sit amet, <br /> consectetur adipiscing elit. Nullam <br /> scelerisque aliquam odio et faucibus.</p>
                </div>
            </div>

            <div className="col-lg-4 col-sm-6 cards">
                <div className="card">
                <img src={img1} className="img-fluid" />
                </div> 
                <div className="tex">
                <h2>Uploads</h2>
                <p>Lorem ipsum dolor sit amet, <br /> consectetur adipiscing elit. Nullam <br /> scelerisque aliquam odio et faucibus.</p>
                </div>
            </div>

            <div className="col-lg-4 col-sm-6">
                <div className="card">
                <img src={img4} className="img-fluid" />
                </div> 
                <div className="tex">
                <h2 className='F'>Focus mode</h2>
                <p>Lorem ipsum dolor sit amet, <br /> consectetur adipiscing elit. Nullam <br /> scelerisque aliquam odio et faucibus.</p>
                </div>
            </div>
        </div>
      </div>

      <div className="inf">
        <div className="row text-center text-white">
          <div className="col-lg4 col-md-4 col-sm-12 number">
            <h2>400+</h2>
            <p>pictures analyzed</p>
          </div>

          <div className="col-lg4 col-md-4 col-sm-12 number">
            <h2>25+</h2>
            <p>Operations per minute</p>
          </div>

          <div className="col-lg4 col-md-4 col-sm-12 number">
            <h2>95%</h2>
            <p>accuracy</p>
          </div>


        </div>
      </div>



    </div>
  )
}

export default Features
