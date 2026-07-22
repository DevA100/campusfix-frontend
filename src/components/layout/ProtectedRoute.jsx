/**
 * Route guard with professional loading state.
 */

import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Box, CircularProgress, Typography } from "@mui/material";

const DASHBOARD_BY_ROLE = {
  STUDENT: "/student/dashboard",
  STAFF: "/student/dashboard", // Staff goes to student dashboard
  MAINTENANCE_OFFICER: "/officer/dashboard",
  ADMIN: "/admin/dashboard",
};

export default function ProtectedRoute({ children, allowedRoles }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
          flexDirection: "column",
          gap: 2,
          bgcolor: "#f5f7fa"
        }}
      >
        <CircularProgress sx={{ color: "#667eea" }} />
        <Typography variant="body2" color="text.secondary">
          Loading your session...
        </Typography>
      </Box>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Check if user has required role
  if (allowedRoles && !allowedRoles.includes(user.role?.name)) {
    const redirectPath = DASHBOARD_BY_ROLE[user.role?.name] || "/login";
    return <Navigate to={redirectPath} replace />;
  }

  return children;
}