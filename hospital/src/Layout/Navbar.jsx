import React, { useState } from "react";
import '../css/Navbar.css';
import { FaBars } from "react-icons/fa";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">

      
      <div className="logo">
        <div className="logo-icon">+</div>
        <h2>Mediket</h2>
      </div>

   
      <ul className={`nav-links ${open ? "active" : ""}`}>
        <li>
          <NavLink to="/" onClick={() => setOpen(false)}>
            Home ▾
          </NavLink>
        </li>

        <li>
          <NavLink to="/service" onClick={() => setOpen(false)}>
            Services ▾
          </NavLink>
        </li>

        <li>
          <NavLink to="/Aboutus" onClick={() => setOpen(false)}
          >Pages ▾</NavLink>
        </li>

        <li>
          <NavLink to="/blog">Blog ▾</NavLink>
        </li>

        <li>
          <NavLink to="/contact">Contact Us</NavLink>
        </li>
      </ul>

      {/* Right Side */}
      <div className="nav-right">
        <button className="btn">Book Appointment</button>

        {/* Menu Toggle */}
        <div className="menu-icon" onClick={() => setOpen(!open)}>
          <FaBars />
        </div>
      </div>

    </nav>
  );
};

export default Navbar;