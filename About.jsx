import React from"react";
import { Link } from "react-router-dom";
function About() {
    return(
        <div className="about-container">
            <div className="about-hero">
                <h1>Online Examination System</h1>
                <p>Learn-Practice-Improve</p>
            </div>
            <div className="about-content fade">
                <h2>Who We Are</h2>
                <p>Online Examination System is a smart and user-friendly web application 
                    designed to simplify the examination process. It allows students to test their
                    knowledge anytime and anytime and anywhere in a structured and tnteractive way.
                </p>
                <p>This platform is developed using React,making it fast,responsive,
                    and easy to use for both students and administrators.
                </p>

                <h2>What We Offer</h2>
                <p>Our system provides subject-based exam where students can choose their
                    preferred subject and attempt multiple-choice questions with ease.
                </p>

                <h2>Key Highlights</h2>
                <ul>
                    <li>Subject-wise exam</li>
                    <li>Timer-based questions</li>
                    <li>Instant results</li>
                    <li>Admin panel for adding question</li>
                    <li>Fully responsive design</li>
                </ul>

                <h2>Why Choose Us?</h2>
                <p>This system provides an interactive and engaging experience.
                    Students can practice multiple times and improve their performance
                    easily
                </p>
                <h2>Future Scope</h2>
                <p>In future we aim to add features like leaderboard, user authentication.
                    performance tracking and more subjects.
                </p>
            </div>
            
        </div>
    );
}
export default About;