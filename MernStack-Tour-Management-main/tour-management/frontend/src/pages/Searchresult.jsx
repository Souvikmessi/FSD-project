import React from "react";
import { useLocation } from "react-router-dom";
import tours from "../assets/data/tours";
import { Container, Row, Col } from "reactstrap";

const Searchresult = () => {
  const location = useLocation();

  // Parse query parameters
  const queryParams = new URLSearchParams(location.search);
  const searchLocation = queryParams.get("location")?.toLowerCase() || "";
  const searchDistance = parseInt(queryParams.get("distance")) || 0;
  const searchMaxGroupSize = parseInt(queryParams.get("maxGroupSize")) || 0;

  // Filter tours based on search parameters
  const filteredTours = tours.filter((tour) => {
    const matchesLocation = tour.city.toLowerCase().includes(searchLocation);
    const matchesDistance = searchDistance ? tour.distance <= searchDistance : true;
    const matchesGroupSize = searchMaxGroupSize ? tour.maxGroupSize >= searchMaxGroupSize : true;
    return matchesLocation && matchesDistance && matchesGroupSize;
  });

  return (
    <Container className="mt-5">
      <h2>Search Results</h2>
      {filteredTours.length === 0 ? (
        <p>No tours found matching your criteria.</p>
      ) : (
        <Row>
          {filteredTours.map((tour) => (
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
      )}
    </Container>
  );
};

export default Searchresult;
