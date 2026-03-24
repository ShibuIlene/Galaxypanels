import React, { useState, useEffect } from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'
import menu from '../../assets/menu.png'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

export const Navbar = () => {
  const [sticky, setSticky] = useState(false);
  useEffect(() => {
    window.addEventListener('scroll', () => {
      window.scrollY > 50 ? setSticky(true) : setSticky(false);
    })
  }, [])


  return (
    // <nav className={`container ${sticky ? 'dark-nav' : 'container'}`}>
    //     {/* <img src={logo} alt="" className='logo' />
    //     <ul>
    //         <li>Home</li>
    //         <li>About</li>
    //         <li>Services</li>
    //         <li><button className='btn'>Contact</button></li>
    //     </ul>
    //     <img src={menu} alt="" className='menu'/> */}
    // </nav>

    <nav className={`navbar navbar-expand-lg  ${sticky ? 'dark-nav' : 'container'}`}>
      <div className="container-fluid">
       
        <a className="navbar-brand" href="#"><img src={logo} alt="" className='logo' /></a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item">
              <a className="nav-link active" aria-current="page" href="#">Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">Services</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">About Us</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">Contact</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>

  )
}
