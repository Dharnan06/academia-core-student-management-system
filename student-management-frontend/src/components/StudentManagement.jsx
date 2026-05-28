import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/ManagementHub.css';

const StudentManagement = () => {
    const navigate = useNavigate();

    const actions = [
        { title: 'Search Student', path: '/admin/search-student', icon: '🔍', color: '#3498db' },
        { title: 'Add New Student', path: '/admin/add-student', icon: '➕', color: '#2ecc71' },
        { title: 'Update Student', path: '/admin/update-student', icon: '📝', color: '#f1c40f' },
        { title: 'Delete Student', path: '/admin/delete-student', icon: '🗑️', color: '#e74c3c' }
    ];

    return (
        <div className="hub-container">
            <h2 className="hub-title">Student Administration</h2>
            <div className="hub-grid">
                {actions.map((action, index) => (
                    <div
                        key={index}
                        className="hub-card"
                        style={{ borderTop: `5px solid ${action.color}` }}
                        onClick={() => navigate(action.path)}
                    >
                        <span className="hub-icon">{action.icon}</span>
                        <h3>{action.title}</h3>
                        <p>Manage student records and data.</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default StudentManagement;