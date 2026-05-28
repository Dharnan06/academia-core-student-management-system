import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import '../styles/StudentProfile.css';

const ViewStudentProfile = () => {
    const { state } = useLocation();
    const navigate = useNavigate();
    const student = state?.student;

    if (!student) return <div className="error">No Student Data Found</div>;

    return (
        <div className="profile-page-container">
            <button className="back-btn" onClick={() => navigate(-1)}>← Back to Search</button>

            <div className="main-profile-card">
                <div className="profile-sidebar">
                    <img
                        src={`http://localhost:8080${student.photoPath}`}
                        alt="Student"
                        onError={(e) => e.target.src = 'https://via.placeholder.com/150'}
                    />
                    <h2>{student.name}</h2>
                    <span className="dept-badge">{student.department}</span>
                </div>

                <div className="profile-details">
                    <section>
                        <h3>Academic Information</h3>
                        <div className="detail-grid">
                            <p><strong>Register No:</strong> {student.registerNumber}</p>
                            <p><strong>Year:</strong> {student.year}</p>
                            <p><strong>Section:</strong> {student.section}</p>
                            <p><strong>Performance:</strong> <span className={`perf ${student.performance}`}>{student.performance}</span></p>
                        </div>
                    </section>

                    <section>
                        <h3>Personal Details</h3>
                        <div className="detail-grid">
                            <p><strong>Email:</strong> {student.email}</p>
                            <p><strong>Mobile:</strong> {student.mobileNumber}</p>
                            <p><strong>DOB:</strong> {student.dateOfBirth}</p>
                            <p><strong>Address:</strong> {student.address}</p>
                        </div>
                    </section>

                    <section>
                        <h3>Guardian Information</h3>
                        <div className="detail-grid">
                            <p><strong>Father's Name:</strong> {student.fatherName}</p>
                            <p><strong>Father's Mobile:</strong> {student.fatherMobileNumber}</p>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default ViewStudentProfile;