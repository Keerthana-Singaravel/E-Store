import React from 'react';
import '../App.css';

const Footer = () => {
  return (
    <footer className="footer">
      {/* © 2025 E-Store | All Rights Reserved | Designed by Keerthana Singaravel */}
      <p>&copy; {new Date().getFullYear()} E-Store. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
