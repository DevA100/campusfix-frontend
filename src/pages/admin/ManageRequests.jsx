// /**
//  * Administrator page for viewing all requests, filtering, exporting
//  * to CSV, and assigning unassigned requests to a maintenance officer.
//  */

// import { useEffect, useState } from "react";
// import Navbar from "../../components/layout/Navbar";
// import Pagination from "../../components/common/Pagination";
// import Alert from "../../components/common/Alert";
// import { fetchRequests, fetchUsers, assignRequest } from "../../api/requestService";
// import axiosClient from "../../api/axiosClient";

// export default function ManageRequests() {
//   const [items, setItems] = useState([]);
//   const [total, setTotal] = useState(0);
//   const [page, setPage] = useState(1);
//   const [statusFilter, setStatusFilter] = useState("");
//   const [officers, setOfficers] = useState([]);
//   const [message, setMessage] = useState("");
//   const [error, setError] = useState("");
//   const pageSize = 10;

//   function loadRequests() {
//     fetchRequests({ statusFilter, page, pageSize }).then((data) => {
//       setItems(data.items);
//       setTotal(data.total);
//     });
//   }

//   useEffect(() => {
//     loadRequests();
//     fetchUsers().then((users) => setOfficers(users.filter((u) => u.role.name === "MAINTENANCE_OFFICER")));
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [statusFilter, page]);

//   async function handleAssign(requestId, officerId) {
//     if (!officerId) return;
//     setError("");
//     setMessage("");
//     try {
//       await assignRequest(requestId, Number(officerId), "Assigned via admin console");
//       setMessage(`Request #${requestId} assigned.`);
//       loadRequests();
//     } catch (err) {
//       setError(err.response?.data?.detail || "Could not assign request.");
//     }
//   }

//   function handleExport() {
//     axiosClient
//       .get("/reports/export.csv", { responseType: "blob" })
//       .then((response) => {
//         const url = window.URL.createObjectURL(new Blob([response.data]));
//         const link = document.createElement("a");
//         link.href = url;
//         link.setAttribute("download", "service_requests_export.csv");
//         document.body.appendChild(link);
//         link.click();
//         link.remove();
//       });
//   }

//   return (
//     <div className="page">
//       <Navbar />
//       <main className="page-content">
//         <div className="page-header">
//           <h1>Manage Requests</h1>
//           <button onClick={handleExport}>Export CSV</button>
//         </div>

//         <Alert type="error" message={error} />
//         <Alert type="success" message={message} />

//         <select
//           value={statusFilter}
//           onChange={(e) => {
//             setPage(1);
//             setStatusFilter(e.target.value);
//           }}
//         >
//           <option value="">All statuses</option>
//           <option value="PENDING">Pending</option>
//           <option value="ASSIGNED">Assigned</option>
//           <option value="IN_PROGRESS">In progress</option>
//           <option value="RESOLVED">Resolved</option>
//           <option value="CLOSED">Closed</option>
//         </select>

//         <table className="data-table">
//           <thead>
//             <tr>
//               <th>ID</th>
//               <th>Title</th>
//               <th>Submitted By</th>
//               <th>Status</th>
//               <th>Assign Officer</th>
//             </tr>
//           </thead>
//           <tbody>
//             {items.map((item) => (
//               <tr key={item.id}>
//                 <td>#{item.id}</td>
//                 <td>{item.title}</td>
//                 <td>{item.submitted_by.full_name}</td>
//                 <td>
//                   <span className={`status-badge status-${item.status.toLowerCase()}`}>{item.status}</span>
//                 </td>
//                 <td>
//                   {item.status === "PENDING" ? (
//                     <select defaultValue="" onChange={(e) => handleAssign(item.id, e.target.value)}>
//                       <option value="" disabled>
//                         Select officer
//                       </option>
//                       {officers.map((officer) => (
//                         <option key={officer.id} value={officer.id}>
//                           {officer.full_name}
//                         </option>
//                       ))}
//                     </select>
//                   ) : (
//                     "-"
//                   )}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>

//         <Pagination page={page} pageSize={pageSize} total={total} onPageChange={setPage} />
//       </main>
//     </div>
//   );
// }





/**
 * Administrator page for viewing all requests, filtering, exporting
 * to CSV, and assigning unassigned requests to a maintenance officer.
 */

