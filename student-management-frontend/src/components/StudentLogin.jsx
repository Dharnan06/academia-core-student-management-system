import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../styles/Login.css'; // Reuse your high-quality login styles

const StudentLogin = () => {
    const [credentials, setCredentials] = useState({ regNum: '', password: '' });
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:8080/api/login', loginRequest);

            // response.data is the STRING "Login Successful! Welcome Student ..."
            // We use .includes() because the string contains the student's name at the end
            if (response.data.includes("Login Successful")) {
                console.log("Navigation triggered!");
                navigate('/student/dashboard'); // 👈 THIS moves the page
            } else {
                alert(response.data); // Shows "Invalid Credentials"
            }
        } catch (error) {
            console.error("Login error:", error);
            alert("Server error. Please try again later.");
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <h2>Student Portal</h2>
                <p>Enter your 12-digit Register Number to login</p>
                <form onSubmit={handleLogin}>
                    <input
                        type="text"
                        placeholder="Register Number"
                        onChange={(e) => setCredentials({...credentials, regNum: e.target.value})}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                        required
                    />
                    <button type="submit" className="login-btn">Login</button>
                </form>
            </div>
        </div>
    );
};

export default StudentLogin;