import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../styles/AddTeacher.css';

const AddTeacher = () => {
    const navigate = useNavigate();
    const [teacherPhoto, setTeacherPhoto] = useState(null);
    const [teacherData, setTeacherData] = useState({
        name: '',
        email: '',
        mobileNumber: '',
        dateOfBirth: '',
        employeeId: '',
        qualification: 'BE',
        department: 'CSE',
        sectionsHandled: [], // This will store ["A", "B"] etc.
        dateOfJoining: '',
        specialization: '',
        experience: 0,
        role: 'TEACHER',
        address: ''
    });

    // Available sections based on your backend Enum
    const availableSections = ["A", "B", "C", "D", "E", "F"];

    const handleChange = (e) => {
        const { name, value } = e.target;
        // Trim whitespace from employeeId to avoid regex failure
        const cleanValue = name === 'employeeId' ? value.trim() : value;
        setTeacherData({ ...teacherData, [name]: cleanValue });
    };

    // Handling checkboxes for Sections Handled
    const handleCheckboxChange = (e) => {
        const { value, checked } = e.target;
        let updatedSections = [...teacherData.sectionsHandled];

        if (checked) {
            updatedSections.push(value);
        } else {
            updatedSections = updatedSections.filter((section) => section !== value);
        }

        setTeacherData({ ...teacherData, sectionsHandled: updatedSections });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData();

        // Ensure experience is sent as a proper Integer for the backend
        const finalData = {
            ...teacherData,
            experience: parseInt(teacherData.experience) || 0
        };

        // Wrap JSON in a Blob to satisfy @RequestPart content-type
        formData.append("teacher", new Blob([JSON.stringify(finalData)], { type: "application/json" }));

        if (teacherPhoto) {
            formData.append("image", teacherPhoto);
        }

        try {
            // Ensure Spring Security permits this path or use an auth token if required
            await axios.post('http://localhost:8080/admin/addTeacher', formData);
            alert("Teacher Registered Successfully!");
            navigate('/admin/dashboard');
        } catch (err) {
            console.error("Full Error Object:", err.response?.data);
            // Provide specific feedback if the backend sends a validation message
            const serverMsg = err.response?.data?.message || "Check ID length or Enum values";
            alert("Registration Failed: " + serverMsg);
        }
    };

    return (
        <div className="at-container">
            <div className="at-card">
                <h2>Register New Teacher</h2>
                <form onSubmit={handleSubmit} className="at-form">

                    {/* Basic Information */}
                    <div className="at-group">
                        <label>Full Name</label>
                        <input className="at-input" name="name" placeholder="Full Name" onChange={handleChange} required />
                    </div>
                    <div className="at-group">
                        <label>Email Address</label>
                        <input className="at-input" name="email" type="email" placeholder="email@example.com" onChange={handleChange} required />
                    </div>
                    <div className="at-group">
                        <label>Employee ID (12 Digits)</label>
                        <input className="at-input" name="employeeId" placeholder="e.g. 211422104100" onChange={handleChange} required maxLength="12" />
                    </div>
                    <div className="at-group">
                        <label>Mobile Number</label>
                        <input className="at-input" name="mobileNumber" placeholder="10 Digits" onChange={handleChange} required />
                    </div>

                    {/* Dates */}
                    <div className="at-group">
                        <label>Date of Birth</label>
                        <input className="at-input" name="dateOfBirth" type="date" onChange={handleChange} required />
                    </div>
                    <div className="at-group">
                        <label>Date of Joining</label>
                        <input className="at-input" name="dateOfJoining" type="date" onChange={handleChange} />
                    </div>

                    {/* Academic Details - Values match backend Enums */}
                    <div className="at-group">
                        <label>Qualification</label>
                        <select className="at-input" name="qualification" onChange={handleChange}>
                            <option value="BE">B.E</option>
                            <option value="ME">M.E</option>
                            <option value="PhD">Ph.D</option>
                        </select>
                    </div>
                    <div className="at-group">
                        <label>Department</label>
                        <select className="at-input" name="department" onChange={handleChange}>
                            <option value="CSE">CSE</option>
                            <option value="ECE">ECE</option>
                            <option value="EEE">EEE</option>
                        </select>
                    </div>

                    <div className="at-group">
                        <label>Specialization</label>
                        <input className="at-input" name="specialization" placeholder="e.g. Java, AI" onChange={handleChange} />
                    </div>
                    <div className="at-group">
                        <label>Years of Experience</label>
                        <input className="at-input" name="experience" type="number" placeholder="0" onChange={handleChange} />
                    </div>

                    <select className="at-input" name="role" onChange={handleChange}>
                        <option value="TEACHER">Teaching Staff</option>
                        <option value="HOD">HOD</option>
                    </select>

                    {/* Sections Handled Checklist */}
                    <div className="at-group at-full-width">
                        <label>Sections Handled</label>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginTop: '10px', padding: '10px', background: '#f8f9fa', borderRadius: '8px' }}>
                            {availableSections.map((section) => (
                                <div key={section} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <input
                                        type="checkbox"
                                        value={section}
                                        checked={teacherData.sectionsHandled.includes(section)}
                                        onChange={handleCheckboxChange}
                                        style={{ width: '18px', height: '18px' }}
                                    />
                                    <span>Section {section}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="at-group at-full-width">
                        <label>Residential Address</label>
                        <textarea className="at-input" name="address" placeholder="Enter Full Address" onChange={handleChange} />
                    </div>

                    <div className="at-upload-box">
                        <label>Upload Profile Photo</label>
                        <input type="file" onChange={(e) => setTeacherPhoto(e.target.files[0])} required />
                    </div>

                    <button type="submit" className="at-submit-btn">Register Teacher</button>
                </form>
            </div>
        </div>
    );
};

export default AddTeacher;