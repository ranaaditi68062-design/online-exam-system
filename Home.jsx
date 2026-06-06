import React from "react";
import { Link } from "react-router-dom";
function Home () {
    return (
        <div className="home">
            <div className="hero">
                <h1>Online Examination System</h1>
                <p>The Online Examination System is a web-based platform designed to conduct
                    exams digitally. It allows students to attemt subject-based tests anytime and anywgere.
                    The system provides a simple interface,
                            timer-based questions and instant result generation, making the examination 
                            process fast, secure, and efficient.
                </p>
                <div className="btns">
                    <Link to ="/signup"><button>Get Started</button></Link>
                    <Link to ="/login"><button>Login</button></Link>
                </div>
            </div>
            <div className="features">
                <h2>Key Features</h2>
                <div className="cards">
                    <div className="card">
                        <h3>Subject-Based Exams</h3>
                        <p>Student can choose different subjects like HTML, JavaScript and React
                            to start their exam easily.
                        </p>
                    </div>

                    <div className="card">
                        <h3>Timer-Based Exams</h3>
                        <p>Each question is provided with a time to improve time 
                            managment and accuracy during exams.
                        </p>
                    </div>

                    <div className="card">
                        <h3>Instant Result</h3>
                        <p>The system automatically calculates score and percentage immediately after the exam.
                        </p>
                    </div>

                        <div className="card">
                        <h3>Responsie Design</h3>
                        <p>The platform works smoothly on mobile tablet,and desktop devices.
                        </p>
                    </div>
                </div>
                <div className="work">
                    <h2>How It work</h2>

                    <ul>
                        <li>Signup and Login to the system.</li>
                        <li>Select your preferred subject.</li>
                        <li>Start the exam with timer-based questions.</li>
                        <li>Submit answers and view instant results</li>
                    </ul>
                </div>
                <div className="footer">
                    <p>@2026 All Rights Reserved|| Online Examination System</p>
                </div>
            </div>
        </div>
    );
}
export default Home;