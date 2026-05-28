import React, { useState } from 'react';
import axios from 'axios';
import '../styles/AddStudent.css';

const UpdateStudent = () => {
    const [regNum, setRegNum] = useState('');
    const [isEditing, setIsEditing] = useState(false);
    const [student, setStudent] = useState({
        name: '', email: '', mobileNumber: '', address: '',
        fatherName: '', fatherMobileNumber: '', performance: '', dateOfBirth: ''
    });

    const handleFetch = async () => {
        try {
            const response = await axios.get(`http://localhost:8080/admin/findStudent/${regNum}`);
            if (response.data) {
                setStudent(response.data);
                setIsEditing(true);
            }
        } catch (error) {
            alert("Student not found! Please check the Register Number.");
        }
    };

    const handleChange = (e) => {
        setStudent({ ...student, [e.target.name]: e.target.value });
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            // This calls your @PutMapping endpoint
            await axios.put(`http://localhost:8080/admin/updateStudent/${regNum}`, student);
            alert("Student updated successfully!");
            setIsEditing(false);
            setRegNum('');
        } catch (error) {
            alert("Update failed: " + (error.response?.data || "Server Error"));
        }
    };

    return (
        <div className="form-container">
            {!isEditing ? (
                <div className="search-box">
                    <h2>Update Student Profile</h2>
                    <div className="input-group">
                        <input type="text" placeholder="Enter 12-Digit Reg No" value={regNum} onChange={(e) => setRegNum(e.target.value)} />
                        <button onClick={handleFetch} className="admin-btn">Fetch Data</button>
                    </div>
                </div>
            ) : (
                <form onSubmit={handleUpdate} className="form-grid">
                    <h3>Editing: {student.name}</h3>

                    <div className="form-group">
                        <label>Full Name</label>
                        <input name="name" value={student.name} onChange={handleChange} />
                    </div>

                    <div className="form-group">
                        <label>Email ID</label>
                        <input name="email" value={student.email} onChange={handleChange} />
                    </div>

                    <div className="form-group">
                        <label>Mobile Number</label>
                        <input name="mobileNumber" value={student.mobileNumber} onChange={handleChange} />
                    </div>

                    <div className="form-group">
                        <label>Date of Birth</label>
                        <input type="date" name="dateOfBirth" value={student.dateOfBirth} onChange={handleChange} />
                    </div>

                    <div className="form-group">
                        <label>Father's Name</label>
                        <input name="fatherName" value={student.fatherName} onChange={handleChange} />
                    </div>

                    <div className="form-group">
                        <label>Father's Mobile</label>
                        <input name="fatherMobileNumber" value={student.fatherMobileNumber} onChange={handleChange} />
                    </div>

                    <div className="form-group">
                        <label>Performance</label>
                        <select name="performance" value={student.performance} onChange={handleChange}>
                            <option value="EXCELLENT">Excellent</option>
                            <option value="GOOD">Good</option>
                            <option value="AVERAGE">Average</option>
                            <option value="POOR">Poor</option>
                        </select>
                    </div>

                    <div className="form-group full-width">
                        <label>Address</label>
                        <textarea name="address" value={student.address} onChange={handleChange}></textarea>
                    </div>

                    <button type="submit" className="submit-btn full-width">Update Student</button>
                    <button type="button" onClick={() => setIsEditing(false)} className="logout-btn full-width" style={{marginTop: '10px'}}>Cancel</button>
                </form>
            )}
        </div>
    );
};

export default UpdateStudent;