import { useEffect, useState } from "react";
import {
  Box,
  Container,
  Paper,
  Typography,
  TextField,
  InputAdornment,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Button,
  MenuItem,
  Pagination as MuiPagination,
  Stack,
  CircularProgress,
  alpha,
  Grid,
  IconButton,
  FormControl,
  InputLabel,
  Select,
  Snackbar,
  Alert as MuiAlert,
} from "@mui/material";
import {
  Search as SearchIcon,
  Refresh as RefreshIcon,
  Download as DownloadIcon,
  Assignment as AssignmentIcon,
  CheckCircle as CheckCircleIcon,
  Pending as PendingIcon,
  AccessTime as AccessTimeIcon,
  Cancel as CancelIcon,
  Person as PersonIcon,
} from "@mui/icons-material";
import Navbar from "../../components/layout/Navbar";
import { fetchRequests, fetchUsers, assignRequest } from "../../api/requestService";
import axiosClient from "../../api/axiosClient";

const STATUS_COLORS = {
  'PENDING': 'warning',
  'ASSIGNED': 'info',
  'IN_PROGRESS': 'info',
  'RESOLVED': 'success',
  'CLOSED': 'success',
  'CANCELLED': 'error'
};

const STATUS_ICONS = {
  'PENDING': <PendingIcon fontSize="small" />,
  'ASSIGNED': <AccessTimeIcon fontSize="small" />,
  'IN_PROGRESS': <AccessTimeIcon fontSize="small" />,
  'RESOLVED': <CheckCircleIcon fontSize="small" />,
  'CLOSED': <CheckCircleIcon fontSize="small" />,
  'CANCELLED': <CancelIcon fontSize="small" />
};

const STATUS_OPTIONS = [
  { value: '', label: 'All Statuses' },
  { value: 'PENDING', label: 'Pending' },
  { value: 'ASSIGNED', label: 'Assigned' },
  { value: 'IN_PROGRESS', label: 'In Progress' },
  { value: 'RESOLVED', label: 'Resolved' },
  { value: 'CLOSED', label: 'Closed' },
  { value: 'CANCELLED', label: 'Cancelled' }
];

