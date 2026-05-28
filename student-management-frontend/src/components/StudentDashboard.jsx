import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../styles/StudentDashboard.css';

const StudentDashboard = () => {
    const [student, setStudent] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const email = localStorage.getItem('userEmail');

    useEffect(() => {
        const fetchFullProfile = async () => {
            try {
                const response = await axios.get(`http://localhost:8080/students/profile/${email}`);
                setStudent(response.data);
            } catch (error) {
                console.error("Error fetching full profile:", error);
            } finally {
                setLoading(false);
            }
        };
        if (email) fetchFullProfile();
    }, [email]);

    const handleLogout = () => {
        localStorage.clear();
        navigate('/');
    };

    if (loading) return <div className="loader">Fetching your academic record...</div>;
    if (!student) return <div className="error">Profile not found. Please contact Admin.</div>;

    return (
        <div className="dashboard-wrapper">
            <aside className="sidebar">
                <div className="profile-section">
                    <img
                        src={`http://localhost:8080${student.photoPath}`}
                        alt="Student"
                        onError={(e) => e.target.src = 'https://via.placeholder.com/150'}
                    />
                    <h3>{student.name}</h3>
                    <span className="reg-badge">{student.registerNumber}</span>
                </div>
                <nav className="side-nav">
                    <button className="active">Dashboard</button>
                    <button>Internal Marks</button>
                    <button>Attendance</button>
                    <button onClick={handleLogout} className="logout-btn">Logout</button>
                </nav>
            </aside>

            <main className="content-area">
                <header className="top-bar">
                    <h2>Academic Overview</h2>
                    <div className="status-pill">{student.performance}</div>
                </header>

                <div className="info-grid">
                    <section className="card">
                        <h4>Personal Details</h4>
                        <p><strong>DOB:</strong> {student.dateOfBirth}</p>
                        <p><strong>Email:</strong> {student.email}</p>
                        <p><strong>Mobile:</strong> {student.mobileNumber}</p>
                        <p><strong>Address:</strong> {student.address}</p>
                    </section>

                    <section className="card">
                        <h4>Academic Details</h4>
                        <p><strong>Department:</strong> {student.department}</p>
                        <p><strong>Year/Section:</strong> {student.year} - {student.section}</p>
                        <p><strong>Mentor:</strong> {student.mentor ? student.mentor.name : "Not Assigned"}</p>
                    </section>

                    <section className="card">
                        <h4>Guardian Information</h4>
                        <p><strong>Father's Name:</strong> {student.fatherName || "Not Provided"}</p>
                        <p><strong>Father's Mobile:</strong> {student.fatherMobileNumber || "N/A"}</p>
                    </section>

                </div>
            </main>
        </div>
    );
};

export default StudentDashboard;