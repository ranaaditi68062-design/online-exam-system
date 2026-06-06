import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "./Subject.css";

function Subject({setPage,setSubject}){
    const navigate = useNavigate();
    const [selectedCourse, setSelectedCourse] = useState(null);

    // Course structure with subjects
    const courses = {
        "BCA": {
            color: "#a8edea",
            subjects: ["HTML", "C", "JavaScript", "React"]
        },
        "BBA": {
            color: "#ffecd2",
            subjects: ["Financial Accounting", "Business Communication","computer Fandamentals",]
        }
    };

    // Check if user is logged in
    useEffect(() => {
        const currentUser = localStorage.getItem("currentUser");
        if (!currentUser) {
            alert("Please login to access subjects.");
            navigate("/login");
            return;
        }
    }, [navigate]);

    const handleCourseSelect = (courseName) => {
        setSelectedCourse(courseName);
    };

    const handleBack = () => {
        setSelectedCourse(null);
    };

    return(
        <div className="subject-container">
            {!selectedCourse ? (
                <>
                    <div className="subject-title">
                        <h2>Select a Course</h2>
                        <p>Choose a course to view available subjects</p>
                    </div>
                    <div className="courses-grid">
                        {Object.entries(courses).map(([courseName, courseData]) => (
                            <div 
                                key={courseName}
                                className="course-card"
                                style={{ background: courseData.color }}
                                onClick={() => handleCourseSelect(courseName)}
                            >
                                <h3>{courseName}</h3>
                                <p className="subject-count">
                                    {courseData.subjects.length} Subjects
                                </p>
                                <button className="select-btn">Select Course</button>
                            </div>
                        ))}
                    </div>
                </>
            ) : (
                <>
                    <div className="subject-title">
                        <h2>{selectedCourse}</h2>
                        <p>Select a subject to begin exam</p>
                    </div>
                    <div className="subject-card">
                        {courses[selectedCourse].subjects.map((subject) => (
                            <Link 
                                key={subject}
                                to="/exam" 
                                state={{subject: subject, course: selectedCourse}}
                            >
                                <button>{subject}</button>
                            </Link>
                        ))}
                    </div>
                    <button className="back-course-btn" onClick={handleBack}>
                        ← Back to Courses
                    </button>
                </>
            )}
        </div>
    );
}
export default Subject;