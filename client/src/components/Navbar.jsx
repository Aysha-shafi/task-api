import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./../styles/Navbar.css";
import { FaMoon, FaBell } from "react-icons/fa";
import profile from "../assets/profile.png";

const Navbar = ({ user }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const isDashboard = location.pathname === "/dashboard";

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <img src="/logo.png" alt="" className="navbar-logo-img" />
        <span className="navbar-logo-text">Listify</span>
      </div>

      {!isDashboard ? (
        <ul className="navbar-links">
          <li>About us</li>
          <li>Contacts</li>
        </ul>
      ) : (
        <div className="navbar-icons">
          <FaMoon className="icon" />
          <FaBell className="icon" />

         
          <div className="avatar-menu">
            <img
              src={profile}
              alt="Profile"
              className="profile-img"
              onClick={() => setMenuOpen(!menuOpen)}
            />

            {menuOpen && (
              <div className="dropdown">
                <button onClick={handleLogout}>Logout</button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
