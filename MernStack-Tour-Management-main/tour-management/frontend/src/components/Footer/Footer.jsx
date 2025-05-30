import React from "react";
import "./Footer.css";

import { Container, Row, Col, ListGroup, ListGroupItem } from "reactstrap";
import { Link } from "react-router-dom";
import logo from "../../assets/images/logo.png";

/* ---------- link data ---------- */
const quickLinks = [
  { path: "/home",  display: "Home"  },
  { path: "/about", display: "About" },
  { path: "/tours", display: "Tours" },
];

const quickLinks2 = [
  { path: "/gallery",  display: "Gallery"  },
  { path: "/login",    display: "Login"    },
  { path: "/register", display: "Register" },
];

/* ---------- component ---------- */
const Footer = () => {
  return (
    <footer className="footer">
      <Container>
        <Row>
          {/* ───────── logo & socials ───────── */}
          <Col lg="3" md="6">
            <div className="logo">
              <img src={logo} alt="logo" />
              <p>
                Stay connected with us through our social media channels for the
                latest updates and news!
              </p>
            </div>

            <div className="social__links d-flex align-items-center gap-4">
              <span>
                <Link to="#">
                  <i className="ri-youtube-line" />
                </Link>
              </span>
              <span>
                <Link to="#">
                  <i className="ri-github-fill" />
                </Link>
              </span>
              <span>
                <Link to="#">
                  <i className="ri-facebook-circle-line" />
                </Link>
              </span>
              <span>
                <Link to="#">
                  <i className="ri-instagram-line" />
                </Link>
              </span>
            </div>
          </Col>

          {/* ───────── discover links ───────── */}
          <Col lg="3" md="6">
            <h5 className="footer__link-title">Discover</h5>
            <ListGroup className="footer__quick-links">
              {quickLinks.map((item, index) => (
                <ListGroupItem key={index} className="ps-0 border-0">
                  <Link to={item.path}>{item.display}</Link>
                </ListGroupItem>
              ))}
            </ListGroup>
          </Col>

          {/* ───────── quick links ───────── */}
          <Col lg="3" md="6">
            <h5 className="footer__link-title">Quick Links</h5>
            <ListGroup className="footer__quick-links">
              {quickLinks2.map((item, index) => (
                <ListGroupItem key={index} className="ps-0 border-0">
                  <Link to={item.path}>{item.display}</Link>
                </ListGroupItem>
              ))}
            </ListGroup>
          </Col>

          {/* ───────── contact/info column (placeholder) ───────── */}
          <Col lg="3" md="6">
            <h5 className="footer__link-title">Contact</h5>
            <p>#42, MG Road, Near Trinity Circle</p>
            <p>Bangalore, Karnataka - 560001</p>
            <p>Email: sr@traveltours.com</p>
            <p>Phone:+91 98765 43210</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
