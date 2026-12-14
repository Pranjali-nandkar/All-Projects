import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css"; // make sure this import exists

const Navbar = ({ isLoggedIn, onLogout }) => {
  return (
    <nav className="navbar">
      <div className="navbar-title">FoodApp</div>
      <div className="navbar-links">
        {isLoggedIn ? (
          <>
            <Link to="/profile" className="nav-button">Profile</Link>
            <button onClick={onLogout} className="nav-button">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-button">Login</Link>
            <Link to="/register" className="nav-button">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
