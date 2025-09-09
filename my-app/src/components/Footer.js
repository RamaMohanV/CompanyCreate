import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaMapMarkerAlt, FaFacebookF, FaLinkedinIn, FaTwitter } from "react-icons/fa";

function Footer() {
    return (
        <footer className="bg-dark text-light py-4 mt-5">
            <Container>
                <Row>
                    {/* Address Section */}
                    <Col md={4} className="mb-3">
                        <h5>Contact Us</h5>
                        <p>
                            Sr Nagar, near Umesh Chandra statue,<br />
                            Hyderabad - 500038, India
                        </p>
                        <p>Email: <a href="mailto:rminfo@gmail.com" className="text-light">rminfo@gmail.com</a></p>
                        <p>Phone: +91 9876543210</p>
                        <p>
                            <a href="https://goo.gl/maps/abc123" target="_blank" rel="noopener noreferrer" className="text-light">
                                <FaMapMarkerAlt /> Find us on the map
                            </a>
                        </p>
                    </Col>

                    {/* Navigation Links */}
                    <Col md={4} className="mb-3">
                        <h5>Quick Links</h5>
                        <ul className="list-unstyled">
                            <li><a href="#home" className="text-light">Home</a></li>
                            <li><a href="#about" className="text-light">About</a></li>
                            <li><a href="#services" className="text-light">Services</a></li>
                            <li><a href="#contact" className="text-light">Contact</a></li>
                            <li><a href="#jobs" className="text-light">Jobs</a></li>
                        </ul>
                    </Col>

                    {/* Social Media Section */}
                    <Col md={4} className="mb-3">
                        <h5>Follow Us</h5>
                        <div className="d-flex align-items-center gap-3">
                            <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" className="text-light fs-4">
                                <FaFacebookF />
                            </a>
                            <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" className="text-light fs-4">
                                <FaLinkedinIn />
                            </a>
                            <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer" className="text-light fs-4">
                                <FaTwitter />
                            </a>
                        </div>
                    </Col>
                </Row>
                <hr className="border-light" />
                <p className="text-center mb-0">&copy; {new Date().getFullYear()} RM Info Solutions. All rights reserved.</p>
            </Container>
        </footer>
    );
}

export default Footer;
