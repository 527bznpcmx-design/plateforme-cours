import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Login from "./pages/Login";

import ProfessorDashboard from "./pages/ProfessorDashboard";
import UploadCourse from "./pages/UploadCourse";
import MyCourses from "./pages/MyCourses";

import StudentDashboard from "./pages/StudentDashboard";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />

        {/* Partie Professeur */}
        <Route path="/prof/dashboard" element={<ProfessorDashboard />} />
        <Route path="/prof/upload" element={<UploadCourse />} />
        <Route path="/prof/courses" element={<MyCourses />} />

        {/* Partie Étudiant */}
        <Route path="/student/dashboard" element={<StudentDashboard />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;

