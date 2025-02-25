import React from "react";
import "../styles/NavBar.css"

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">Accredian</div>
      <ul className="nav-links">
        <li><a href="#refer">Refer</a></li>
        <li><a href="#benefits">Benefits</a></li>
        <li><a href="#faq">FAQs</a></li>
        <li><a href="#support">Support</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;