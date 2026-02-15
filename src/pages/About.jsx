import React from 'react';
import { Container, Row, Col, Badge } from 'react-bootstrap';
import { FaRocket, FaShieldAlt, FaHeadset, FaMicrochip } from "react-icons/fa";
import './AboutAadvi.css';

function AboutElectroMart() {
    return (
        <div className="about-container py-5">
            <Container>
                {/* Hero Section */}
                <div className="text-center mb-5" data-aos="fade-up">
                    <Badge bg="primary" className="mb-3 px-3 py-2">Our Story</Badge>
                    <h1 className="display-3 fw-bold mb-4">
                        Innovating the <span className="text-primary">Future</span>
                    </h1>
                    <p className="lead text-muted mx-auto" style={{ maxWidth: '800px' }}>
                        ElectroMart was founded with a simple mission: to make premium technology accessible to everyone.
                        We believe that innovation should empower, inspire, and simplify your life.
                    </p>
                </div>

                {/* Features Grid */}
                <Row className="g-4 py-5">
                    <Col md={3} sm={6} data-aos="fade-up" data-aos-delay="100">
                        <div className="feature-card text-center p-4 h-100 shadow-sm rounded-4">
                            <div className="icon-wrapper mb-3">
                                <FaRocket size={30} color="var(--accent)" />
                            </div>
                            <h4>Fast Delivery</h4>
                            <p className="text-muted">Get your gadgets delivered within 24-48 hours across major cities.</p>
                        </div>
                    </Col>
                    <Col md={3} sm={6} data-aos="fade-up" data-aos-delay="200">
                        <div className="feature-card text-center p-4 h-100 shadow-sm rounded-4">
                            <div className="icon-wrapper mb-3">
                                <FaShieldAlt size={30} color="var(--accent)" />
                            </div>
                            <h4>Secure Payments</h4>
                            <p className="text-muted">100% secure payment gateway with multiple encryption layers.</p>
                        </div>
                    </Col>
                    <Col md={3} sm={6} data-aos="fade-up" data-aos-delay="300">
                        <div className="feature-card text-center p-4 h-100 shadow-sm rounded-4">
                            <div className="icon-wrapper mb-3">
                                <FaHeadset size={30} color="var(--accent)" />
                            </div>
                            <h4>24/7 Support</h4>
                            <p className="text-muted">Our tech experts are always available to help you with any queries.</p>
                        </div>
                    </Col>
                    <Col md={3} sm={6} data-aos="fade-up" data-aos-delay="400">
                        <div className="feature-card text-center p-4 h-100 shadow-sm rounded-4">
                            <div className="icon-wrapper mb-3">
                                <FaMicrochip size={30} color="var(--accent)" />
                            </div>
                            <h4>Genuine Parts</h4>
                            <p className="text-muted">We guarantee 100% original products with manufacturer warranty.</p>
                        </div>
                    </Col>
                </Row>

                {/* Mission Section */}
                <Row className="align-items-center py-5">
                    <Col lg={6} data-aos="fade-right">
                        <img
                            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800"
                            alt="Innovation"
                            className="img-fluid rounded-5 shadow-lg"
                        />
                    </Col>
                    <Col lg={6} className="ps-lg-5" data-aos="fade-left">
                        <h2 className="display-5 fw-bold mb-4">Driven by <span className="text-primary">Excellence</span></h2>
                        <p className="text-muted mb-4">
                            At ElectroMart, we don't just sell products; we provide solutions. Whether you're a professional looking for the latest workstation, a gamer seeking the ultimate setup, or a homeowner wanting to smarten up your living space, we have carefully curated the best the tech world has to offer.
                        </p>
                        <p className="text-muted">
                            Our team of tech enthusiasts constantly monitors global trends to ensure that our catalog features the most advanced and reliable electronics available today.
                        </p>
                    </Col>
                </Row>
            </Container>
        </div>
    );
}

export default AboutElectroMart;