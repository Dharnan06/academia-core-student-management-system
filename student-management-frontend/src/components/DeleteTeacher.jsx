import React, { useState } from 'react';
import axios from 'axios';
import '../styles/SearchPage.css';

const DeleteTeacher = () => {
    const [empId, setEmpId] = useState('');

    const handleDelete = async () => {
        if (!empId) return alert("Please enter an Employee ID");

        if (window.confirm(`Permanently delete Teacher with ID: ${empId}?`)) {
            try {
                // Ensure this matches your @DeleteMapping("/deleteTeacher/{employeeId}")
                await axios.delete(`http://localhost:8080/admin/deleteTeacher/${empId}`);
                alert("Teacher record deleted successfully.");
                setEmpId('');
            } catch (error) {
                alert("Error: " + (error.response?.data || "Could not find teacher."));
            }
        }
    };

    return (
        <div className="search-container">
            <div className="search-box" style={{ borderTop: '5px solid #e74c3c' }}>
                <h2>Remove Faculty</h2>
                <p style={{color: '#7f8c8d', marginBottom: '20px'}}>Warning: This will remove the teacher and their associations.</p>
                <div className="input-group">
                    <input
                        type="text"
                        placeholder="Enter Employee ID"
                        value={empId}
                        onChange={(e) => setEmpId(e.target.value)}
                    />
                    <button onClick={handleDelete} style={{ background: '#e74c3c', color: 'white' }}>
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DeleteTeacher;