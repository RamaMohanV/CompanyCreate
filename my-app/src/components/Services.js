import React from "react";
import { Card, Button, Row, Col } from "react-bootstrap";

function Services() {
    const services = [
        {
            title: "Web Development",
            description: "Building modern, responsive websites tailored to your business needs.",
            image: "https://media.istockphoto.com/id/1371339413/photo/co-working-team-meeting-concept-businessman-using-smart-phone-and-digital-tablet-and-laptop.jpg?s=612x612&w=0&k=20&c=ysEsVw3q2axYt3oVZAuQjtHRlN3lY-U_e0ikK5yKIXQ="
        },
        {
            title: "Mobile Applications",
            description: "Creating user-friendly mobile apps for both Android and iOS platforms.",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFNddQvU7w2KwSFOZ7mLATzaWTrXEjN5dIZ1pdo2NvhA&s&ec=73068123"
        },
        {
            title: "Consulting",
            description: "Providing expert advice and strategies to grow and optimize your business.",
            image: "https://t4.ftcdn.net/jpg/03/89/39/17/360_F_389391783_ujJjCn2nGUdeDi2jUl97utjhIeEx7tqr.jpg"
        },
        {
            title: "Freelancing Projects",
            description: "Offering guidance and support to build real freelance projects and gain practical experience.",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIe91WlgLZEBhgaeWUaOZ0mMPThpVOyiXOAX9hVjxNmw&s&ec=73068123"
        },
        {
            title: "Full-Stack Training",
            description: "Learn front-end technologies (HTML, CSS, JavaScript, ReactJS) and back-end (Java, Spring Boot, MySQL) along with GitHub, CI/CD, and deployment practices.",
            image: "https://www.shutterstock.com/image-vector/full-stack-developer-programmer-who-260nw-2315735079.jpg"
        },
        {
            title: "Software Testing",
            description: "Learn comprehensive software testing including Manual Testing, Automation Testing using Selenium, API Testing, and Database Testing with SQL. Gain hands-on experience to ensure high-quality software delivery and reliability.",
            image: "https://c8.alamy.com/comp/2JM0ABK/2d-illustration-inscription-software-testing-on-the-virtual-display-2JM0ABK.jpg"
        }

    ];

    return (
        <div className="container my-5">
            <h2 className="mb-4 text-center">Our Services</h2>
            <Row xs={1} md={2} lg={3} className="g-4">
                {services.map((service, idx) => (
                    <Col key={idx}>
                        <Card className="h-100 shadow-sm">
                            <Card.Img variant="top" src={service.image} alt={service.title} />
                            <Card.Body>
                                <Card.Title>{service.title}</Card.Title>
                                <Card.Text>{service.description}</Card.Text>
                                <Button variant="primary">Learn More</Button>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </div>
    );
}

export default Services;
