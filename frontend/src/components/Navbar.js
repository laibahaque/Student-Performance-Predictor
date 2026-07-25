import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <NavLink to="/" className="logo-link">
        <img src="/logo.png" alt="Student Predictor" className="navbar-logo" />
      </NavLink>

      <nav className="nav-links">
        <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>Home</NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
