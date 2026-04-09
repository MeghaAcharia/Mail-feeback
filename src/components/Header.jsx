import React from 'react';
import Navbar from './Navbar';
function Header() {
  return (
    <div id='main'>
        <Navbar/>
        <div className='name'>
            <h1>a<span> Mail feedback</span> website</h1>
            <p className='details'>this is designed to analyze data and send mail.
            and send feedback mails.</p>
            <div className='header-btns'>
              <a href="#" className='cv-btn'>get started</a>
              <a href="#" className='cv-btn1'>login</a>
            </div>
        </div>
        <div className='arrow'></div>
    </div>
  )
}

export default Header;