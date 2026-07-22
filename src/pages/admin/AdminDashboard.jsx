// /**
//  * Administrator dashboard: summary counters pulled from the reports
//  * endpoint, plus links to user and request management.
//  */

// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import Navbar from "../../components/layout/Navbar";
// import { fetchSummaryReport } from "../../api/requestService";

// export default function AdminDashboard() {
//   const [summary, setSummary] = useState(null);

//   useEffect(() => {
//     fetchSummaryReport().then(setSummary);
//   }, []);

//   return (
//     <div className="page">
//       <Navbar />
//       <main className="page-content">
//         <h1>Administration Overview</h1>

//         {summary && (
//           <div className="summary-grid">
//             <div className="summary-card">
//               <span className="summary-value">{summary.total}</span>
//               <span className="summary-label">Total Requests</span>
//             </div>
//             {Object.entries(summary.by_status).map(([status, count]) => (
//               <div className="summary-card" key={status}>
//                 <span className="summary-value">{count}</span>
//                 <span className="summary-label">{status.replace("_", " ")}</span>
//               </div>
//             ))}
//           </div>
//         )}

//         <div className="admin-links">
//           <Link to="/admin/requests" className="button-link">
//             Manage Requests
//           </Link>
//           <Link to="/admin/users" className="button-link">
//             Manage Users
//           </Link>
//         </div>
//       </main>
//     </div>
//   );
// }



/**
 * Administrator dashboard: summary counters with professional UI
 */

import { useEffect, useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
  Button,
  Card,
  CardContent,
  alpha,
  CircularProgress,
  Divider,
  Snackbar,
  Alert as MuiAlert
} from "@mui/material";
import {
  People as PeopleIcon,
  Assignment as AssignmentIcon,
  CheckCircle as CheckCircleIcon,
  Pending as PendingIcon,
  AccessTime as AccessTimeIcon,
  Cancel as CancelIcon,
  Download as DownloadIcon
} from "@mui/icons-material";
import Navbar from "../../components/layout/Navbar";
import { fetchSummaryReport } from "../../api/requestService";
import axiosClient from "../../api/axiosClient";

