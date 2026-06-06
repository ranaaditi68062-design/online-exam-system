import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { authAPI } from "../../api";
function Signup() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState({ name: "", email: "", password: "" });
    
    const handleChange = (e) => {
        setData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };
    
    const handleSignup = async (e) => {
        e.preventDefault();
        setLoading(true);
        
        try {
            const response = await authAPI.signup(data.name, data.email, data.password);
            alert("Signup Successful");
            // Store user info and token in localStorage
            localStorage.setItem("currentUser", JSON.stringify(response.user));
            localStorage.setItem("token", response.token);
            navigate("/dashboard");
        } catch (error) {
            alert(error.message || "Signup failed");
        } finally {
            setLoading(false);
        }
    };
    
    return(
        <div className="signup-container">
        <div className="signup-form">
            <h2>Signup</h2>
            <form onSubmit={handleSignup}>
                <input 
                    type="text" 
                    name="name" 
                    value={data.name}
                    placeholder="Full Name" 
                    onChange={handleChange} 
                    required 
                    disabled={loading}
                />
                <input 
                    type="email" 
                    name="email" 
                    value={data.email}
                    placeholder="Email" 
                    onChange={handleChange} 
                    required 
                    disabled={loading}
                />
                <input 
                    type="password" 
                    name="password" 
                    value={data.password}
                    placeholder="Password" 
                    onChange={handleChange} 
                    required 
                    disabled={loading}
                />
                <button type="submit" disabled={loading}>
                    {loading ? "Signing up..." : "Signup"}
                </button>
            </form>
            <p>Already have an account? <Link to="/login">Login</Link></p>
            </div>
        </div>
    );
}

export default Signup;