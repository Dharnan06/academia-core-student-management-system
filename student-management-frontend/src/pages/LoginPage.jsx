import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../styles/Login.css';

const LoginPage = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:8080/api/login', {
                username: username,
                password: password
            });

            // NEW LOGIC: Check the 'status' and 'role' fields from your Java LoginResponse class
            if (response.data.status === "SUCCESS") {
                const { role, name } = response.data;

                // Store details for the dashboard
                localStorage.setItem('userEmail', username);
                localStorage.setItem('userName', name);
                localStorage.setItem('userRole', role);

                alert(`Welcome ${name}!`);

                // Navigate based on role
                if (role === "ADMIN") {
                    navigate('/admin');
                } else if (role === "STUDENT") {
                    navigate('/student/dashboard');
                } else if (role === "TEACHER") {
                   navigate('/view-teacher-profile', {
                           state: { teacher: response.data.teacher }
                       });
                }
            } else {
                alert("Invalid Credentials");
            }
        } catch (error) {
            // If the backend returns 401, it lands here
            alert("Invalid Email or Password");
        }
    };

    return (
            <div className="login-container">
                <div className="login-card">
                    <h2>System Login</h2>
                    <p>Please enter your credentials to continue</p>

                    <form className="login-form" onSubmit={handleLogin}>
                        <input
                            className="input-field"
                            type="text"
                            placeholder="Email Address"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />

                        {/* Password Wrapper for the Eye Icon */}
                        <div className="password-wrapper">
                            <input
                                className="input-field"
                                /* Toggle type between 'password' and 'text' */
                                type={showPassword ? "text" : "password"}
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                            <span
                                className="password-toggle-icon"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? "👁️" : "🙈"}
                            </span>
                        </div>

                        <button className="login-button" type="submit">
                            Login to Portal
                        </button>
                    </form>
                    <div className="login-footer">
                        <a href="#" className="forgot-link">Forgot Password?</a>
                        <hr className="divider" />
                        <button className="back-btn" onClick={() => navigate('/')}>
                            ← Back to Website
                        </button>
                    </div>
                </div>
            </div>
        );
    };

export default LoginPage;