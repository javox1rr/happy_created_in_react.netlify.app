import React from 'react'
import img from './Images/IMAGE (3).png'
import img1 from './Images/IMAGE (4).png'
import img2 from './Images/IMAGE (5).png'

const Testimonials = () => {
  return (
    <div className='testimonials'>
      <div className="container text-center tes-c">
        <h2>Testimonials</h2>
        <h3>Don't take our word for it.</h3>
        <p>See what our customers are saying.</p>
        <div className="row">
            <div className="col-lg-4 col-sm-12">
                <div className="card tes-cards">
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus.</p>
                    <img className='tes-img' src={img}/>
                    <h2>Pam Beesly <br /> Dunder Mifflin</h2>
                </div>
            </div>

            <div className="col-lg-4 col-sm-12">
                <div className="card tes-cards">
                    <p>Nulla efficitur auctor hendrerit. Etiam ut orci varius, faucibus libero ac, cursus quam. Aenean porta neque eget consequat fringilla.</p>
                    <img className='tes-img' src={img1}/>
                    <h2>Michael Scott <br /> Dunder Mifflin</h2>
                </div>
            </div>

            <div className="col-lg-4 col-sm-12">
                <div className="card ts-c3 tes-cards ">
                    <p>Vestibulum ultrices, orci nec egestas pharetra, ligula est semper enim, nec auctor sapien leo nec purus.</p>
                    <img className='tes-img1' src={img2}/>
                    <h2>Angels Schrute <br /> Dunder Mifflin</h2>
                </div>
            </div>



        </div>







      </div>
    </div>
  )
}

export default Testimonials
