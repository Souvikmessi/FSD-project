import React, { useState } from "react";
import "./Newsletter.css";

import { Container, Row, Col } from "reactstrap";
import maleTourist from "../assets/images/male-tourist.png";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = () => {
    if (!email) {
      alert("Please enter your email");
      return;
    }
    // Simple validation: check for presence of "@" character
    if (!email.includes("@")) {
      alert("Please enter a valid email address");
      return;
    }
    setSubscribed(true);
  };

  return (
    <section className="Newsletter">
      <Container>
        <Row>
          <Col lg="6">
            <div className="newsletter__content">
              <h2>Subscribe now to get useful traveling information.</h2>

              <div className="newsletter__input">
                {subscribed ? (
                  <p>Thank you for subscribing!</p>
                ) : (
                  <>
                    <input
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                    <button className="btn newsletter__btn" onClick={handleSubscribe}>
                      Subscribe
                    </button>
                  </>
                )}
              </div>
              <p>Join our newsletter for the latest travel tips and updates!</p>
            </div>
          </Col>

          <Col lg="6">
            <div className="newsletter">
              <img src={maleTourist} alt="Male tourist" />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Newsletter;
