import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Pages
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/AdminDashboard';
import AddStudent from './pages/AddStudent';
import AddTeacher from './pages/AddTeacher';
import StudentManagement from './components/StudentManagement';
import TeacherManagement from './components/TeacherManagement';
// Components
import SearchStudent from './components/SearchStudent';
import SearchTeacher from './components/SearchTeacher'; // Make sure this file exists!
import UpdateStudent from './components/UpdateStudent';
import ViewStudentProfile from './components/ViewStudentProfile';
import DeleteStudent from './components/DeleteStudent';
import DeleteTeacher from './components/DeleteTeacher';
import StudentLogin from './components/StudentLogin';
import StudentDashboard from './components/StudentDashboard'; // Add this line!
import ViewTeacherProfile from './components/ViewTeacherProfile';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/add-student" element={<AddStudent />} />
        <Route path="/admin/add-teacher" element={<AddTeacher />} />
        <Route path="/admin/search-student" element={<SearchStudent />} />
        <Route path="/admin/search-teacher" element={<SearchTeacher />} />
        <Route path="/admin/students" element={<StudentManagement />} />
        <Route path="/admin/teachers" element={<TeacherManagement />} />
        <Route path="/admin/update-student" element={<UpdateStudent />} />
        <Route path="/admin/delete-student" element={<DeleteStudent />} />
        <Route path="/admin/view-student-profile" element={<ViewStudentProfile />} />
        <Route path="/admin/delete-teacher" element={<DeleteTeacher />} />
        <Route path="/view-teacher-profile" element={<ViewTeacherProfile />} />
        <Route path="/student-login" element={<StudentLogin />} />
        <Route path="/student/dashboard" element={<StudentDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;