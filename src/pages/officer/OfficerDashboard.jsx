/**
 * Maintenance officer dashboard: lists requests assigned to the
 * logged-in officer and allows progress updates.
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
  Assignment as AssignmentIcon,
  CheckCircle as CheckCircleIcon,
  Pending as PendingIcon,
  AccessTime as AccessTimeIcon,
  Cancel as CancelIcon,
  Build as BuildIcon,
  LocationOn as LocationIcon,
  PlayArrow as PlayArrowIcon,
  Done as DoneIcon,
  Loop as LoopIcon,
} from "@mui/icons-material";
import Navbar from "../../components/layout/Navbar";
import { fetchRequests, updateRequestStatus } from "../../api/requestService";

const STATUS_COLORS = {
  PENDING: "warning",
  ASSIGNED: "info",
  IN_PROGRESS: "info",
  RESOLVED: "success",
  CLOSED: "success",
  CANCELLED: "error",
  REJECTED: "error",
  REOPENED: "warning",
};

const STATUS_ICONS = {
  PENDING: <PendingIcon fontSize="small" />,
  ASSIGNED: <AccessTimeIcon fontSize="small" />,
  IN_PROGRESS: <AccessTimeIcon fontSize="small" />,
  RESOLVED: <CheckCircleIcon fontSize="small" />,
  CLOSED: <CheckCircleIcon fontSize="small" />,
  CANCELLED: <CancelIcon fontSize="small" />,
  REJECTED: <CancelIcon fontSize="small" />,
  REOPENED: <LoopIcon fontSize="small" />,
};

const STATUS_OPTIONS = [
  { value: "", label: "All Statuses" },
  { value: "ASSIGNED", label: "Assigned" },
  { value: "IN_PROGRESS", label: "In Progress" },
  { value: "RESOLVED", label: "Resolved" },
  { value: "CLOSED", label: "Closed" },
  { value: "REOPENED", label: "Reopened" },
];

const NEXT_STATUS_OPTIONS = {
  ASSIGNED: ["IN_PROGRESS"],
  IN_PROGRESS: ["RESOLVED"],
  RESOLVED: ["CLOSED", "REOPENED"],
};

const PRIORITY_COLORS = {
  LOW: "success",
  MEDIUM: "info",
  HIGH: "warning",
  CRITICAL: "error",
};

export default function OfficerDashboard() {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  const pageSize = 10;

  const loadRequests = async () => {
    setLoading(true);
    try {
      const data = await fetchRequests({
        statusFilter,
        search,
        page,
        pageSize,
      });
      setItems(data.items || []);
      setTotal(data.total || 0);
    } catch (err) {
      console.error("Error loading requests:", err);
      setSnackbar({
        open: true,
        message: "Failed to load requests",
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequests();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter, search, page]);

  const handleStatusUpdate = async (requestId, newStatus) => {
    setUpdating(requestId);
    try {
      await updateRequestStatus(
        requestId,
        newStatus,
        `Marked as ${newStatus} by officer`
      );
      setSnackbar({
        open: true,
        message: `Request #${requestId} updated to ${newStatus.replace(
          "_",
          " "
        )} successfully!`,
        severity: "success",
      });
      await loadRequests();
    } catch (err) {
      console.error("Status update error:", err);
      setSnackbar({
        open: true,
        message: err.response?.data?.detail || "Could not update status.",
        severity: "error",
      });
    } finally {
      setUpdating(null);
    }
  };

  const handleRefresh = () => {
    loadRequests();
  };

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setPage(1);
  };

  const handleStatusChange = (e) => {
    setStatusFilter(e.target.value);
    setPage(1);
  };

  const handlePageChange = (event, value) => {
    setPage(value);
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const getStatusChip = (status) => {
    const color = STATUS_COLORS[status] || "default";
    const icon = STATUS_ICONS[status] || null;
    return (
      <Chip
        label={status?.replace("_", " ")}
        color={color}
        size="small"
        icon={icon}
        sx={{ fontWeight: 500 }}
      />
    );
  };

  const getPriorityChip = (priority) => {
    const color = PRIORITY_COLORS[priority] || "default";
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

  const getAvailableActions = (status) => {
    return NEXT_STATUS_OPTIONS[status] || [];
  };

  const pendingCount = items.filter((item) => item.status === "ASSIGNED").length;

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f5f7fa" }}>
      <Navbar />
      <Container maxWidth="xl" sx={{ pt: 4, pb: 8 }}>
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 2,
            }}
          >
            <Box>
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 700,
                  background: "linear-gradient(135deg, #667eea, #764ba2)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  mb: 0.5,
                }}
              >
                Assigned Requests
              </Typography>
              <Typography variant="body2" color="text.secondary">
                View and update the progress of requests assigned to you
              </Typography>
            </Box>
            <Stack direction="row" spacing={2}>
              <Button
                variant="outlined"
                startIcon={<RefreshIcon />}
                onClick={handleRefresh}
                sx={{
                  borderRadius: 2,
                  borderColor: "#667eea",
                  color: "#667eea",
                  "&:hover": {
                    borderColor: "#764ba2",
                    bgcolor: alpha("#667eea", 0.04),
                  },
                }}
              >
                Refresh
              </Button>
            </Stack>
          </Box>
        </Box>

        {/* Stats Summary */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 3,
                border: `1px solid ${alpha("#667eea", 0.1)}`,
                bgcolor: "white",
                textAlign: "center",
              }}
            >
              <AssignmentIcon sx={{ color: "#667eea", fontSize: 32, mb: 1 }} />
              <Typography variant="h4" sx={{ fontWeight: 700, color: "#667eea" }}>
                {total}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Total Assigned
              </Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 3,
                border: `1px solid ${alpha("#ff9800", 0.1)}`,
                bgcolor: "white",
                textAlign: "center",
              }}
            >
              <PendingIcon sx={{ color: "#ff9800", fontSize: 32, mb: 1 }} />
              <Typography variant="h4" sx={{ fontWeight: 700, color: "#ff9800" }}>
                {items.filter((i) => i.status === "ASSIGNED").length}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Pending Start
              </Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 3,
                border: `1px solid ${alpha("#2196f3", 0.1)}`,
                bgcolor: "white",
                textAlign: "center",
              }}
            >
              <AccessTimeIcon sx={{ color: "#2196f3", fontSize: 32, mb: 1 }} />
              <Typography variant="h4" sx={{ fontWeight: 700, color: "#2196f3" }}>
                {items.filter((i) => i.status === "IN_PROGRESS").length}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                In Progress
              </Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 3,
                border: `1px solid ${alpha("#4caf50", 0.1)}`,
                bgcolor: "white",
                textAlign: "center",
              }}
            >
              <CheckCircleIcon sx={{ color: "#4caf50", fontSize: 32, mb: 1 }} />
              <Typography variant="h4" sx={{ fontWeight: 700, color: "#4caf50" }}>
                {
                  items.filter(
                    (i) => i.status === "RESOLVED" || i.status === "CLOSED"
                  ).length
                }
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Completed
              </Typography>
            </Paper>
          </Grid>
        </Grid>

        {/* Pending Alert */}
        {pendingCount > 0 && (
          <Paper
            elevation={0}
            sx={{
              p: 2,
              mb: 3,
              borderRadius: 2,
              border: `1px solid ${alpha("#ff9800", 0.3)}`,
              bgcolor: alpha("#ff9800", 0.05),
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 2,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <PendingIcon sx={{ color: "#ff9800" }} />
              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                {pendingCount} request{pendingCount > 1 ? "s" : ""} waiting for
                you to start working
              </Typography>
            </Box>
            <Button
              size="small"
              variant="contained"
              onClick={() => setStatusFilter("ASSIGNED")}
              sx={{
                bgcolor: "#ff9800",
                "&:hover": {
                  bgcolor: "#f57c00",
                },
              }}
            >
              View & Start
            </Button>
          </Paper>
        )}

        {/* Filters */}
        <Paper
          elevation={0}
          sx={{
            p: 3,
            borderRadius: 3,
            border: `1px solid ${alpha("#667eea", 0.1)}`,
            bgcolor: "white",
            mb: 3,
          }}
        >
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={5}>
              <TextField
                fullWidth
                placeholder="Search by title or description..."
                value={search}
                onChange={handleSearchChange}
                size="small"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon sx={{ color: "text.secondary" }} />
                    </InputAdornment>
                  ),
                  endAdornment: search && (
                    <InputAdornment position="end">
                      <IconButton size="small" onClick={() => setSearch("")}>
                        ✕
                      </IconButton>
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
            </Grid>
            <Grid item xs={12} md={4}>
              <FormControl fullWidth size="small">
                <InputLabel>Filter by Status</InputLabel>
                <Select
                  value={statusFilter}
                  onChange={handleStatusChange}
                  label="Filter by Status"
                  sx={{
                    borderRadius: 2,
                    "&:hover .MuiOutlinedInput-notchedOutline": {
                      borderColor: "#667eea",
                    },
                    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                      borderColor: "#667eea",
                    },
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
            <Grid item xs={12} md={3}>
              <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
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
            border: `1px solid ${alpha("#667eea", 0.1)}`,
            bgcolor: "white",
            overflow: "hidden",
          }}
        >
          <TableContainer sx={{ overflowX: "auto" }}>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: alpha("#667eea", 0.04) }}>
                  <TableCell sx={{ fontWeight: 600, color: "text.secondary" }}>
                    ID
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600, color: "text.secondary" }}>
                    Title
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600, color: "text.secondary" }}>
                    Location
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600, color: "text.secondary" }}>
                    Priority
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600, color: "text.secondary" }}>
                    Status
                  </TableCell>
                  <TableCell
                    sx={{ fontWeight: 600, color: "text.secondary", minWidth: 180 }}
                  >
                    Actions
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={6} sx={{ textAlign: "center", py: 8 }}>
                      <CircularProgress sx={{ color: "#667eea" }} />
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mt: 2 }}
                      >
                        Loading requests...
                      </Typography>
                    </TableCell>
                  </TableRow>
                ) : items.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} sx={{ textAlign: "center", py: 8 }}>
                      <BuildIcon
                        sx={{
                          fontSize: 48,
                          color: "text.secondary",
                          opacity: 0.3,
                          mb: 2,
                        }}
                      />
                      <Typography variant="h6" color="text.secondary" gutterBottom>
                        No assigned requests
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {search
                          ? "Try adjusting your search or filters"
                          : "You have no requests assigned to you"}
                      </Typography>
                    </TableCell>
                  </TableRow>
                ) : (
                  items.map((item) => {
                    const availableActions = getAvailableActions(item.status);

                    return (
                      <TableRow
                        key={item.id}
                        sx={{
                          "&:hover": {
                            bgcolor: alpha("#667eea", 0.02),
                          },
                          transition: "background-color 0.2s",
                        }}
                      >
                        <TableCell sx={{ fontWeight: 600, color: "#667eea" }}>
                          #{item.id}
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" sx={{ fontWeight: 500 }}>
                            {item.title}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 0.5,
                            }}
                          >
                            <LocationIcon
                              sx={{ fontSize: 14, color: "text.secondary" }}
                            />
                            <Typography variant="body2" color="text.secondary">
                              {item.location}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>{getPriorityChip(item.priority)}</TableCell>
                        <TableCell>{getStatusChip(item.status)}</TableCell>
                        <TableCell>
                          {availableActions.length > 0 ? (
                            <Stack
                              direction="row"
                              spacing={1}
                              flexWrap="wrap"
                              useFlexGap
                            >
                              {availableActions.map((action) => (
                                <Button
                                  key={action}
                                  size="small"
                                  variant="contained"
                                  onClick={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    handleStatusUpdate(item.id, action);
                                  }}
                                  disabled={updating === item.id}
                                  sx={{
                                    borderRadius: 2,
                                    textTransform: "none",
                                    fontSize: "0.75rem",
                                    fontWeight: 500,
                                    minWidth: "auto",
                                    ...(action === "IN_PROGRESS" && {
                                      bgcolor: "#2196f3",
                                      "&:hover": { bgcolor: "#1976d2" },
                                    }),
                                    ...(action === "RESOLVED" && {
                                      bgcolor: "#4caf50",
                                      "&:hover": { bgcolor: "#388e3c" },
                                    }),
                                    ...(action === "CLOSED" && {
                                      bgcolor: "#9e9e9e",
                                      "&:hover": { bgcolor: "#757575" },
                                    }),
                                    ...(action === "REOPENED" && {
                                      bgcolor: "#ff9800",
                                      "&:hover": { bgcolor: "#f57c00" },
                                    }),
                                  }}
                                >
                                  {action === "IN_PROGRESS" && (
                                    <PlayArrowIcon
                                      sx={{ fontSize: 14, mr: 0.5 }}
                                    />
                                  )}
                                  {action === "RESOLVED" && (
                                    <DoneIcon sx={{ fontSize: 14, mr: 0.5 }} />
                                  )}
                                  {action === "CLOSED" && (
                                    <CheckCircleIcon
                                      sx={{ fontSize: 14, mr: 0.5 }}
                                    />
                                  )}
                                  {action === "REOPENED" && (
                                    <LoopIcon sx={{ fontSize: 14, mr: 0.5 }} />
                                  )}
                                  {action.replace("_", " ")}
                                </Button>
                              ))}
                            </Stack>
                          ) : (
                            <Typography
                              variant="body2"
                              color="text.secondary"
                              sx={{ fontStyle: "italic" }}
                            >
                              No actions available
                            </Typography>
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
            <Box
              sx={{
                p: 3,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderTop: `1px solid ${alpha("#667eea", 0.08)}`,
                flexWrap: "wrap",
                gap: 2,
              }}
            >
              <Typography variant="body2" color="text.secondary">
                Showing {(page - 1) * pageSize + 1} to{" "}
                {Math.min(page * pageSize, total)} of {total} requests
              </Typography>
              <MuiPagination
                count={Math.ceil(total / pageSize)}
                page={page}
                onChange={handlePageChange}
                color="primary"
                shape="rounded"
                siblingCount={1}
                sx={{
                  "& .MuiPaginationItem-root": {
                    borderRadius: 2,
                    "&.Mui-selected": {
                      background: "linear-gradient(135deg, #667eea, #764ba2)",
                      color: "white",
                      "&:hover": {
                        background: "linear-gradient(135deg, #5a6fd6, #6a4292)",
                      },
                    },
                  },
                }}
              />
            </Box>
          )}
        </Paper>
      </Container>

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <MuiAlert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          sx={{
            borderRadius: 2,
            boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
            minWidth: "300px",
          }}
        >
          {snackbar.message}
        </MuiAlert>
      </Snackbar>
    </Box>
  );
}