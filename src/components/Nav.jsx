import { NavLink } from "react-router-dom";
import "./Nav.css";

function Nav() {
  return (
    <nav className="site-nav">
      <div className="site-nav-inner">
        <NavLink to="/" end className="site-nav-name">
          William Dieden Richter
        </NavLink>
        <div className="site-nav-links">
          <NavLink
            to="/thoughts"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Thoughts
          </NavLink>
          <a href="mailto:placeholder@example.com" className="contact-link">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Nav;
