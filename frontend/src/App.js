import React from "react";
import { CssBaseline, ThemeProvider } from "@mui/material";
import theme from "./theme";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { useSelector } from "react-redux";
import AdminDashboard from "./pages/admin/AdminDashboard";
import StudentDashboard from "./pages/student/StudentDashboard";
import TeacherDashboard from "./pages/teacher/TeacherDashboard";
import LoginPage from "./pages/LoginPage";
import AdminRegisterPage from "./pages/admin/AdminRegisterPage";

const App = () => {
  const { currentRole } = useSelector((state) => state.user);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        {currentRole === null ? (
          <Routes>
            <Route path="/" element={<LoginPage />} />
            <Route path="/register-school" element={<AdminRegisterPage />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        ) : currentRole === "Admin" ? (
          <AdminDashboard />
        ) : currentRole === "Student" ? (
          <StudentDashboard />
        ) : currentRole === "Teacher" ? (
          <TeacherDashboard />
        ) : null}
      </Router>
    </ThemeProvider>
  );
};

export default App;
