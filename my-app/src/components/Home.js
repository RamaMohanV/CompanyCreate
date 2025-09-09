import React from "react";
import { Carousel } from "react-bootstrap";
import './Home.css'; // Import the CSS file

function Home() {
    return (
        <div className="container my-5">
            <h1 className="text-center mb-4">Welcome To RM Info Solutions</h1>
            <p className="text-center mb-5">We build innovative solutions for modern businesses.</p>

            {/* Image Carousel */}
            <Carousel fade interval={1000} controls={true} indicators={false}>
                <Carousel.Item>
                    <img
                        className="d-block w-100 carousel-image"
                        src="https://www.shutterstock.com/image-photo/global-tech-startup-innovates-connect-260nw-2469041697.jpg"
                        alt="First slide"
                    />
                </Carousel.Item>
                <Carousel.Item>
                    <img
                        className="d-block w-100 carousel-image"
                        src="https://www.shutterstock.com/image-photo/professionals-diverse-group-collaborate-boardroom-260nw-2431976515.jpg"
                        alt="Second slide"
                    />
                </Carousel.Item>
                <Carousel.Item>
                    <img
                        className="d-block w-100 carousel-image"
                        src="https://plus.unsplash.com/premium_photo-1682141007707-1f09c5a1d814?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c29mdHdhcmUlMjBjb21wYW55fGVufDB8fDB8fHww"
                        alt="Third slide"
                    />
                </Carousel.Item>
                <Carousel.Item>
                    <img
                        className="d-block w-100 carousel-image"
                        src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c29mdHdhcmUlMjBkZXZlbG9wbWVudCUyMGNvbXBhbnl8ZW58MHx8MHx8fDA%3D"
                        alt="Fourth slide"
                    />
                </Carousel.Item>
                <Carousel.Item>
                    <img
                        className="d-block w-100 carousel-image"
                        src="https://www.shutterstock.com/image-photo/portrait-african-american-developer-using-260nw-2108122673.jpg"
                        alt="Fifth slide"
                    />
                </Carousel.Item>
            </Carousel>

             {/* About Our company */}
            <h3>About Our Company</h3>
            <p>
                At RM Info Solutions, we are passionate about empowering upcoming engineers and businesses by providing end-to-end freelance project development and hands-on full-stack training. Our goal is to equip aspiring software engineers with real-world experience, guiding them from project conception to deployment. We focus on modern technologies and practical skills to ensure our trainees are job-ready and capable of contributing to live projects effectively.
            </p>

            {/* Our Vision */}
            <h3>Our Vision</h3>
            <p>
                We envision becoming a trusted partner for businesses by delivering reliable, scalable, and user-friendly software solutions. Our focus is on continuous improvement, customer satisfaction, and staying ahead with the latest technological advancements.
            </p>

            {/* What We Offer */}
            <h3>What We Offer</h3>
            <ul>
                <li>Web and Mobile Application Development</li>
                <li>Freelance Project Guidance</li>
                <li>Full-Stack Training</li>
                <li>Software Testing (Manual, Automation, API, Database)</li>
                <li>Consulting</li>
            </ul>

            {/* Why Choose Us */}
            <h3>Why Choose Us?</h3>
            <p>
                We combine technical expertise with industry knowledge to deliver solutions that not only meet but exceed expectations. Our team of dedicated professionals is committed to understanding your challenges and providing innovative solutions that drive success.
            </p>

            <p>
                Join us in transforming your ideas into reality. Let’s build the future together!
            </p>
        </div>
    );
}

export default Home;
