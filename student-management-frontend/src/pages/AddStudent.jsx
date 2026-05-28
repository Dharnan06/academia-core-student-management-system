import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../styles/AddStudent.css';

const AddStudent = () => {
    const navigate = useNavigate();
    const [selectedFile, setSelectedFile] = useState(null); // Fix 1: Added file state
    const [student, setStudent] = useState({
        name: '', email: '', gender: 'MALE', fatherName: '',
        fatherMobileNumber: '', address: '', performance: 'GOOD',
        dateOfBirth: '', registerNumber: '', department: 'CSE',
        section: 'A', year: 'FIRST', mobileNumber: ''
    });

    const handleChange = (e) => {
        setStudent({ ...student, [e.target.name]: e.target.value });
    };

    // Fix 2: Added file change handler
    const handleFileChange = (e) => {
        setSelectedFile(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Fix 3: Proper FormData construction
        const formData = new FormData();
        formData.append("student", new Blob([JSON.stringify(student)], {
            type: "application/json"
        }));

        if (selectedFile) {
            formData.append("image", selectedFile);
        } else {
            alert("Please select a photo");
            return;
        }

        try {
            // Fix 4: Send formData, NOT student object
            await axios.post('http://localhost:8080/admin/addStudent', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            alert("Student added successfully!");
            navigate('/admin');
        } catch (error) {
            alert("Error: " + (error.response?.data || "Server Error"));
        }
    };

    return (
            <div className="form-container">
                <h2 className="form-title">Register New Student</h2>

                <form onSubmit={handleSubmit} className="form-grid">

                    {/* --- Personal Section --- */}
                    <div className="form-group">
                        <label>Full Name</label>
                        <input name="name" placeholder="Enter Name" onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label>Date of Birth</label>
                        <input name="dateOfBirth" type="date" onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label>Email Address</label>
                        <input name="email" type="email" placeholder="email@example.com" onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label>Gender</label>
                        <select name="gender" onChange={handleChange}>
                            <option value="MALE">MALE</option>
                            <option value="FEMALE">FEMALE</option>
                            <option value="OTHERS">OTHERS</option>
                        </select>
                    </div>
                    {/* Add this inside the form-grid */}
                    <div className="form-group full-width">
                        <label>Student Photo</label>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleFileChange}
                            className="file-input"
                            required
                        />
                    </div>

                    {/* --- Academic Section --- */}
                    <div className="form-group">
                        <label>Register Number (12 Digits)</label>
                        <input name="registerNumber" placeholder="e.g. 123456789012" onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label>Department</label>
                        <select name="department" onChange={handleChange}>
                            <option value="CSE">CSE</option>
                            <option value="ECE">ECE</option>
                            <option value="IT">IT</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Year</label>
                        <select name="year" onChange={handleChange}>
                            <option value="FIRST">1st Year</option>
                            <option value="SECOND">2nd Year</option>
                            <option value="THIRD">3rd Year</option>
                            <option value="FOURTH">4th Year</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Section</label>
                        <select name="section" onChange={handleChange}>
                            <option value="A">Section A</option>
                            <option value="B">Section B</option>
                            <option value="C">Section C</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Mobile Number</label>
                        <input name="mobileNumber" placeholder="10 digits" onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label>Performance Rating</label>
                        <select name="performance" onChange={handleChange}>
                            <option value="EXCELLENT">EXCELLENT</option>
                            <option value="GOOD">GOOD</option>
                            <option value="AVERAGE">AVERAGE</option>
                            <option value="POOR">POOR</option>
                        </select>
                    </div>

                    {/* --- Family/Contact --- */}
                    <div className="form-group">
                        <label>Father's Name</label>
                        <input name="fatherName" placeholder="Father's Name" onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label>Father's Mobile</label>
                        <input name="fatherMobileNumber" placeholder="10 digits" onChange={handleChange} required />
                    </div>

                    <div className="form-group full-width">
                        <label>Permanent Address</label>
                        <input name="address" placeholder="House No, Street, City" onChange={handleChange} required />
                    </div>

                    <button type="submit" className="submit-btn full-width">
                        Register Student
                    </button>
                </form>
            </div>
        );
    };

export default AddStudent;