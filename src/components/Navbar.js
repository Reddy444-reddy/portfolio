 import React, { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [menu, setMenu] = useState("home");

  return (
    <div className="navbar">
      <img src="/icon.png" alt="Logo" style={{ width: 200, height: 100 }} />
      <ul className="nav-menu">
        <li onClick={() => setMenu("home")}>
          <a className='anchor-link' href="#home">
            <p>Home</p>
          </a>
          {menu === "home" ? <img src="/underline.png" alt="" style={{width:40, height: 6}}/> : null}
        </li>
        <li onClick={() => setMenu("about")}>
          <a className='anchor-link' href="#about">
            <p>About me</p>
          </a>
          {menu === "about" ? <img src="/underline.png" alt="" style={{width:40, height: 6}}/> : null}
        </li>
        <li onClick={() => setMenu("services")}>
          <a className='anchor-link' href="#services">
            <p>Services</p>
          </a>
          {menu === "services" ? <img src="/underline.png" alt="" style={{width:40, height: 6}} /> : null}
        </li>
        <li onClick={() => setMenu("work")}>
          <a className='anchor-link' href="#work">
            <p>Portfolio</p>
          </a>
          {menu === "work" ? <img src="/underline.png" alt="" style={{width:40, height: 6}} /> : null}
        </li>
        <li onClick={() => setMenu("contact")}>
          <a className='anchor-link' href="#contact">
            <p>Contact</p>
          </a>
          {menu === "contact" ? <img src="/underline.png" alt="" style={{width:40, height: 6}} /> : null}
        </li>
      </ul>
      <div className="nav-contact"><a className='anchor-link' href="#contact">connect with me</a></div>
    </div>
  );
};

export default Navbar;