/**
 * Login page. On success, redirects to the dashboard matching the
 * authenticated user's role.
 */

import { useState, useEffect } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Alert from "../../components/common/Alert";
import Logo from "../../components/common/Logo";
import {
  Box,
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  InputAdornment,
  IconButton,
  CircularProgress,
  Divider,
} from "@mui/material";
import { Visibility, VisibilityOff, Email, Lock } from "@mui/icons-material";

const DASHBOARD_BY_ROLE = {
  STUDENT: "/student/dashboard",
  STAFF: "/student/dashboard", // Staff goes to student dashboard
  MAINTENANCE_OFFICER: "/officer/dashboard",
  ADMIN: "/admin/dashboard",
};

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.state?.message) {
      setSuccess(location.state.message);
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  const handleTogglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");
    setSubmitting(true);
    
    try {
      const user = await login(email, password);
      console.log("Login successful:", user);
      
      const dashboardPath = DASHBOARD_BY_ROLE[user.role?.name] || "/dashboard";
      navigate(dashboardPath);
    } catch (err) {
      console.error("Login error:", err);
      
      const errorMessage = 
        err.message || 
        err.response?.data?.detail || 
        err.response?.data?.message ||
        "Login failed. Please check your credentials.";
      
      setError(errorMessage);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "#f5f7fa",
        py: 4,
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={3}
          sx={{
            p: { xs: 3, sm: 5 },
            borderRadius: 3,
            background: "#ffffff",
          }}
        >
          <Box textAlign="center" mb={4}>
            <Box sx={{ mb: 3 }}>
              <Logo size="lg" color="gradient" />
            </Box>
            <Typography variant="body2" color="text.secondary">
              Sign in to continue to CampusFix
            </Typography>
          </Box>

          {success && <Alert type="success" message={success} />}
          {error && <Alert type="error" message={error} />}

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              autoFocus
              margin="normal"
              variant="outlined"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Email sx={{ color: "#667eea" }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  "&:hover fieldset": {
                    borderColor: "#667eea",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#667eea",
                  },
                },
              }}
            />

            {/* CUSTOM PASSWORD FIELD - WORKS IN ALL BROWSERS */}
            <Box sx={{ mt: 2, position: 'relative' }}>
              <TextField
                fullWidth
                label="Password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
                variant="outlined"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                    paddingRight: "56px !important",
                    "&:hover fieldset": {
                      borderColor: "#667eea",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#667eea",
                    },
                  },
                }}
              />
              <div
                onClick={handleTogglePassword}
                style={{
                  position: 'absolute',
                  right: 14,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  cursor: 'pointer',
                  color: '#667eea',
                  zIndex: 10,
                  fontSize: '24px',
                  lineHeight: 1,
                  userSelect: 'none',
                  padding: '8px',
                  borderRadius: '50%',
                  transition: 'background-color 0.2s',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(102, 126, 234, 0.08)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                {showPassword ? '🙈' : '👁️'}
              </div>
            </Box>

            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={submitting}
              sx={{
                mt: 3,
                mb: 2,
                py: 1.5,
                borderRadius: 2,
                textTransform: "none",
                fontSize: "1rem",
                fontWeight: "600",
                background: "linear-gradient(135deg, #667eea, #764ba2)",
                boxShadow: "0 4px 16px rgba(102, 126, 234, 0.3)",
                "&:hover": {
                  background: "linear-gradient(135deg, #5a6fd6, #6a4292)",
                  boxShadow: "0 6px 24px rgba(102, 126, 234, 0.4)",
                },
                "&:disabled": {
                  background: "#b0b0b0",
                  boxShadow: "none",
                },
              }}
            >
              {submitting ? <CircularProgress size={24} color="inherit" /> : "Sign In"}
            </Button>

            <Divider sx={{ my: 2.5 }}>
              <Typography variant="caption" color="text.secondary">
                OR
              </Typography>
            </Divider>

            <Box textAlign="center">
              <Typography variant="body2" color="text.secondary">
                Don't have an account?{" "}
                <Link
                  to="/register"
                  style={{
                    color: "#667eea",
                    textDecoration: "none",
                    fontWeight: 600,
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => (e.target.style.color = "#764ba2")}
                  onMouseLeave={(e) => (e.target.style.color = "#667eea")}
                >
                  Create one now
                </Link>
              </Typography>
            </Box>
          </form>
        </Paper>
      </Container>
    </Box>
  );
}