import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; // 1. MUST IMPORT THIS
import '../styles/SearchPage.css';

const SearchTeacher = () => {
    const [empId, setEmpId] = useState('');
    const navigate = useNavigate(); // 2. MUST INITIALIZE THIS

    const handleSearch = async () => {
        try {
            // 1. Use empId (not regNum) and findTeacher (not findStudent)
            const response = await axios.get(`http://localhost:8080/admin/findTeacher/${empId}`);

            if (response.data) {
                // 2. Navigate to the TEACHER profile, not the student one
                navigate('/admin/view-teacher-profile', { state: { teacher: response.data } });
            } else {
                alert("Teacher Not Found");
            }
        } catch (error) {
            console.error("Search Error:", error);
            alert("Error fetching teacher details. Make sure the ID is correct.");
        }
    };

    return (
        <div className="search-container">
            <div className="search-box">
                <h2>Search Faculty</h2>
                <div className="input-group">
                    <input
                        type="text"
                        placeholder="Enter Employee ID"
                        value={empId}
                        onChange={(e) => setEmpId(e.target.value)}
                    />
                    <button onClick={handleSearch}>Search</button>
                </div>
            </div>
            {/* Note: The "card" below is no longer needed if you are moving to a new page! */}
        </div>
    );
};

export default SearchTeacher;