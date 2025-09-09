import React, { useState } from 'react';
import { Form, Button } from 'react-bootstrap';
// import './App.css'; // Ensure your CSS is imported

function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form Submitted:', formData);
        alert('Thank you for contacting us!');
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <div className="container contact my-5">
            <div className="section">
                {/* Left Side: Image */}
                <div className="image">
                    <img 
                        src="https://media.istockphoto.com/id/2172494039/photo/business-help-desk.jpg?s=612x612&w=0&k=20&c=_Iay3_NildwBpTJK0SXEcrXPhoaf7r8lBwYwo9VU9vE=" 
                        alt="Contact Us" 
                    />
                </div>

                {/* Right Side: Contact Form */}
                <div className="content">
                    <h2>Contact Us</h2>
                    <p>Email: contact@startup.com</p>
                    <p>Phone: +91 9876543210</p>

                    <h4 className="mt-4">Send Us a Message</h4>
                    <Form onSubmit={handleSubmit}>
                        <Form.Group className="mb-3" controlId="formName">
                            <Form.Label>Your Name</Form.Label>
                            <Form.Control 
                                type="text" 
                                placeholder="Enter your name" 
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required 
                            />
                        </Form.Group>

                        <Form.Group className="mb-3" controlId="formEmail">
                            <Form.Label>Email address</Form.Label>
                            <Form.Control 
                                type="email" 
                                placeholder="Enter your email" 
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required 
                            />
                        </Form.Group>

                        <Form.Group className="mb-3" controlId="formMessage">
                            <Form.Label>Message</Form.Label>
                            <Form.Control 
                                as="textarea" 
                                rows={4} 
                                placeholder="Write your message here..." 
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                required 
                            />
                        </Form.Group>

                        <Button variant="primary" type="submit">
                            Submit
                        </Button>
                    </Form>
                </div>
            </div>
        </div>
    );
}

export default Contact;
