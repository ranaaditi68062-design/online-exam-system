import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { authAPI } from "../../api";

function Login() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState({ email: "", password: "" });
    
    const handleChange = (e) => {
        setData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };
    
    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        
        try {
            const response = await authAPI.login(data.email, data.password);
            alert("Login Successful");
            // Store user info and token in localStorage
            localStorage.setItem("currentUser", JSON.stringify(response.user));
            localStorage.setItem("token", response.token);
            navigate("/dashboard");
        } catch (error) {
            alert(error.message || "Login failed");
        } finally {
            setLoading(false);
        }
    };
    
    return(
        <div className="login-container">
        <div className="login-form">
            <h2>Login</h2>
            <form onSubmit={handleLogin}>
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
                    {loading ? "Logging in..." : "Login"}
                </button>
            </form>
            <p>Don't have an account? <Link to="/signup">Signup</Link></p>
            </div>
        </div>
    );
}

export default Login;