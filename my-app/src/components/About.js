import React from "react";
// import './App.css';

function About() {
    return (
        <div className="container about">
            <div className="section">
                <div className="content">
                    <h3>About Our Training Program</h3>
                    <p>
                        We provide expert training in full-stack development and guide aspiring software engineers in building real-time freelance projects. Our program is designed to help you gain hands-on experience with the latest technologies.
                    </p>
                    <p>
                        Our curriculum covers front-end technologies like <strong>HTML, CSS, JavaScript, and ReactJS with Redux</strong>, as well as back-end development using <strong>Java, Spring Boot, Microservices, and MySQL</strong>. We also train you in advanced tools like <strong>GitHub, CI/CD pipelines, and deployment strategies</strong>.
                    </p>
                    <p>
                        With real-time project training, we equip upcoming software engineers with the skills and confidence needed to succeed in the competitive software industry and take on freelance opportunities.
                    </p>
                </div>
                <div className="image">
                    <img src="https://st.depositphotos.com/1038076/4908/i/450/depositphotos_49080337-stock-photo-about-us.jpg" alt="Training"/>
                </div>
            </div>
        </div>
    );
}

export default About;
