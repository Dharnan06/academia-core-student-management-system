import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/ManagementHub.css';

const TeacherManagement = () => {
    const navigate = useNavigate();

    // Removed the "Update Teacher" option to match your requirement
    const actions = [
        { title: 'Search Teacher', path: '/admin/search-teacher', icon: '🔍', color: '#3498db' },
        { title: 'Add New Teacher', path: '/admin/add-teacher', icon: '➕', color: '#2ecc71' },
        { title: 'Delete Teacher', path: '/admin/delete-teacher', icon: '🗑️', color: '#e74c3c' }
    ];

    return (
        <div className="hub-container">
            <h2 className="hub-title">Faculty Administration</h2>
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
                        <p>Manage faculty records and department assignments.</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TeacherManagement;