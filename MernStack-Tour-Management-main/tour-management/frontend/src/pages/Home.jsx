import React from 'react';
import '../style/Home.css';                 
import { Container, Row, Col } from 'reactstrap';

import heroImg    from '../assets/images/hero-img01.jpg';
import heroImg02  from '../assets/images/hero-img02.jpg';
import heroVideo  from '../assets/images/hero-video.mp4';
import worldImg   from '../assets/images/world.jpeg';
import experienceImg from '../assets/images/experience.webp';
import Subtitle   from '../shared/Subtitle';

import SearchBar from "../shared/SearchBar";
import ServiceList from '../Services/ServiceList';
import FeaturedTourList from '../components/Featured-tour/FeaturedTourList';
import MasonryImagesGallery from '../components/Image-gallery/MasonryImagesGallery';
import Newsletter from '../shared/Newsletter';
 


const Home = () => (
  <>
    {/* ----------- hero section start ----------- */}
    <section className="hero">
      <Container>
        <Row className="align-items-center">
          {/* -------- text column -------- */}
          <Col lg="6">
            <div className="hero__content">
              <div className="hero__subtitle d-flex align-items-center mb-3">
                <Subtitle subtitle="Know Before You Go" />
                <img src={worldImg} alt="World icon" className="ms-2" />
              </div>

              <h1>
                Traveling opens the door to creating&nbsp;
                <span className="highlight">memories</span>
              </h1>

              <p>
                Travel is one of life’s great pleasures. It broadens our
                perspective, challenges our assumptions, and fills us with
                unforgettable experiences. Each journey leaves us with stories
                to tell and memories that last a lifetime.
              </p>
            </div>
          </Col>

          {/* -------- media grid column -------- */}
          <Col lg="6">
            <Row>
              {/* first image */}
              <Col lg="4" md="4" sm="6" className="mb-4">
                <div className="hero__img-box mt-4">
                  <img src={heroImg} alt="Traveler enjoying sunset" />
                </div>
              </Col>

              {/* video */}
              <Col lg="4" md="4" sm="6" className="mb-4">
                <div className="hero__img-box mt-5">
                  <video src={heroVideo} controls muted playsInline />
                </div>
              </Col>

              {/* second image */}
              <Col lg="4" md="4" sm="6" className="mb-4">
                <div className="hero__img-box">
                  <img src={heroImg02} alt="Scenic mountain view" />
                </div>
              </Col>
            </Row>
            <SearchBar />
          </Col>
        </Row>
      </Container>
    </section>
    <section>
      <Container>
        <Row>
          <Col lg="3">
            <h5 className='services__subtitle'>What We Offer</h5>
            <h2 className='services__title'>We offer a wide range of travel services</h2>
          </Col>
          <ServiceList/>
        </Row>
      </Container>
      {/* ------------- featured tour section start ------------- */}
      <section>
        <Container>
          <Row>
            <Col lg="12" className="mb-5">
              <Subtitle subtitle={"Explore"} />
              <h2 className="featured__tour-title">Our featured tours</h2>
            </Col>
            <FeaturedTourList/>
          </Row>
        </Container>
      </section>
      {/* ------------- featured tour section end ------------- */}
    </section>
    {/* ___________ experience section start ____________ */}
    <section>
      <Container>
        <Row className="experience__section">
          <Col lg="6">
            <div className="experience__content">
              <Subtitle subtitle={"Experience"} />
              <h2>
                With our all experience <br /> we will serve you
              </h2>
              <p>
                We provide unforgettable tour experiences that blend adventure, culture, and comfort seamlessly.. <br />
                Embark on a journey with us where every moment becomes a cherished memory.
              </p>
            </div>
            <div className="counter__wrapper d-flex align-items-center gap-5">
              <div className="counter__box">
                <span>12k+</span>
                <h6>Successful trip</h6>
              </div>
              <div className="counter__box">
                <span>1k</span>
                <h6>Regular clients</h6>
              </div>
              <div className="counter__box">
                <span>1</span>
                <h6>year experiance</h6>
              </div>
            </div>
          </Col>
          <Col lg="6">
            <div className="experience__img">
              <img src={experienceImg} alt="" />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
    {/* ========== gallery section start ========== */}
    <section>
      <Container>
        <Row>
          <Col lg='12'>
            <Subtitle subtitle={'Gallery'} />
            <h2 className="gallery__title">Visit our customers tour gallery</h2>
          </Col>
          <Col lg='12'>
            <MasonryImagesGallery/>
          </Col>
        </Row>
      </Container>
    </section>
   <Newsletter/>
  </>
);


export default Home;