export default function ManageRequests() {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState("");
  const [officers, setOfficers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [assigning, setAssigning] = useState(null);
  const pageSize = 10;
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const loadRequests = async () => {
    setLoading(true);
    try {
      const data = await fetchRequests({ statusFilter, page, pageSize });
      
      // Fetch assignments for each request
      const itemsWithAssignments = await Promise.all(
        (data.items || []).map(async (item) => {
          try {
            const assignmentResponse = await axiosClient.get(`/assignments/request/${item.id}`);
            const assignment = assignmentResponse.data;
            
            return {
              ...item,
              assignment: assignment || null,
              officer: assignment?.officer || null
            };
          } catch {
            return {
              ...item,
              assignment: null,
              officer: null
            };
          }
        })
      );
      
      setItems(itemsWithAssignments || []);
      setTotal(data.total || 0);
    } catch (err) {
      console.error("Error loading requests:", err);
      setSnackbar({
        open: true,
        message: 'Failed to load requests',
        severity: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequests();
    fetchUsers()
      .then((users) => setOfficers(users.filter((u) => u.role.name === "MAINTENANCE_OFFICER")))
      .catch(() => setOfficers([]));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter, page]);

  const handleAssign = async (requestId, officerId) => {
    if (!officerId) return;
    
    setAssigning(requestId);
    
    try {
      await assignRequest(requestId, Number(officerId), "Assigned via admin console");
      setSnackbar({
        open: true,
        message: `Request #${requestId} assigned successfully!`,
        severity: 'success'
      });
      loadRequests();
    } catch (err) {
      const errorMsg = err.response?.data?.detail || "Could not assign request.";
      setSnackbar({
        open: true,
        message: errorMsg,
        severity: 'error'
      });
    } finally {
      setAssigning(null);
    }
  };

  const handleExport = () => {
    axiosClient
      .get("/reports/export.csv", { responseType: "blob" })
      .then((response) => {
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", `service_requests_export_${new Date().toISOString().split('T')[0]}.csv`);
        document.body.appendChild(link);
        link.click();
        link.remove();
        setSnackbar({
          open: true,
          message: 'Export completed successfully!',
          severity: 'success'
        });
      })
      .catch(() => {
        setSnackbar({
          open: true,
          message: 'Failed to export data',
          severity: 'error'
        });
      });
  };

  const handleRefresh = () => {
    loadRequests();
  };

  const handleStatusChange = (e) => {
    setPage(1);
    setStatusFilter(e.target.value);
  };

  const handlePageChange = (event, value) => {
    setPage(value);
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const getStatusChip = (status) => {
    const color = STATUS_COLORS[status] || 'default';
    const icon = STATUS_ICONS[status] || null;
    return (
      <Chip 
        label={status?.replace('_', ' ')} 
        color={color}
        size="small"
        icon={icon}
        sx={{ fontWeight: 500 }}
      />
    );
  };

  const pendingCount = items.filter(item => item.status === 'PENDING').length;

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
                  mb: 0.5
                }}
              >
                Manage Requests
              </Typography>
              <Typography variant="body2" color="text.secondary">
                View, filter, and assign service requests to maintenance officers
              </Typography>
            </Box>
            <Stack direction="row" spacing={2}>
              <Button 
                variant="outlined" 
                startIcon={<DownloadIcon />}
                onClick={handleExport}
                sx={{ 
                  borderRadius: 2,
                  borderColor: '#4caf50',
                  color: '#4caf50',
                  '&:hover': {
                    borderColor: '#388e3c',
                    bgcolor: alpha('#4caf50', 0.04)
                  }
                }}
              >
                Export CSV
              </Button>
              <Button 
                variant="outlined" 
                startIcon={<RefreshIcon />}
                onClick={handleRefresh}
                sx={{ 
                  borderRadius: 2,
                  borderColor: '#667eea',
                  color: '#667eea',
                  '&:hover': {
                    borderColor: '#764ba2',
                    bgcolor: alpha('#667eea', 0.04)
                  }
                }}
              >
                Refresh
              </Button>
            </Stack>
          </Box>
        </Box>

        {/* Pending Requests Alert */}
        {pendingCount > 0 && (
          <Paper 
            elevation={0} 
            sx={{ 
              p: 2, 
              mb: 3, 
              borderRadius: 2,
              border: `1px solid ${alpha('#ff9800', 0.3)}`,
              bgcolor: alpha('#ff9800', 0.05),
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 2
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <PendingIcon sx={{ color: '#ff9800' }} />
              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                {pendingCount} pending request{pendingCount > 1 ? 's' : ''} need assignment
              </Typography>
            </Box>
            <Button 
              size="small"
              variant="contained"
              onClick={() => setStatusFilter('PENDING')}
              sx={{
                bgcolor: '#ff9800',
                '&:hover': {
                  bgcolor: '#f57c00'
                }
              }}
            >
              View & Assign
            </Button>
          </Paper>
        )}

        {/* Filters */}
        <Paper 
          elevation={0} 
          sx={{ 
            p: 3, 
            borderRadius: 3,
            border: `1px solid ${alpha('#667eea', 0.1)}`,
            bgcolor: 'white',
            mb: 3
          }}
        >
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={8}>
              <FormControl fullWidth size="small">
                <InputLabel>Filter by Status</InputLabel>
                <Select
                  value={statusFilter}
                  onChange={handleStatusChange}
                  label="Filter by Status"
                  sx={{
                    borderRadius: 2,
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#667eea',
                    },
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#667eea',
                    }
                  }}
                >
                  {STATUS_OPTIONS.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                <Typography variant="body2" color="text.secondary">
                  Total: <strong>{total}</strong> requests
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Paper>

        {/* Table */}
        <Paper 
          elevation={0} 
          sx={{ 
            borderRadius: 3,
            border: `1px solid ${alpha('#667eea', 0.1)}`,
            bgcolor: 'white',
            overflow: 'hidden'
          }}
        >
          <TableContainer sx={{ overflowX: 'auto' }}>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: alpha('#667eea', 0.04) }}>
                  <TableCell sx={{ fontWeight: 600, color: 'text.secondary' }}>ID</TableCell>
                  <TableCell sx={{ fontWeight: 600, color: 'text.secondary' }}>Title</TableCell>
                  <TableCell sx={{ fontWeight: 600, color: 'text.secondary' }}>Submitted By</TableCell>
                  <TableCell sx={{ fontWeight: 600, color: 'text.secondary' }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: 600, color: 'text.secondary', minWidth: 220 }}>Assigned To</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={5} sx={{ textAlign: 'center', py: 8 }}>
                      <CircularProgress sx={{ color: '#667eea' }} />
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                        Loading requests...
                      </Typography>
                    </TableCell>
                  </TableRow>
                ) : items.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} sx={{ textAlign: 'center', py: 8 }}>
                      <AssignmentIcon sx={{ fontSize: 48, color: 'text.secondary', opacity: 0.3, mb: 2 }} />
                      <Typography variant="h6" color="text.secondary" gutterBottom>
                        No requests found
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        No service requests available
                      </Typography>
                    </TableCell>
                  </TableRow>
                ) : (
                  items.map((item) => {
                    const hasOfficer = item.assignment && item.assignment.officer;
                    const officerName = hasOfficer ? item.assignment.officer.full_name : null;
                    
                    return (
                      <TableRow 
                        key={item.id}
                        sx={{ 
                          '&:hover': {
                            bgcolor: alpha('#667eea', 0.02)
                          },
                          transition: 'background-color 0.2s',
                          ...(item.status === 'PENDING' && {
                            bgcolor: alpha('#ff9800', 0.03),
                          })
                        }}
                      >
                        <TableCell sx={{ fontWeight: 600, color: '#667eea' }}>
                          #{item.id}
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" sx={{ fontWeight: 500 }}>
                            {item.title}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2">
                            {item.submitted_by?.full_name || 'Unknown'}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          {getStatusChip(item.status)}
                        </TableCell>
                        <TableCell>
                          {hasOfficer ? (
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <PersonIcon sx={{ color: '#4caf50', fontSize: 16 }} />
                              <Typography variant="body2" sx={{ fontWeight: 500, color: '#4caf50' }}>
                                {officerName}
                              </Typography>
                            </Box>
                          ) : (
                            <FormControl fullWidth size="small">
                              <InputLabel>Assign Officer</InputLabel>
                              <Select
                                defaultValue=""
                                onChange={(e) => handleAssign(item.id, e.target.value)}
                                label="Assign Officer"
                                disabled={assigning === item.id || officers.length === 0}
                                sx={{
                                  borderRadius: 2,
                                  '&:hover .MuiOutlinedInput-notchedOutline': {
                                    borderColor: '#667eea',
                                  }
                                }}
                              >
                                <MenuItem value="" disabled>
                                  {officers.length === 0 ? 'No officers available' : 'Select officer'}
                                </MenuItem>
                                {officers.map((officer) => (
                                  <MenuItem key={officer.id} value={officer.id}>
                                    {officer.full_name}
                                  </MenuItem>
                                ))}
                              </Select>
                            </FormControl>
                          )}
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </TableContainer>

          {/* Pagination */}
          {!loading && items.length > 0 && (
            <Box sx={{ 
              p: 3, 
              display: 'flex', 
              justifyContent: 'space-between',
              alignItems: 'center',
              borderTop: `1px solid ${alpha('#667eea', 0.08)}`,
              flexWrap: 'wrap',
              gap: 2
            }}>
              <Typography variant="body2" color="text.secondary">
                Showing {(page - 1) * pageSize + 1} to {Math.min(page * pageSize, total)} of {total} requests
              </Typography>
              <MuiPagination 
                count={Math.ceil(total / pageSize)} 
                page={page}
                onChange={handlePageChange}
                color="primary"
                shape="rounded"
                siblingCount={1}
                sx={{
                  '& .MuiPaginationItem-root': {
                    borderRadius: 2,
                    '&.Mui-selected': {
                      background: 'linear-gradient(135deg, #667eea, #764ba2)',
                      color: 'white',
                      '&:hover': {
                        background: 'linear-gradient(135deg, #5a6fd6, #6a4292)',
                      }
                    }
                  }
                }}
              />
            </Box>
          )}
        </Paper>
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
          sx={{ 
            borderRadius: 2, 
            boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
            minWidth: '300px'
          }}
        >
          {snackbar.message}
        </MuiAlert>
      </Snackbar>
    </Box>
  );
}