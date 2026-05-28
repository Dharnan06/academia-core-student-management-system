import React from 'react';
import { useNavigate } from 'react-router-dom'; // 1. Import the hook
import '../styles/AdminDashboard.css';

const AdminDashboard = () => {
    const navigate = useNavigate(); // 2. Initialize the hook

    return (
            <div className="dashboard-container">
                {/* Sidebar Navigation */}
                <aside className="sidebar">
                    <h2>SMS Admin</h2>
                    <nav className="sidebar-nav">
                        <button className="nav-item" onClick={() => navigate('/admin')}>Dashboard Home</button>
                        <button className="nav-item" onClick={() => navigate('/admin/students')}>Students</button>
                        <button className="nav-item" onClick={() => navigate('/admin/teachers')}>Teachers</button>
                        <button className="nav-item">Settings</button>

                        <button className="nav-item logout-btn" onClick={() => navigate('/')}>
                            Logout
                        </button>
                    </nav>
                </aside>

                {/* Main Content */}
                <main className="main-content">
                    <header className="dashboard-header">
                        <div>
                            <h1 style={{margin: 0}}>Command Center</h1>
                            <p style={{margin: 5, color: '#666'}}>Welcome back, <strong>Dharnan</strong></p>
                        </div>
                    </header>

                    <div className="dashboard-grid">
                        {/* Teacher Section */}
                        <div className="action-card" style={{borderColor: '#9b59b6'}}>
                            <h3>Faculty Management</h3>
                            <p>Register new professors, manage departments, and update faculty credentials.</p>
                            <button className="admin-btn" onClick={() => navigate('/admin/add-teacher')}>
                                Add New Teacher
                            </button>
                        </div>

                        {/* Student Section */}
                        <div className="action-card" style={{borderColor: '#2ecc71'}}>
                            <h3>Student Enrollment</h3>
                            <p>Onboard new students, assign register numbers, and set up academic profiles.</p>
                            <button className="admin-btn" style={{backgroundColor: '#2ecc71'}} onClick={() => navigate('/admin/add-student')}>
                                Add New Student
                            </button>
                        </div>

                        {/* Quick Stats or Assignments */}
                        <div className="action-card" style={{borderColor: '#e67e22'}}>
                            <h3>Academic Operations</h3>
                            <p>Assign mentors to students and manage section-wise distribution.</p>
                            <button className="admin-btn" style={{backgroundColor: '#e67e22'}} onClick={() => navigate('/admin/assign-mentor')}>
                                Assign Mentor
                            </button>
                        </div>
                    </div>
                </main>
            </div>
        );
    };

export default AdminDashboard;