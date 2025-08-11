// src/components/Footer.js
import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer text-center py-4">
      <div className="container">
        <p>&copy; {new Date().getFullYear()} Lee UG Interiors. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
