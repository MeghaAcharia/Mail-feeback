import React from 'react';
import image1 from '../images/send1.png'
import image2 from '../images/send2.png'

import { Link } from 'react-router-dom';


function Services() {
  return (
    <div className='services'>
      <div className='s-heading'>
        <h1>Services</h1>
        <p>Here are some services</p>
      </div>
      <div className='b-container'>
      <div className='s-box'>
        <div className='s-b-img'>
            <img src={image1} alt="image1"/>
        </div>
        <div className='s-b-text'>
          <p>In this you can send customized email. Direct mail to us.</p>
            <Link to="/mail"><button className='cv-btn'>send</button></Link>
        </div>
        
    </div>
    <div className='s-box'>
        <div className='s-b-img'>
            <img src={image2} alt="image2"/>
        </div>
        <div className='s-b-text'>
           <p>In this you view file and after analysing you can send the mail to us.</p>
            <Link to="/mail2"><button className='cv-btn'>send</button></Link>
        </div>
        
    </div>
      </div>
    </div>
  )
}

export default Services;
