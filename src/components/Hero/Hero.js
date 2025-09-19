import React from 'react';
import './Hero.css';// Assuming you have a profile image in assets
const Hero = () => {
  return (
    <div id='home' className='hero'>
        <img  src='./profile_img.jpg' alt="Hero"  />
        <h1><span>I am Reddy Prasad,</span> frontend developer based in India</h1>
        <p>I am frontend developer from Andhra Pradesh with 1 years of experience.</p>
        
        <div className='hero-action'>
            <div className='hero-connect'><a className='anchor-link' href="#contact">Connect with me</a></div>
            <div className='hero-resume'>my Resume</div>
        </div>            
            
    </div>
  )
}

export default Hero;