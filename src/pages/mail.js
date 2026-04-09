import React, { useRef } from 'react';
import emailjs from '@emailjs/browser';
import { Link } from 'react-router-dom';
import logo from '../images/SIEMENS2.jpg';

export const Mail = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm('service_5zwqebj', 'template_vftvag3', form.current, '2fbOCpi4zjXXZTlSo')
      .then((result) => {
          console.log(result.text);
      }, (error) => {
          console.log(error.text);
      });
  };

  return (
    <div id='main'>
      <div>
        <nav>
            <Link to='/app' className='logo'smooth={true} duration={2000}>
                <img src={logo} alt='logo'/>
            </Link>
            <input className='menu-btn' type='checkbox' id='menu-btn'/>
            <label className='menu-icon' for='menu-btn'>
                <span className='nav-icon'></span>
            </label>
            <ul className='menu'>
                <li><Link to='/' className='active' >Home</Link></li>
                <li><Link to='/' >Features</Link></li>
                <li><Link to='/' >services</Link></li>
                <li><Link to='/'>Reach Us</Link></li>
            </ul>
            <Link  className='hey'></Link>
        </nav>
    </div>
        <div className='form'>
          <form ref={form} onSubmit={sendEmail}>
            <label>Name</label>
            <input type="text" name="user_name" size="30"/>
            <label>Email</label>
            <input type="email" name="user_email" size="30" />
            <label>Message</label>
            <textarea name="message" />
            <input type="submit" value="Send" className='f-btn'/>
      </form>
      </div>
    </div>
  );};

  export default Mail;