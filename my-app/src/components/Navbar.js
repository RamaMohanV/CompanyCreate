import React from 'react';
import { Navbar, Container, Nav } from 'react-bootstrap';
import logo from '../assets/RMInfo.png';
import './Navigation.css';

function Navigation() {
    return (
        <Navbar 
            bg="light" 
            expand="lg" 
            className="custom-navbar" 
            fixed="top"  // <-- This makes it stick at the top
        >
            <Container>
                <Navbar.Brand href="#home">
                    <img
                        src={logo}
                        alt="RM Info Solutions"
                        className="custom-logo"
                    />
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto">
                        <Nav.Link href="#home">Home</Nav.Link>
                        <Nav.Link href="#about">About</Nav.Link>
                        <Nav.Link href="#services">Services</Nav.Link>
                        <Nav.Link href="#contact">Contact</Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default Navigation;
