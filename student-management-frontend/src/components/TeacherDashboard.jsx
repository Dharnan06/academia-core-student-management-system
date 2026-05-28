import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../styles/TeacherDashboard.css';

const TeacherDashboard = () => {
    const [students, setStudents] = useState([]);
    const teacherId = localStorage.getItem('userId'); // Ensure you save this during login

    useEffect(() => {
        const loadMentees = async () => {
            try {
                // Hits TeacherController -> StudentService -> StudentRepository.findByMentorId
                const response = await axios.get(`http://localhost:8080/teacher/${teacherId}/students`);
                setStudents(response.data);
            } catch (err) {
                console.error("Error loading students", err);
            }
        };
        if (teacherId) loadMentees();
    }, [teacherId]);

    return (
        <div className="teacher-portal">
            <header className="portal-header">
                <h2>Faculty Mentorship Portal</h2>
                <p>Managing {students.length} assigned students</p>
            </header>

            <div className="mentee-grid">
                {students.map(s => (
                    <div key={s.id} className="mentee-card">
                        <div className="card-header">
                            <h4>{s.name}</h4>
                            <span className="dept-tag">{s.department}</span>
                        </div>
                        <div className="card-body">
                            <p><strong>Reg No:</strong> {s.registerNumber}</p>
                            <p><strong>Attendance:</strong> {s.attendancePercentage}%</p>
                            <div className="progress-bar">
                                <div
                                    className="progress-fill"
                                    style={{ width: `${s.attendancePercentage}%` }}
                                ></div>
                            </div>
                        </div>
                        <button className="view-btn">View Performance</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TeacherDashboard;