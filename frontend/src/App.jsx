import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { MainLayout, DashboardLayout } from './components/Layout';

// Lazy load pages for better performance
import Landing from './pages/Landing';
import Login from './pages/Login';
import StudentDashboard from './pages/StudentDashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import ManageStudents from './pages/ManageStudents';
import ParentDashboard from './pages/ParentDashboard';
import AdminDashboard from './pages/AdminDashboard';
import AdminStudents from './pages/AdminStudents';
import AdminUsers from './pages/AdminUsers';

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          {/* Main public routes */}
          <Route element={<MainLayout />}>
            <Route path="/" element={<Landing />} />
            <Route path="/login/student" element={<Login role="student" />} />
            <Route path="/login/teacher" element={<Login role="teacher" />} />
            <Route path="/login/parent" element={<Login role="parent" />} />
            <Route path="/login/admin" element={<Login role="admin" />} />
          </Route>

          {/* Student Dashboard */}
          <Route element={<DashboardLayout role="student" />}>
            <Route path="/student/dashboard" element={<StudentDashboard />} />
          </Route>

          {/* Teacher Dashboard */}
          <Route element={<DashboardLayout role="teacher" />}>
            <Route path="/teacher/dashboard" element={<TeacherDashboard />} />
            <Route path="/teacher/manage-students" element={<ManageStudents />} />
          </Route>

          {/* Parent Dashboard */}
          <Route element={<DashboardLayout role="parent" />}>
            <Route path="/parent/dashboard" element={<ParentDashboard />} />
          </Route>

          {/* Admin Dashboard */}
          <Route element={<DashboardLayout role="admin" />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/students" element={<AdminStudents />} />
            <Route path="/admin/users" element={<AdminUsers />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
