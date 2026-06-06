import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { resultAPI } from "../../api";

const ADMIN_CREDENTIALS = {
  email: "admin@example.com",
  password: "admin123"
};

function Admin() {
  const navigate = useNavigate();

  const [studentResults, setStudentResults] = useState([]);
  const [loadingStudentResults, setLoadingStudentResults] = useState(false);

  // Course structure
  const courses = {
    "BCA": ["HTML", "CSS", "JavaScript", "React",],
    "BBA": ["Financial Accounting", "Business Communication","computer Fandamentals"],
    
  };

  const [question, setQuestion] = useState({
    course: "",
    subject: "",
    q: "",
    a: ["", "", "", ""],
    c: ""
  });
  const [questions, setQuestions] = useState(() => {
    const savedQuestions = localStorage.getItem("adminQuestions");
    return savedQuestions ? JSON.parse(savedQuestions) : [];
  });
  const [adminLogin, setAdminLogin] = useState({ email: "", password: "" });
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);

  useEffect(() => {
    const storedAdmin = localStorage.getItem("adminLoggedIn");
    setIsAdminAuthenticated(storedAdmin === "true");
  }, []);

  useEffect(() => {
    if (!isAdminAuthenticated) return;

    const fetchStudentResults = async () => {
      setLoadingStudentResults(true);

      const localResults = [];
      for (let i = 0; i < localStorage.length; i += 1) {
        const key = localStorage.key(i);
        if (key && key.startsWith("examResults_")) {
          try {
            const results = JSON.parse(localStorage.getItem(key) || "[]") || [];
            const userEmail = key.replace("examResults_", "");
            results.forEach((result) => {
              localResults.push({
                id: result.id || `${result.userEmail || userEmail}_${result.subject}_${result.date}`,
                userId: result.userId || "",
                userEmail: result.userEmail || userEmail,
                subject: result.subject,
                course: result.course,
                score: result.score,
                totalQuestions: result.totalQuestions,
                date: result.date || "",
                time: result.time || "",
                source: "local"
              });
            });
          } catch {
            // ignore invalid localStorage entries
          }
        }
      }

      let backendResults = [];
      try {
        const response = await resultAPI.getAllResults();
        backendResults = (response.results || []).map((result) => ({
          id: result.id,
          userId: result.userId,
          userEmail: result.userEmail || result.userId,
          subject: result.subject,
          course: result.course,
          score: result.score,
          totalQuestions: result.totalQuestions,
          date: result.submittedAt ? new Date(result.submittedAt).toLocaleDateString() : "",
          time: result.submittedAt ? new Date(result.submittedAt).toLocaleTimeString() : "",
          source: "backend"
        }));
      } catch (error) {
        console.warn("Unable to load backend student records:", error);
      }

      const merged = [...backendResults, ...localResults].sort((a, b) => {
        const aTime = a.date + " " + a.time;
        const bTime = b.date + " " + b.time;
        return bTime.localeCompare(aTime);
      });

      setStudentResults(merged);
      setLoadingStudentResults(false);
    };

    fetchStudentResults();
  }, [isAdminAuthenticated]);

  const handleAdminChange = (e) => {
    const { name, value } = e.target;
    setAdminLogin((prev) => ({ ...prev, [name]: value }));
  };

  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (
      adminLogin.email === ADMIN_CREDENTIALS.email &&
      adminLogin.password === ADMIN_CREDENTIALS.password
    ) {
      localStorage.setItem("adminLoggedIn", "true");
      setIsAdminAuthenticated(true);
      alert("Admin login successful.");
      setAdminLogin({ email: "", password: "" });
      return;
    }

    alert("Invalid admin credentials.");
  };

  const handleLogout = () => {
    localStorage.removeItem("adminLoggedIn");
    setIsAdminAuthenticated(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith("option")) {
      const index = parseInt(name.replace("option", ""), 10);
      const newOptions = [...question.a];
      newOptions[index] = value;
      setQuestion({ ...question, a: newOptions });
    } else {
      setQuestion({ ...question, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!question.course || !question.subject || !question.q || question.a.some((opt) => !opt) || !question.c) {
      alert("Please fill in all fields!");
      return;
    }

    if (!question.a.includes(question.c)) {
      alert("Correct answer must be one of the options!");
      return;
    }

    const newQuestion = { ...question, id: Date.now() };
    const updatedQuestions = [...questions, newQuestion];

    setQuestions(updatedQuestions);
    localStorage.setItem("adminQuestions", JSON.stringify(updatedQuestions));

    alert("Question added successfully!");

    setQuestion({
      course: "",
      subject: "",
      q: "",
      a: ["", "", "", ""],
      c: ""
    });
  };

  const deleteQuestion = (id) => {
    const updatedQuestions = questions.filter((q) => q.id !== id);
    setQuestions(updatedQuestions);
    localStorage.setItem("adminQuestions", JSON.stringify(updatedQuestions));
    alert("Question deleted!");
  };

  if (!isAdminAuthenticated) {
    return (
      <div className="admin-login-container">
        <div className="admin-login-form">
          <h2>Admin Login</h2>
          <p>Please use the admin credentials to access the admin panel.</p>
          <form onSubmit={handleAdminLogin}>
            <input
              type="email"
              name="email"
              value={adminLogin.email}
              placeholder="Admin Email"
              onChange={handleAdminChange}
              required
            />
            <input
              type="password"
              name="password"
              value={adminLogin.password}
              placeholder="Admin Password"
              onChange={handleAdminChange}
              required
            />
            <button type="submit">Login as Admin</button>
          </form>
          <p>
            Hint: use <strong>admin@example.com</strong> / <strong>admin123</strong>
          </p>
          <button className="back-btn" onClick={() => navigate("/")}>Back to Home</button>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h2>Admin Panel - Add Question</h2>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="admin-form">
        <form onSubmit={handleSubmit}>
          <select name="course" value={question.course} onChange={handleChange} required>
            <option value="">Select Course</option>
            {Object.keys(courses).map((course) => (
              <option key={course} value={course}>{course}</option>
            ))}
          </select>
          <select name="subject" value={question.subject} onChange={handleChange} required disabled={!question.course}>
            <option value="">Select Subject</option>
            {question.course && courses[question.course].map((subject) => (
              <option key={subject} value={subject}>{subject}</option>
            ))}
          </select>
          <input
            type="text"
            name="q"
            placeholder="Question"
            value={question.q}
            onChange={handleChange}
            required
          />
          {question.a.map((option, index) => (
            <input
              key={index}
              type="text"
              name={`option${index}`}
              placeholder={`Option ${index + 1}`}
              value={option}
              onChange={handleChange}
              required
            />
          ))}
          <input
            type="text"
            name="c"
            placeholder="Correct Answer"
            value={question.c}
            onChange={handleChange}
            required
          />
          <button type="submit">Add Question</button>
        </form>
      </div>

      <div className="admin-student-records">
        <div className="student-records-header">
          <h2>Student Records</h2>
          <p>Teacher view of student scores and exam history.</p>
        </div>

        {loadingStudentResults ? (
          <p>Loading student records...</p>
        ) : studentResults.length > 0 ? (
          <div className="records-list">
            {studentResults.map((record) => (
              <div key={`${record.id}_${record.source}`} className="record-item">
                <p><strong>Student:</strong> {record.userEmail || record.userId || "Unknown"}</p>
                <p><strong>Score:</strong> {record.score}/{record.totalQuestions}</p>
                <p><strong>Subject:</strong> {record.subject || "N/A"}</p>
                <p><strong>Course:</strong> {record.course || "N/A"}</p>
                <p><strong>Submitted:</strong> {record.date || "—"} {record.time || ""}</p>
                <p className="record-source"><em>{record.source === "backend" ? "Backend record" : "Local result cache"}</em></p>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-records">No student records available yet.</p>
        )}
      </div>

      <div className="admin-questions">
        <h2>Added Questions ({questions.length})</h2>
        <button className="back-btn" onClick={() => navigate("/")}>Back to Home</button>
        {questions.length > 0 ? (
          <div className="questions-list">
            {questions.map((q) => (
              <div key={q.id} className="question-item">
                <h3>{q.course}</h3>
                <p><strong>Subject:</strong> {q.subject.toUpperCase()}</p>
                <p><strong>Q:</strong> {q.q}</p>
                <p><strong>Options:</strong> {q.a.join(" | ")}</p>
                <p><strong>Correct Answer:</strong> {q.c}</p>
                <button onClick={() => deleteQuestion(q.id)} className="delete-btn">Delete</button>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-questions">No questions added yet.</p>
        )}
      </div>
    </div>
  );
}

export default Admin;
