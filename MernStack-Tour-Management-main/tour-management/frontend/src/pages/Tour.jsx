import React from "react";
import tours from "../assets/data/tours";
import { Container, Row, Col } from "reactstrap";

const Tour = () => {
  return (
    <Container className="mt-5">
      <h2>All Tours</h2>
      <Row>
        {tours.map((tour) => (
          <Col lg="4" md="6" sm="12" key={tour.id} className="mb-4">
            <div className="tour-card">
              <img src={tour.photo} alt={tour.title} className="img-fluid" />
              <h5 className="mt-2">{tour.title}</h5>
              <p>{tour.desc}</p>
              <p>
                <strong>City:</strong> {tour.city}
              </p>
              <p>
                <strong>Distance:</strong> {tour.distance} km
              </p>
              <p>
                <strong>Max Group Size:</strong> {tour.maxGroupSize}
              </p>
              <p>
                <strong>Price:</strong> ₹{tour.price}
              </p>
            </div>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Tour;
