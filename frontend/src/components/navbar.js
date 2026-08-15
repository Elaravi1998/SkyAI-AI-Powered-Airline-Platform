import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import './Navbar.css';
import { GiCommercialAirplane } from "react-icons/gi";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [isMobile, setIsMobile] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="navbar-header">
      {/* Brand Logo & Tagline */}
      <Link to='/' className="nav-brand" onClick={() => setIsMobile(false)}>   
        <div className="brand-icon-wrapper">
          <GiCommercialAirplane />
        </div>
        <div className="brand-text">
          <h1 className="brand-title">Lufthansa <span>AirVoice</span></h1>
          <span className="brand-tagline">Excellence in Flight</span>
        </div>
      </Link>

      {/* Navigation Menu */}
      <ul className={`nav-menu ${isMobile ? 'open' : ''}`}>
        <li>
          <Link
            to='/'
            className={`nav-link-item ${isActive('/') ? 'active' : ''}`}
            onClick={() => setIsMobile(false)}
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            to='/checkin'
            className={`nav-link-item ${isActive('/checkin') ? 'active' : ''}`}
            onClick={() => setIsMobile(false)}
          >
            Check-in & Status
          </Link>
        </li>
        <li>
          <Link
            to='/airportinfo'
            className={`nav-link-item ${isActive('/airportinfo') ? 'active' : ''}`}
            onClick={() => setIsMobile(false)}
          >
            Airport Info
          </Link>
        </li>
        <li>
          <Link
            to='/Aboutus'
            className={`nav-link-item ${isActive('/Aboutus') ? 'active' : ''}`}
            onClick={() => setIsMobile(false)}
          >
            About Us
          </Link>
        </li>
        <li>
          <Link
            to='/Contactus'
            className={`nav-link-item ${isActive('/Contactus') ? 'active' : ''}`}
            onClick={() => setIsMobile(false)}
          >
            Contact Us
          </Link>
        </li>
        <li>
          <Link
            to='/Login'
            className="nav-link-item nav-link-login"
            onClick={() => setIsMobile(false)}
          >
            Login
          </Link>
        </li>
      </ul>

      {/* Mobile Menu Icon */}
      <button
        className="mobile-toggle"
        onClick={() => setIsMobile(!isMobile)}
        aria-label="Toggle Navigation"
      >
        {isMobile ? <FaTimes /> : <FaBars />}
      </button>
    </header>
  );
};

export default Navbar;