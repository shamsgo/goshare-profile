// Header.jsx
import { NavLink } from "react-router-dom";
import logo from "../assets/Gosharebyankit.png";

function Header() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light sticky-top shadow-sm">
      <div className="container">
        {/* Brand Logo */}
        <NavLink to="/" className="navbar-brand d-flex align-items-center">
          <img src={logo} alt="GoShareBy Logo" className="me-2 img-fluid" style={{ height: "40px" }} />
        </NavLink>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Links */}
        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item">
              <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? "active fw-bold" : ""}`}>
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? "active fw-bold" : ""}`}>
                About
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/services" className={({ isActive }) => `nav-link ${isActive ? "active fw-bold" : ""}`}>
                Services
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/contects" className={({ isActive }) => `nav-link ${isActive ? "active fw-bold" : ""}`}>
                Contact Us
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Header;
