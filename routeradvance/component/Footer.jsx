
import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer bottom">
      <div className="footer-content">
        <h2>MyWebsite</h2>
        <p>Learn, Build and Grow with Us.</p>

        <div className="footer-links">
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/product">Product</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 MyWebsite. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
