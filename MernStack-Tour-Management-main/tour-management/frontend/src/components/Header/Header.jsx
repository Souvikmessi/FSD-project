import React, { useRef } from "react";
import { Container, Row, Button } from "reactstrap";
import { NavLink, Link } from "react-router-dom";
import "./Header.css"; // CSS import
import "remixicon/fonts/remixicon.css"; // Remix Icon import

const navLinks = [
  { path: "/home", display: "Home" },
  { path: "/about", display: "About" },
  { path: "/tours", display: "Tours" },
];

const Header = () => {
  const menuRef = useRef(null);

  const toggleMenu = () => {
    menuRef.current.classList.toggle("show-menu");
  };

  return (
    <header className="header">
      <Container>
        <Row>
          <div className="nav_wrapper d-flex align-items-center justify-content-between">
            {/* Logo */}
            <div className="logo">
              <img src="/tour.avif" alt="Logo" />
            </div>

            {/* Nav Links */}
            <nav className="navigation" ref={menuRef}>
              <ul className="menu d-flex align-items-center gap-5 m-0">
                {navLinks.map(({ path, display }) => (
                  <li className="nav_item" key={path}>
                    <NavLink
                      to={path}
                      className={({ isActive }) =>
                        isActive ? "active_link" : ""
                      }
                    >
                      {display}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Buttons + Toggle Button */}
            <div className="nav_right d-flex align-items-center gap-4">
              <Button className="btn secondary__btn">
                <Link to="/login">Login</Link>
              </Button>
              <Button className="btn primary__btn">
                <Link to="/register">Register</Link>
              </Button>

              {/* Toggle Menu Button beside Register */}
              <Button className="btn toggle__btn" onClick={toggleMenu}>
                <i className="ri-menu-line" />
              </Button>
            </div>
          </div>
        </Row>
      </Container>
    </header>
  );
};

export default Header;
 