/**
 * Central route table. Every dashboard and management route is wrapped
 * in ProtectedRoute with the role(s) permitted to access it.
 */

import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import StudentDashboard from "../pages/student/StudentDashboard";
import TrackRequests from "../pages/student/TrackRequests";
import OfficerDashboard from "../pages/officer/OfficerDashboard";
import AdminDashboard from "../pages/admin/AdminDashboard";
import ManageUsers from "../pages/admin/ManageUsers";
import ManageRequests from "../pages/admin/ManageRequests";
import ProtectedRoute from "../components/layout/ProtectedRoute";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Student and Staff share the same dashboard */}
      <Route
        path="/student/dashboard"
        element={
          <ProtectedRoute allowedRoles={["STUDENT", "STAFF"]}>
            <StudentDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/requests"
        element={
          <ProtectedRoute allowedRoles={["STUDENT", "STAFF"]}>
            <TrackRequests />
          </ProtectedRoute>
        }
      />

      {/* Staff routes - redirect to student routes since they share the same UI */}
      <Route
        path="/staff/dashboard"
        element={
          <ProtectedRoute allowedRoles={["STAFF"]}>
            <StudentDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/staff/requests"
        element={
          <ProtectedRoute allowedRoles={["STAFF"]}>
            <TrackRequests />
          </ProtectedRoute>
        }
      />

      {/* Maintenance Officer Routes */}
      <Route
        path="/officer/dashboard"
        element={
          <ProtectedRoute allowedRoles={["MAINTENANCE_OFFICER"]}>
            <OfficerDashboard />
          </ProtectedRoute>
        }
      />

      {/* Admin Routes */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute allowedRoles={["ADMIN"]}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/users"
        element={
          <ProtectedRoute allowedRoles={["ADMIN"]}>
            <ManageUsers />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/requests"
        element={
          <ProtectedRoute allowedRoles={["ADMIN"]}>
            <ManageRequests />
          </ProtectedRoute>
        }
      />

      {/* Fallback route */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}