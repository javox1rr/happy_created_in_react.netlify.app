import React from 'react'

const Pricing = () => {
  return (
    <div>
        <div className="container text-center text-dark p-t">
            <h2>Pricing</h2>
            <h3>A plan for every need.</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam <br /> scelerisque aliquam odio et faucibus.</p>
            <div className="row">
                <div className="col-lg-4 col-sm-12">
                    <div className="card p-c">
                        <h2>Standard</h2>
                        <h3>$9</h3>
                        <h4>Monthly</h4>
                        <button className='p-b'>BUY NOW</button>
                    </div>
                </div>
                <div className="col-lg-4 col-sm-12">
                    <div className="card p-c">
                        <h2 className='dang'>Premium</h2>
                        <h3 className='dang'>$99</h3>
                        <h4>Annualy</h4>
                        <button className='p-b1'>BUY NOW</button>
                    </div>    
                </div>
                <div className="col-lg-4 col-sm-12">
                    <div className="card p-c">
                        <h2 className='yell'>Lifetime</h2>
                        <h3 className='yell'>$149</h3>
                        <h4>up front</h4>
                        <button className='p-b2'>BUY NOW</button>
                    </div>    
                </div>
            </div>
        </div>
    </div>
  )
}

export default Pricing
