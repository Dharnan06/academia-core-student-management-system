import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import '../styles/TeacherDashboard.css';

const ViewTeacherProfile = () => {
    const { state } = useLocation();
    const navigate = useNavigate();
    const teacher = state?.teacher;

    if (!teacher) return <div className="error-screen">Session Expired. Please Login Again.</div>;

    const handleLogout = () => {
        localStorage.clear();
        navigate('/');
    };

    return (
        <div className="dashboard-wrapper">
            <aside className="sidebar">
                <div className="sidebar-brand">
                    <h3>FACULTY PORTAL</h3>
                </div>

                <nav className="nav-menu">
                    <div className="nav-item active">👤 My Profile</div>
                    <div className="nav-item" onClick={() => navigate('/mark-attendance')}>📅 Mark Attendance</div>
                    <div className="nav-item" onClick={() => navigate('/my-mentees')}>👨‍🎓 My Mentees</div>
                    <button onClick={handleLogout} className="logout-btn">Logout</button>
                </nav>
            </aside>

            <main className="main-content">
                <header className="content-header">
                    <h1>Welcome back, {teacher.name}</h1>
                    <span className="date-badge">{new Date().toLocaleDateString()}</span>
                </header>

                <div className="profile-card-main">
                    <div className="profile-header-info">
                        <img
                            src={`http://localhost:8080${teacher.photoPath}`}
                            alt="Teacher"
                            onError={(e) => e.target.src = 'https://via.placeholder.com/150'}
                        />
                        <div className="name-details">
                            <h2>{teacher.name}</h2>
                            <p className="role-subtext">{teacher.department} | {teacher.role}</p>
                            <p className="emp-id">ID: {teacher.employeeId}</p>
                        </div>
                    </div>

                    <div className="info-grid">
                        <div className="info-section">
                            <h4>🎓 Professional Info</h4>
                            <p><strong>Qualification:</strong> {teacher.qualification}</p>
                            <p><strong>Specialization:</strong> {teacher.specialization}</p>
                            <p><strong>Experience:</strong> {teacher.experience} Years</p>
                        </div>
                        <div className="info-section">
                            <h4>📞 Contact Details</h4>
                            <p><strong>Email:</strong> {teacher.email}</p>
                            <p><strong>Mobile:</strong> {teacher.mobileNumber}</p>
                            <p><strong>Address:</strong> {teacher.address}</p>
                        </div>
                        <div className="info-section full-span">
                            <h4>📚 Assigned Sections</h4>
                            <div className="section-pills-container">
                                {teacher.sectionsHandled?.map((section, index) => (
                                    <span key={index} className="section-pill">{section}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default ViewTeacherProfile;