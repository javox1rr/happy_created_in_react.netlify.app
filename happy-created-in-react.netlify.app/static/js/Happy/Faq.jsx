import React from 'react'

const Faq = () => {
  return (
    <div className='faq'>
      <div className="container">
        <h1>FAQ</h1>
        <p>Some questions & some answers</p>
        <div className="row">
            <div className="col-md-6 f-c">
                <h2>What devices does H(app)y support?</h2>
                 <p id='p1'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam scelerisque aliquam odio et faucibus. Nulla rhoncus feugiat eros quis consectetur. Morbi neque ex, condimentum dapibus congue et, vulputate ut ligula.</p>
                <h3 id='hh'>Will my photos magically be more beautiful if I use this app?</h3>
                <p id='p2'>Vestibulum sit amet urna turpis. Mauris euismod elit et nisi ultrices, ut faucibus orci tincidunt. Duis tristique sed lorem a vestibulum. Cras commodo consequat orci, in convallis risus egestas non. Nulla efficitur auctor hendrerit.</p>
            </div>
            <div className="col-md-6 f-c">
                <h2>How many megapixels does H(app)y support?</h2>
                <p id='p1'>Nulla rhoncus feugiat eros quis consectetur. Morbi neque ex, condimentum dapibus congue et, vulputate ut ligula. Vestibulum sit amet urna turpis. Mauris euismod elit et nisi ultrices, ut faucibus orci tincidunt. Vestibulum sit amet urna turpis. Mauris euismod elit et nisi ultrices, ut faucibus orci tincidunt.</p>
                <h3>How many photos can I store in H(app)y?</h3>
                <p id='p2'>Vestibulum ultrices, orci nec egestas pharetra, ligula est semper enim, nec auctor sapien leo nec purus. Etiam ut orci varius, faucibus libero ac, cursus quam. Aenean porta neque eget consequat fringilla.</p>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Faq
