/**
 * Student/Staff dashboard: submit a new request and view a summary
 * of recently submitted requests.
 */

import { useState, useEffect } from "react";
import { 
  Box, 
  Container, 
  Grid, 
  Paper, 
  Typography, 
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  alpha,
  CircularProgress
} from "@mui/material";
import { 
  AddCircle as AddCircleIcon,
  Assignment as AssignmentIcon, 
  CheckCircle as CheckCircleIcon, 
  Pending as PendingIcon,
  Cancel as CancelIcon,
  AccessTime as AccessTimeIcon
} from "@mui/icons-material";
import Navbar from "../../components/layout/Navbar";
import ServiceRequestForm from "../../components/forms/ServiceRequestForm";
import { Link as RouterLink } from "react-router-dom";
import { fetchRequests } from "../../api/requestService";

export default function StudentDashboard() {
  const [lastSubmitted, setLastSubmitted] = useState(null);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    completed: 0
  });
  const [recentRequests, setRecentRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRequests({ page: 1, pageSize: 5 })
      .then((data) => {
        const items = data.items || [];
        setRecentRequests(items);
        const total = items.length;
        const pending = items.filter(r => r.status === 'PENDING').length;
        const inProgress = items.filter(r => r.status === 'IN_PROGRESS').length;
        const completed = items.filter(r => r.status === 'COMPLETED').length;
        setStats({ total, pending, inProgress, completed });
      })
      .catch(() => {
        setRecentRequests([]);
      })
      .finally(() => setLoading(false));
  }, []);

  const getStatusColor = (status) => {
    switch(status?.toLowerCase()) {
      case 'completed': return 'success';
      case 'in_progress': return 'warning';
      case 'pending': return 'info';
      case 'cancelled': return 'error';
      default: return 'default';
    }
  };

  const getStatusIcon = (status) => {
    switch(status?.toLowerCase()) {
      case 'completed': return <CheckCircleIcon fontSize="small" />;
      case 'in_progress': return <AccessTimeIcon fontSize="small" />;
      case 'pending': return <PendingIcon fontSize="small" />;
      case 'cancelled': return <CancelIcon fontSize="small" />;
      default: return null;
    }
  };

  const StatCard = ({ title, value, icon, color }) => (
    <Card sx={{ 
      height: '100%',
      background: `linear-gradient(135deg, ${alpha(color, 0.1)}, ${alpha(color, 0.05)})`,
      border: `1px solid ${alpha(color, 0.2)}`,
      transition: 'transform 0.2s, box-shadow 0.2s',
      '&:hover': {
        transform: 'translateY(-4px)',
        boxShadow: `0 8px 24px ${alpha(color, 0.15)}`,
      }
    }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box>
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500 }}>
              {title}
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 700, color, mt: 1 }}>
              {value}
            </Typography>
          </Box>
          <Box sx={{ 
            p: 1.5, 
            borderRadius: '50%', 
            bgcolor: alpha(color, 0.1),
            color: color
          }}>
            {icon}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f5f7fa' }}>
      <Navbar />
      <Container maxWidth="xl" sx={{ pt: 4, pb: 8 }}>
        {/* Header Section */}
        <Box sx={{ mb: 4 }}>
          <Typography 
            variant="h4" 
            sx={{ 
              fontWeight: 700,
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              mb: 1
            }}
          >
            Welcome Back!
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Submit new maintenance requests and track their progress
          </Typography>
        </Box>

        {/* Stats Section */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard 
              title="Total Requests" 
              value={stats.total} 
              icon={<AssignmentIcon sx={{ fontSize: 28 }} />}
              color="#667eea"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard 
              title="Pending" 
              value={stats.pending} 
              icon={<PendingIcon sx={{ fontSize: 28 }} />}
              color="#ff9800"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard 
              title="In Progress" 
              value={stats.inProgress} 
              icon={<AccessTimeIcon sx={{ fontSize: 28 }} />}
              color="#2196f3"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard 
              title="Completed" 
              value={stats.completed} 
              icon={<CheckCircleIcon sx={{ fontSize: 28 }} />}
              color="#4caf50"
            />
          </Grid>
        </Grid>

        {/* Main Content Grid */}
        <Grid container spacing={4}>
          {/* Submit Request Form */}
          <Grid item xs={12} lg={7}>
            <Paper 
              elevation={0} 
              sx={{ 
                p: 3, 
                borderRadius: 3,
                border: `1px solid ${alpha('#667eea', 0.1)}`,
                bgcolor: 'white'
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <AddCircleIcon sx={{ color: '#667eea', mr: 1.5 }} />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Submit New Request
                </Typography>
              </Box>
              <Divider sx={{ mb: 3 }} />
              <ServiceRequestForm onSubmitted={setLastSubmitted} />
              {lastSubmitted && (
                <Box sx={{ 
                  mt: 3, 
                  p: 2, 
                  bgcolor: alpha('#4caf50', 0.08),
                  borderRadius: 2,
                  border: `1px solid ${alpha('#4caf50', 0.2)}`
                }}>
                  <Typography variant="body2" color="success.main">
                    ✅ Request submitted successfully! Reference #{lastSubmitted.id}
                  </Typography>
                  <Button 
                    component={RouterLink} 
                    to="/student/requests"
                    size="small"
                    sx={{ mt: 1 }}
                  >
                    View all requests →
                  </Button>
                </Box>
              )}
            </Paper>
          </Grid>

          {/* Recent Requests */}
          <Grid item xs={12} lg={5}>
            <Paper 
              elevation={0} 
              sx={{ 
                p: 3, 
                borderRadius: 3,
                border: `1px solid ${alpha('#667eea', 0.1)}`,
                bgcolor: 'white',
                height: '100%'
              }}
            >
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Recent Requests
                </Typography>
                <Button 
                  component={RouterLink} 
                  to="/student/requests"
                  size="small"
                  sx={{ color: '#667eea' }}
                >
                  View All
                </Button>
              </Box>
              <Divider sx={{ mb: 2 }} />
              
              {loading ? (
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <CircularProgress size={30} sx={{ color: '#667eea' }} />
                </Box>
              ) : recentRequests.length === 0 ? (
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <Typography color="text.secondary" gutterBottom>
                    No requests yet
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Submit your first request above!
                  </Typography>
                </Box>
              ) : (
                <Box sx={{ maxHeight: 400, overflow: 'auto' }}>
                  {recentRequests.map((request) => (
                    <Box 
                      key={request.id} 
                      sx={{ 
                        p: 2, 
                        mb: 1.5, 
                        borderRadius: 2,
                        bgcolor: alpha('#667eea', 0.03),
                        border: `1px solid ${alpha('#667eea', 0.06)}`,
                        '&:hover': {
                          bgcolor: alpha('#667eea', 0.06),
                        }
                      }}
                    >
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <Box sx={{ flex: 1 }}>
                          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                            {request.title}
                          </Typography>
                          <Typography variant="caption" color="text.secondary" display="block">
                            #{request.id} • {new Date(request.created_at).toLocaleDateString()}
                          </Typography>
                        </Box>
                        <Chip 
                          label={request.status}
                          size="small"
                          color={getStatusColor(request.status)}
                          icon={getStatusIcon(request.status)}
                          sx={{ ml: 1 }}
                        />
                      </Box>
                    </Box>
                  ))}
                </Box>
              )}
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}