import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; // 1. ADD THIS IMPORT
import '../styles/SearchPage.css';

const SearchStudent = () => {
    const [regNum, setRegNum] = useState('');
    const [student, setStudent] = useState(null);
    const navigate = useNavigate(); // 2. ADD THIS LINE HERE

    const handleSearch = async () => {
        try {
            const response = await axios.get(`http://localhost:8080/admin/findStudent/${regNum}`);
            if (response.data) {
                // Now navigate will work!
                navigate('/admin/view-student-profile', { state: { student: response.data } });
            } else {
                alert("Student Not Found");
                setStudent(null);
            }
        } catch (error) {
            alert("Error fetching student details");
        }
    };

    return (
        <div className="search-container">
            <div className="search-box">
                <h2>Search Student</h2>
                <div className="input-group">
                    <input
                        type="text"
                        placeholder="Enter 12-Digit Register Number"
                        value={regNum}
                        onChange={(e) => setRegNum(e.target.value)}
                    />
                    <button onClick={handleSearch}>Search</button>
                </div>
            </div>
            {/* You can remove the {student && ...} block below if you want
                the result to only show on the new page! */}
        </div>
    );
};

export default SearchStudent;