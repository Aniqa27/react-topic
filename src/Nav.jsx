import React from 'react'
import './Nav.css';
import './index.css';
import { IoSunnySharp } from "react-icons/io5";
import { MdOutlineFormatTextdirectionLToR } from "react-icons/md";
import { IoLogoGithub } from "react-icons/io5";

const Nav = () => {
  return (
    <div>
      <nav>
        
<div className="Navbar">
    <img src="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg" alt="Logo" className="logo" />
    <input type="text" placeholder="Search..." className="search-bar" />
    <div className="nav-links">
      <a href="#home">Learn</a>      
        <a href="#about">Referance</a>
        <a href="#services">Community</a>
        <a href="#contact">Blog</a>
        <a><IoSunnySharp /></a>
        <a><MdOutlineFormatTextdirectionLToR /></a>
         <a href='www.github.com'><IoLogoGithub /></a>

    </div>
</div>
      </nav>
    </div>
  )
}

export default Nav
