/**
 * Request tracking page for students/staff: lists their own requests
 * with status, search, and pagination.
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
  IconButton,
  Button,
  MenuItem,
  Pagination as MuiPagination,
  Stack,
  CircularProgress,
  alpha,
  Grid
} from "@mui/material";
import { 
  Search as SearchIcon, 
  Refresh as RefreshIcon, 
  FilterList as FilterListIcon,
  Assignment as AssignmentIcon,
  CheckCircle as CheckCircleIcon,
  Pending as PendingIcon,
  AccessTime as AccessTimeIcon,
  Cancel as CancelIcon
} from "@mui/icons-material";
import Navbar from "../../components/layout/Navbar";
import { fetchRequests } from "../../api/requestService";

const STATUS_COLORS = {
  'PENDING': 'warning',
  'IN_PROGRESS': 'info',
  'COMPLETED': 'success',
  'CANCELLED': 'error'
};

const STATUS_ICONS = {
  'PENDING': <PendingIcon fontSize="small" />,
  'IN_PROGRESS': <AccessTimeIcon fontSize="small" />,
  'COMPLETED': <CheckCircleIcon fontSize="small" />,
  'CANCELLED': <CancelIcon fontSize="small" />
};

const STATUS_OPTIONS = [
  { value: '', label: 'All Statuses' },
  { value: 'PENDING', label: 'Pending' },
  { value: 'IN_PROGRESS', label: 'In Progress' },
  { value: 'COMPLETED', label: 'Completed' },
  { value: 'CANCELLED', label: 'Cancelled' }
];

const PRIORITY_COLORS = {
  'LOW': 'success',
  'MEDIUM': 'warning',
  'HIGH': 'error'
};

export default function TrackRequests() {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const pageSize = 10;

  const loadRequests = async (showRefresh = false) => {
    if (showRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    
    try {
      const data = await fetchRequests({ 
        search, 
        status: status || undefined,
        page, 
        pageSize 
      });
      setItems(data.items || []);
      setTotal(data.total || 0);
    } catch (error) {
      console.error("Error loading requests:", error);
      setItems([]);
      setTotal(0);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadRequests();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, status, page]);

  const handleRefresh = () => {
    loadRequests(true);
  };

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setPage(1);
  };

  const handleStatusChange = (e) => {
    setStatus(e.target.value);
    setPage(1);
  };

  const handlePageChange = (event, value) => {
    setPage(value);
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

  const getPriorityChip = (priority) => {
    const color = PRIORITY_COLORS[priority] || 'default';
    return (
      <Chip 
        label={priority}
        color={color}
        size="small"
        variant="outlined"
        sx={{ fontWeight: 500 }}
      />
    );
  };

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
                My Requests
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Track and manage all your maintenance requests
              </Typography>
            </Box>
            <Stack direction="row" spacing={2}>
              <Button 
                variant="outlined" 
                startIcon={<RefreshIcon />}
                onClick={handleRefresh}
                disabled={refreshing}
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
                {refreshing ? <CircularProgress size={20} /> : 'Refresh'}
              </Button>
            </Stack>
          </Box>
        </Box>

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
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                placeholder="Search by title or description..."
                value={search}
                onChange={handleSearchChange}
                size="small"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon sx={{ color: 'text.secondary' }} />
                    </InputAdornment>
                  ),
                  endAdornment: search && (
                    <InputAdornment position="end">
                      <IconButton size="small" onClick={() => setSearch('')}>
                        ✕
                      </IconButton>
                    </InputAdornment>
                  )
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    '&:hover fieldset': {
                      borderColor: '#667eea',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#667eea',
                    }
                  }
                }}
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <TextField
                select
                fullWidth
                label="Filter by Status"
                value={status}
                onChange={handleStatusChange}
                size="small"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <FilterListIcon sx={{ color: 'text.secondary' }} />
                    </InputAdornment>
                  )
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    '&:hover fieldset': {
                      borderColor: '#667eea',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#667eea',
                    }
                  }
                }}
              >
                {STATUS_OPTIONS.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} md={3}>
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
                  <TableCell sx={{ fontWeight: 600, color: 'text.secondary' }}>Category</TableCell>
                  <TableCell sx={{ fontWeight: 600, color: 'text.secondary' }}>Priority</TableCell>
                  <TableCell sx={{ fontWeight: 600, color: 'text.secondary' }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: 600, color: 'text.secondary' }}>Submitted</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={6} sx={{ textAlign: 'center', py: 8 }}>
                      <CircularProgress sx={{ color: '#667eea' }} />
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                        Loading requests...
                      </Typography>
                    </TableCell>
                  </TableRow>
                ) : items.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} sx={{ textAlign: 'center', py: 8 }}>
                      <AssignmentIcon sx={{ fontSize: 48, color: 'text.secondary', opacity: 0.3, mb: 2 }} />
                      <Typography variant="h6" color="text.secondary" gutterBottom>
                        No requests found
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {search ? 'Try adjusting your search or filters' : 'Submit your first maintenance request'}
                      </Typography>
                    </TableCell>
                  </TableRow>
                ) : (
                  items.map((item) => (
                    <TableRow 
                      key={item.id}
                      sx={{ 
                        '&:hover': {
                          bgcolor: alpha('#667eea', 0.02)
                        },
                        transition: 'background-color 0.2s'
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
                        <Typography variant="body2" color="text.secondary">
                          {item.category?.name || 'N/A'}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        {getPriorityChip(item.priority)}
                      </TableCell>
                      <TableCell>
                        {getStatusChip(item.status)}
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" color="text.secondary">
                          {new Date(item.created_at).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </Typography>
                      </TableCell>
                    </TableRow>
                  ))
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
    </Box>
  );
}