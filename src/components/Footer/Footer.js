 import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <div className='footer'>
      <div className='footer-top'>
        <div className='footer-top-left'>
          <img src='/icon.png' alt='profile' />
          <p>
            I am a frontend developer from India with 1 years of experience.
          </p>
        </div>
        <div className='footer-top-right'>
          <div className='footer-email-input'>
             <p>📧 Email</p>
            <input type='email' placeholder='Enter your email' />
          </div>
          <button className='footer-subscribe'>Subscribe</button>
        </div>
      </div>
      <div className='footer-bottom'>
        <p className='footer-bottom-left'>&copy; {new Date().getFullYear()} Reddy Prasad Reddy. All rights reserved.</p>
        <div className='footer-bottom-right'> 
        <p>Term of Services</p>
        <p>Privacy Policy</p>
        <p>Connect with me</p>
        </div>
      </div>
    </div>
  );
};

export default Footer;