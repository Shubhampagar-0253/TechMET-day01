import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-grid">
 
        <div className="footer-brand">
          <div className="logo">
            <span className="logo-circle">T</span>
            <span className="logo-text">Trafalgar</span>
          </div>

          <p>
            Trafalgar provides progressive, and affordable healthcare,
            accessible on mobile and online for everyone
          </p>

          <small>©Trafalgar PTY LTD 2020. All rights reserved</small>
        </div>

        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li>About</li>
            <li>Testimonials</li>
            <li>Find a doctor</li>
            <li>Apps</li>
          </ul>
        </div>

       
        <div className="footer-col">
          <h4>Region</h4>
          <ul>
            <li>Indonesia</li>
            <li>Singapore</li>
            <li>Hongkong</li>
            <li>Canada</li>
          </ul>
        </div>

      
        <div className="footer-col">
          <h4>Help</h4>
          <ul>
            <li>Help center</li>
            <li>Contact support</li>
            <li>Instructions</li>
            <li>How it works</li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
