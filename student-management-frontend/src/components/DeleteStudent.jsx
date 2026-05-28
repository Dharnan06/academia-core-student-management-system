import React, { useState } from 'react';
import axios from 'axios';

const DeleteStudent = () => {
    const [regNum, setRegNum] = useState('');

    const handleDelete = async () => {
        if (window.confirm(`Are you sure you want to delete student ${regNum}?`)) {
            try {
                await axios.delete(`http://localhost:8080/admin/deleteStudent/${regNum}`);
                alert("Student record removed successfully.");
                setRegNum('');
            } catch (error) {
                alert("Could not delete student. Check if the Register Number is correct.");
            }
        }
    };

    return (
        <div className="search-container">
            <div className="search-box" style={{ borderTop: '5px solid #e74c3c' }}>
                <h2>Remove Student</h2>
                <p style={{color: '#7f8c8d', marginBottom: '20px'}}>This action cannot be undone.</p>
                <div className="input-group">
                    <input type="text" placeholder="Enter Register Number" value={regNum} onChange={(e) => setRegNum(e.target.value)} />
                    <button onClick={handleDelete} style={{ background: '#e74c3c', color: 'white' }}>Delete</button>
                </div>
            </div>
        </div>
    );
};

export default DeleteStudent;