export default function AdminDashboard() {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  useEffect(() => {
    fetchSummaryReport()
      .then(setSummary)
      .catch(() => setSummary(null))
      .finally(() => setLoading(false));
  }, []);

  const handleExportReport = () => {
    setExporting(true);
    axiosClient
      .get("/reports/export.csv", { responseType: "blob" })
      .then((response) => {
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", `service_requests_report_${new Date().toISOString().split('T')[0]}.csv`);
        document.body.appendChild(link);
        link.click();
        link.remove();
        setSnackbar({
          open: true,
          message: 'Report exported successfully!',
          severity: 'success'
        });
      })
      .catch(() => {
        setSnackbar({
          open: true,
          message: 'Failed to export report. Please try again.',
          severity: 'error'
        });
      })
      .finally(() => setExporting(false));
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const getStatusIcon = (status) => {
    switch(status?.toLowerCase()) {
      case 'pending': return <PendingIcon sx={{ fontSize: 28 }} />;
      case 'assigned': return <AccessTimeIcon sx={{ fontSize: 28 }} />;
      case 'in_progress': return <AccessTimeIcon sx={{ fontSize: 28 }} />;
      case 'resolved': return <CheckCircleIcon sx={{ fontSize: 28 }} />;
      case 'closed': return <CheckCircleIcon sx={{ fontSize: 28 }} />;
      case 'cancelled': return <CancelIcon sx={{ fontSize: 28 }} />;
      default: return <AssignmentIcon sx={{ fontSize: 28 }} />;
    }
  };

  const getStatusColor = (status) => {
    switch(status?.toLowerCase()) {
      case 'pending': return '#ff9800';
      case 'assigned': return '#2196f3';
      case 'in_progress': return '#2196f3';
      case 'resolved': return '#4caf50';
      case 'closed': return '#4caf50';
      case 'cancelled': return '#f44336';
      default: return '#667eea';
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

  if (loading) {
    return (
      <Box sx={{ minHeight: '100vh', bgcolor: '#f5f7fa' }}>
        <Navbar />
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
          <CircularProgress sx={{ color: '#667eea' }} />
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f5f7fa' }}>
      <Navbar />
      <Container maxWidth="xl" sx={{ pt: 4, pb: 8 }}>
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
            <Box>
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
                Administration Overview
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Manage users, requests, and export reports
              </Typography>
            </Box>
            <Button 
              variant="contained"
              startIcon={<DownloadIcon />}
              onClick={handleExportReport}
              disabled={exporting}
              sx={{
                background: 'linear-gradient(135deg, #4caf50, #388e3c)',
                borderRadius: 2,
                px: 3,
                py: 1.5,
                textTransform: 'none',
                fontWeight: 600,
                '&:hover': {
                  background: 'linear-gradient(135deg, #388e3c, #2e7d32)',
                }
              }}
            >
              {exporting ? <CircularProgress size={24} sx={{ color: 'white' }} /> : 'Export Report'}
            </Button>
          </Box>
        </Box>

        {/* Stats Grid */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard 
              title="Total Requests" 
              value={summary?.total || 0} 
              icon={<AssignmentIcon sx={{ fontSize: 28 }} />}
              color="#667eea"
            />
          </Grid>
          {summary?.by_status && Object.entries(summary.by_status).map(([status, count]) => (
            <Grid item xs={12} sm={6} md={3} key={status}>
              <StatCard 
                title={status.replace('_', ' ')} 
                value={count} 
                icon={getStatusIcon(status)}
                color={getStatusColor(status)}
              />
            </Grid>
          ))}
        </Grid>

        {/* Admin Links - Same as original functionality */}
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 3, color: 'text.primary' }}>
          Quick Actions
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card sx={{ 
              height: '100%',
              cursor: 'pointer',
              transition: 'transform 0.2s, box-shadow 0.2s',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: '0 8px 24px rgba(102, 126, 234, 0.15)',
              }
            }}>
              <CardContent sx={{ textAlign: 'center', py: 4 }}>
                <Box sx={{ 
                  display: 'inline-flex',
                  p: 2,
                  borderRadius: '50%',
                  bgcolor: alpha('#667eea', 0.1),
                  color: '#667eea',
                  mb: 2
                }}>
                  <AssignmentIcon sx={{ fontSize: 40 }} />
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                  Manage Requests
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  View, filter, and assign service requests to officers
                </Typography>
                <Button 
                  component={RouterLink} 
                  to="/admin/requests"
                  variant="contained"
                  sx={{
                    background: 'linear-gradient(135deg, #667eea, #764ba2)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #5a6fd6, #6a4292)',
                    }
                  }}
                >
                  Manage Requests
                </Button>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card sx={{ 
              height: '100%',
              cursor: 'pointer',
              transition: 'transform 0.2s, box-shadow 0.2s',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: '0 8px 24px rgba(76, 175, 80, 0.15)',
              }
            }}>
              <CardContent sx={{ textAlign: 'center', py: 4 }}>
                <Box sx={{ 
                  display: 'inline-flex',
                  p: 2,
                  borderRadius: '50%',
                  bgcolor: alpha('#4caf50', 0.1),
                  color: '#4caf50',
                  mb: 2
                }}>
                  <PeopleIcon sx={{ fontSize: 40 }} />
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                  Manage Users
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  View and manage all registered users and their roles
                </Typography>
                <Button 
                  component={RouterLink} 
                  to="/admin/users"
                  variant="contained"
                  sx={{
                    background: 'linear-gradient(135deg, #4caf50, #388e3c)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #388e3c, #2e7d32)',
                    }
                  }}
                >
                  Manage Users
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Pending Requests Alert - Shows only when there are pending requests */}
        {summary?.by_status?.PENDING > 0 && (
          <Box sx={{ mt: 4 }}>
            <Paper 
              elevation={0} 
              sx={{ 
                p: 3, 
                borderRadius: 3,
                border: `1px solid ${alpha('#ff9800', 0.3)}`,
                bgcolor: alpha('#ff9800', 0.05)
              }}
            >
              <Grid container spacing={2} alignItems="center">
                <Grid item xs={12} md={8}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <PendingIcon sx={{ color: '#ff9800', fontSize: 32 }} />
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 600, color: '#ff9800' }}>
                        {summary?.by_status?.PENDING} Pending Request{summary?.by_status?.PENDING > 1 ? 's' : ''}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        These requests need to be assigned to a maintenance officer
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
                <Grid item xs={12} md={4} sx={{ textAlign: { xs: 'left', md: 'right' } }}>
                  <Button
                    component={RouterLink}
                    to="/admin/requests"
                    variant="contained"
                    startIcon={<AssignmentIcon />}
                    sx={{
                      background: 'linear-gradient(135deg, #ff9800, #f57c00)',
                      borderRadius: 2,
                      '&:hover': {
                        background: 'linear-gradient(135deg, #f57c00, #e65100)',
                      }
                    }}
                  >
                    Assign Now
                  </Button>
                </Grid>
              </Grid>
            </Paper>
          </Box>
        )}

        {/* Export Report Section */}
        <Box sx={{ mt: 4 }}>
          <Paper 
            elevation={0} 
            sx={{ 
              p: 3, 
              borderRadius: 3,
              border: `1px solid ${alpha('#667eea', 0.1)}`,
              bgcolor: 'white'
            }}
          >
            <Grid container spacing={3} alignItems="center">
              <Grid item xs={12} md={8}>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                  Export Reports
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Download a comprehensive CSV report of all service requests including status, priority, and assignment details.
                </Typography>
              </Grid>
              <Grid item xs={12} md={4} sx={{ textAlign: { xs: 'left', md: 'right' } }}>
                <Button
                  variant="outlined"
                  startIcon={<DownloadIcon />}
                  onClick={handleExportReport}
                  disabled={exporting}
                  sx={{
                    borderRadius: 2,
                    borderColor: '#4caf50',
                    color: '#4caf50',
                    px: 4,
                    py: 1.5,
                    '&:hover': {
                      borderColor: '#388e3c',
                      bgcolor: alpha('#4caf50', 0.04)
                    }
                  }}
                >
                  {exporting ? <CircularProgress size={24} /> : 'Download CSV'}
                </Button>
              </Grid>
            </Grid>
          </Paper>
        </Box>
      </Container>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <MuiAlert 
          onClose={handleCloseSnackbar} 
          severity={snackbar.severity}
          sx={{ borderRadius: 2, boxShadow: '0 8px 24px rgba(0,0,0,0.15)' }}
        >
          {snackbar.message}
        </MuiAlert>
      </Snackbar>
    </Box>
  );
}