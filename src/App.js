import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import ProtectedRoute from "./Components/ProtectedRoute";
import Home from "./Pages/Home";
import Legal from "./Pages/Legal";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import ForgotPassword from "./Pages/ForgotPassword";
import NotFound from "./Pages/NotFound";
import Appointment from "./Pages/Appointment";
import DoctorDetail from "./Pages/DoctorDetail";
import DoctorsList from "./Pages/DoctorsList";
import AboutPage from "./Pages/About";
import ContactPage from "./Pages/Contact";
import ServiceDetail from "./Pages/ServiceDetail";
import Services from "./Pages/Services";
import News from "./Pages/News";
import NewsArticle from "./Pages/NewsArticle";
import Achievements from "./Pages/Achievements";
import Specialties from "./Pages/Specialties";
import SpecialtyDetail from "./Pages/SpecialtyDetail";
import EditProfile from "./Pages/EditProfile";
import UserProfile from "./Pages/UserProfile";
import DoctorProfile from "./Pages/DoctorProfile";
import PatientExamination from "./Pages/PatientExamination";
import DoctorSettings from "./Pages/DoctorSettings";

function App() {
  return (
    <div className="App">
      <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/legal" element={<Legal />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/services" element={<Services />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/tin-tuc" element={<News />} />
          <Route path="/tin-tuc/:slug" element={<NewsArticle />} />
          <Route path="/specialties" element={<Specialties />} />
          <Route path="/specialty/:slug" element={<SpecialtyDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/doctor/:slug" element={<DoctorDetail />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/doctors" element={<DoctorsList />} />
          
          {/* Protected Routes */}
          <Route path="/appointment" element={
            <ProtectedRoute>
              <Appointment />
            </ProtectedRoute>
          } />
          <Route path="/edit-profile" element={
            <ProtectedRoute>
              <EditProfile />
            </ProtectedRoute>
          } />
          <Route path="/profile" element={
            <ProtectedRoute requiredRole="patient">
              <UserProfile />
            </ProtectedRoute>
          } />
          <Route path="/doctor-profile" element={
            <ProtectedRoute requiredRole="doctor">
              <DoctorProfile />
            </ProtectedRoute>
          } />
          <Route path="/doctor-settings" element={
            <ProtectedRoute requiredRole="doctor">
              <DoctorSettings />
            </ProtectedRoute>
          } />
          <Route path="/patient-examination/:patientId" element={
            <ProtectedRoute requiredRole="doctor">
              <PatientExamination />
            </ProtectedRoute>
          } />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
