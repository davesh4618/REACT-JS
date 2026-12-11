
import React from 'react';
import { Link } from 'react-router-dom';
import './Notfound.css';

function Notfound() {
  return (
    <div className="notfound-container">
      <h1 className="error-code">404</h1>

      <h2>Oops! Page Not Found</h2>

      <p>
        The page you are looking for might have been
        removed or is temporarily unavailable.
      </p>

      <Link to="/" className="home-btn">
        Back to Home
      </Link>
    </div>
  );
}

export default Notfound;
