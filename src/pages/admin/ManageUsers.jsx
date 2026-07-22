

// import { useEffect, useState } from "react";
// import {
//   Box,
//   Container,
//   Paper,
//   Typography,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Chip,
//   Avatar,
//   CircularProgress,
//   alpha,
//   TextField,
//   InputAdornment,
//   IconButton,
//   Grid,
//   FormControl,
//   InputLabel,
//   Select,
//   MenuItem
// } from "@mui/material";
// import {
//   Search as SearchIcon,
//   People as PeopleIcon,
//   Person as PersonIcon,
//   AdminPanelSettings as AdminIcon,
//   Build as BuildIcon,
//   School as StudentIcon,
//   Business as StaffIcon
// } from "@mui/icons-material";
// import Navbar from "../../components/layout/Navbar";
// import { fetchUsers } from "../../api/requestService";

// const ROLE_COLORS = {
//   'STUDENT': 'info',
//   'STAFF': 'primary',
//   'MAINTENANCE_OFFICER': 'warning',
//   'ADMIN': 'error'
// };

// const ROLE_ICONS = {
//   'STUDENT': <StudentIcon fontSize="small" />,
//   'STAFF': <StaffIcon fontSize="small" />,
//   'MAINTENANCE_OFFICER': <BuildIcon fontSize="small" />,
//   'ADMIN': <AdminIcon fontSize="small" />
// };

// export default function ManageUsers() {
//   const [users, setUsers] = useState([]);
//   const [filteredUsers, setFilteredUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [search, setSearch] = useState("");
//   const [roleFilter, setRoleFilter] = useState("");

//   useEffect(() => {
//     fetchUsers()
//       .then((data) => {
//         setUsers(data);
//         setFilteredUsers(data);
//       })
//       .catch(() => setUsers([]))
//       .finally(() => setLoading(false));
//   }, []);

//   useEffect(() => {
//     let filtered = users;
//     if (search) {
//       const searchLower = search.toLowerCase();
//       filtered = filtered.filter(user => 
//         user.full_name.toLowerCase().includes(searchLower) ||
//         user.email.toLowerCase().includes(searchLower) ||
//         user.department?.toLowerCase().includes(searchLower)
//       );
//     }
//     if (roleFilter) {
//       filtered = filtered.filter(user => user.role.name === roleFilter);
//     }
//     setFilteredUsers(filtered);
//   }, [search, roleFilter, users]);

//   const getRoleChip = (role) => {
//     const color = ROLE_COLORS[role] || 'default';
//     const icon = ROLE_ICONS[role] || null;
//     return (
//       <Chip 
//         label={role.replace('_', ' ')} 
//         color={color}
//         size="small"
//         icon={icon}
//         sx={{ fontWeight: 500 }}
//       />
//     );
//   };

//   const getInitials = (name) => {
//     if (!name) return 'U';
//     return name
//       .split(' ')
//       .map(word => word[0])
//       .join('')
//       .toUpperCase()
//       .slice(0, 2);
//   };

//   const getStatusChip = (isActive) => {
//     return (
//       <Chip 
//         label={isActive ? 'Active' : 'Deactivated'} 
//         color={isActive ? 'success' : 'error'}
//         size="small"
//         sx={{ fontWeight: 500 }}
//       />
//     );
//   };

//   const roleOptions = [
//     { value: '', label: 'All Roles' },
//     { value: 'STUDENT', label: 'Student' },
//     { value: 'STAFF', label: 'Staff' },
//     { value: 'MAINTENANCE_OFFICER', label: 'Maintenance Officer' },
//     { value: 'ADMIN', label: 'Admin' }
//   ];

//   const totalUsers = users.length;
//   const activeUsers = users.filter(u => u.is_active).length;

//   return (
//     <Box sx={{ minHeight: '100vh', bgcolor: '#f5f7fa' }}>
//       <Navbar />
//       <Container maxWidth="xl" sx={{ pt: 4, pb: 8 }}>
//         {/* Header */}
//         <Box sx={{ mb: 4 }}>
//           <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
//             <Box>
//               <Typography 
//                 variant="h4" 
//                 sx={{ 
//                   fontWeight: 700,
//                   background: 'linear-gradient(135deg, #667eea, #764ba2)',
//                   WebkitBackgroundClip: 'text',
//                   WebkitTextFillColor: 'transparent',
//                   mb: 0.5
//                 }}
//               >
//                 Manage Users
//               </Typography>
//               <Typography variant="body2" color="text.secondary">
//                 View and manage all registered users
//               </Typography>
//             </Box>
//             <Box sx={{ display: 'flex', gap: 3 }}>
//               <Box sx={{ textAlign: 'center' }}>
//                 <Typography variant="h5" sx={{ fontWeight: 700, color: '#667eea' }}>
//                   {totalUsers}
//                 </Typography>
//                 <Typography variant="caption" color="text.secondary">
//                   Total Users
//                 </Typography>
//               </Box>
//               <Box sx={{ textAlign: 'center' }}>
//                 <Typography variant="h5" sx={{ fontWeight: 700, color: '#4caf50' }}>
//                   {activeUsers}
//                 </Typography>
//                 <Typography variant="caption" color="text.secondary">
//                   Active Users
//                 </Typography>
//               </Box>
//             </Box>
//           </Box>
//         </Box>

//         {/* Filters */}
//         <Paper 
//           elevation={0} 
//           sx={{ 
//             p: 3, 
//             borderRadius: 3,
//             border: `1px solid ${alpha('#667eea', 0.1)}`,
//             bgcolor: 'white',
//             mb: 3
//           }}
//         >
//           <Grid container spacing={2} alignItems="center">
//             <Grid item xs={12} md={6}>
//               <TextField
//                 fullWidth
//                 placeholder="Search by name, email, or department..."
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//                 size="small"
//                 InputProps={{
//                   startAdornment: (
//                     <InputAdornment position="start">
//                       <SearchIcon sx={{ color: 'text.secondary' }} />
//                     </InputAdornment>
//                   ),
//                   endAdornment: search && (
//                     <InputAdornment position="end">
//                       <IconButton size="small" onClick={() => setSearch('')}>
//                         ✕
//                       </IconButton>
//                     </InputAdornment>
//                   )
//                 }}
//                 sx={{
//                   '& .MuiOutlinedInput-root': {
//                     borderRadius: 2,
//                     '&:hover fieldset': {
//                       borderColor: '#667eea',
//                     },
//                     '&.Mui-focused fieldset': {
//                       borderColor: '#667eea',
//                     }
//                   }
//                 }}
//               />
//             </Grid>
//             <Grid item xs={12} md={3}>
//               <FormControl fullWidth size="small">
//                 <InputLabel>Filter by Role</InputLabel>
//                 <Select
//                   value={roleFilter}
//                   onChange={(e) => setRoleFilter(e.target.value)}
//                   label="Filter by Role"
//                   sx={{
//                     borderRadius: 2,
//                     '&:hover .MuiOutlinedInput-notchedOutline': {
//                       borderColor: '#667eea',
//                     },
//                     '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
//                       borderColor: '#667eea',
//                     }
//                   }}
//                 >
//                   {roleOptions.map((option) => (
//                     <MenuItem key={option.value} value={option.value}>
//                       {option.label}
//                     </MenuItem>
//                   ))}
//                 </Select>
//               </FormControl>
//             </Grid>
//             <Grid item xs={12} md={3}>
//               <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
//                 <Typography variant="body2" color="text.secondary">
//                   Showing: <strong>{filteredUsers.length}</strong> of {totalUsers} users
//                 </Typography>
//               </Box>
//             </Grid>
//           </Grid>
//         </Paper>

//         {/* Table */}
//         <Paper 
//           elevation={0} 
//           sx={{ 
//             borderRadius: 3,
//             border: `1px solid ${alpha('#667eea', 0.1)}`,
//             bgcolor: 'white',
//             overflow: 'hidden'
//           }}
//         >
//           <TableContainer sx={{ overflowX: 'auto' }}>
//             <Table>
//               <TableHead>
//                 <TableRow sx={{ bgcolor: alpha('#667eea', 0.04) }}>
//                   <TableCell sx={{ fontWeight: 600, color: 'text.secondary' }}>User</TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: 'text.secondary' }}>Email</TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: 'text.secondary' }}>Role</TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: 'text.secondary' }}>Department</TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: 'text.secondary' }}>Status</TableCell>
//                 </TableRow>
//               </TableHead>
//               <TableBody>
//                 {loading ? (
//                   <TableRow>
//                     <TableCell colSpan={5} sx={{ textAlign: 'center', py: 8 }}>
//                       <CircularProgress sx={{ color: '#667eea' }} />
//                       <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
//                         Loading users...
//                       </Typography>
//                     </TableCell>
//                   </TableRow>
//                 ) : filteredUsers.length === 0 ? (
//                   <TableRow>
//                     <TableCell colSpan={5} sx={{ textAlign: 'center', py: 8 }}>
//                       <PeopleIcon sx={{ fontSize: 48, color: 'text.secondary', opacity: 0.3, mb: 2 }} />
//                       <Typography variant="h6" color="text.secondary" gutterBottom>
//                         No users found
//                       </Typography>
//                       <Typography variant="body2" color="text.secondary">
//                         {search || roleFilter ? 'Try adjusting your search or filters' : 'No users registered yet'}
//                       </Typography>
//                     </TableCell>
//                   </TableRow>
//                 ) : (
//                   filteredUsers.map((user) => (
//                     <TableRow 
//                       key={user.id}
//                       sx={{ 
//                         '&:hover': {
//                           bgcolor: alpha('#667eea', 0.02)
//                         },
//                         transition: 'background-color 0.2s'
//                       }}
//                     >
//                       <TableCell>
//                         <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                           <Avatar 
//                             sx={{ 
//                               bgcolor: alpha('#667eea', 0.1),
//                               color: '#667eea',
//                               width: 36,
//                               height: 36,
//                               fontWeight: 600,
//                               fontSize: '0.875rem'
//                             }}
//                           >
//                             {getInitials(user.full_name)}
//                           </Avatar>
//                           <Typography variant="body2" sx={{ fontWeight: 500 }}>
//                             {user.full_name}
//                           </Typography>
//                         </Box>
//                       </TableCell>
//                       <TableCell>
//                         <Typography variant="body2" color="text.secondary">
//                           {user.email}
//                         </Typography>
//                       </TableCell>
//                       <TableCell>
//                         {getRoleChip(user.role.name)}
//                       </TableCell>
//                       <TableCell>
//                         <Typography variant="body2" color="text.secondary">
//                           {user.department || '-'}
//                         </Typography>
//                       </TableCell>
//                       <TableCell>
//                         {getStatusChip(user.is_active)}
//                       </TableCell>
//                     </TableRow>
//                   ))
//                 )}
//               </TableBody>
//             </Table>
//           </TableContainer>

//           {/* Footer */}
//           {!loading && filteredUsers.length > 0 && (
//             <Box sx={{ 
//               p: 3, 
//               borderTop: `1px solid ${alpha('#667eea', 0.08)}`
//             }}>
//               <Typography variant="body2" color="text.secondary">
//                 Showing {filteredUsers.length} of {totalUsers} users
//               </Typography>
//             </Box>
//           )}
//         </Paper>
//       </Container>
//     </Box>
//   );
// }









/**
 * Administrator page for listing all registered users with professional UI.
 */

import { useEffect, useState } from "react";
import {
  Box,
  Container,
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Avatar,
  CircularProgress,
  alpha,
  TextField,
  InputAdornment,
  IconButton,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Snackbar,
  Alert as MuiAlert,
  Tooltip,
} from "@mui/material";
import {
  Search as SearchIcon,
  Refresh as RefreshIcon,
  People as PeopleIcon,
  Person as PersonIcon,
  AdminPanelSettings as AdminIcon,
  Build as BuildIcon,
  School as StudentIcon,
  Business as StaffIcon,
  Add as AddIcon,
  Edit as EditIcon,
  Block as BlockIcon,
  CheckCircle as CheckCircleIcon,
} from "@mui/icons-material";
import Navbar from "../../components/layout/Navbar";
import { fetchUsers } from "../../api/requestService";
import axiosClient from "../../api/axiosClient";

const ROLE_COLORS = {
  STUDENT: "info",
  STAFF: "primary",
  MAINTENANCE_OFFICER: "warning",
  ADMIN: "error",
};

const ROLE_ICONS = {
  STUDENT: <StudentIcon fontSize="small" />,
  STAFF: <StaffIcon fontSize="small" />,
  MAINTENANCE_OFFICER: <BuildIcon fontSize="small" />,
  ADMIN: <AdminIcon fontSize="small" />,
};

export default function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [actionType, setActionType] = useState("");

  useEffect(() => {
    loadUsers();
  }, []);

  useEffect(() => {
    let filtered = users;
    if (search) {
      const searchLower = search.toLowerCase();
      filtered = filtered.filter(
        (user) =>
          user.full_name.toLowerCase().includes(searchLower) ||
          user.email.toLowerCase().includes(searchLower) ||
          user.department?.toLowerCase().includes(searchLower)
      );
    }
    if (roleFilter) {
      filtered = filtered.filter((user) => user.role.name === roleFilter);
    }
    setFilteredUsers(filtered);
  }, [search, roleFilter, users]);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const data = await fetchUsers();
      setUsers(data || []);
      setFilteredUsers(data || []);
    } catch (err) {
      console.error("Error loading users:", err);
      setSnackbar({
        open: true,
        message: "Failed to load users",
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => {
    loadUsers();
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const getRoleChip = (role) => {
    const color = ROLE_COLORS[role] || "default";
    const icon = ROLE_ICONS[role] || null;
    return (
      <Chip
        label={role.replace("_", " ")}
        color={color}
        size="small"
        icon={icon}
        sx={{ fontWeight: 500 }}
      />
    );
  };

  const getInitials = (name) => {
    if (!name) return "U";
    return name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const getStatusChip = (isActive) => {
    return (
      <Chip
        label={isActive ? "Active" : "Deactivated"}
        color={isActive ? "success" : "error"}
        size="small"
        sx={{ fontWeight: 500 }}
      />
    );
  };

  const roleOptions = [
    { value: "", label: "All Roles" },
    { value: "STUDENT", label: "Student" },
    { value: "STAFF", label: "Staff" },
    { value: "MAINTENANCE_OFFICER", label: "Maintenance Officer" },
    { value: "ADMIN", label: "Admin" },
  ];

  const totalUsers = users.length;
  const activeUsers = users.filter((u) => u.is_active).length;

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
                Manage Users
              </Typography>
              <Typography variant="body2" color="text.secondary">
                View and manage all registered users
              </Typography>
            </Box>
            <Box sx={{ display: "flex", gap: 3 }}>
              <Box sx={{ textAlign: "center" }}>
                <Typography variant="h5" sx={{ fontWeight: 700, color: "#667eea" }}>
                  {totalUsers}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Total Users
                </Typography>
              </Box>
              <Box sx={{ textAlign: "center" }}>
                <Typography variant="h5" sx={{ fontWeight: 700, color: "#4caf50" }}>
                  {activeUsers}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Active Users
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>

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
                placeholder="Search by name, email, or department..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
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
                <InputLabel>Filter by Role</InputLabel>
                <Select
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value)}
                  label="Filter by Role"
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
                  {roleOptions.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={3}>
              <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2 }}>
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
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ display: "flex", alignItems: "center" }}
                >
                  Showing: <strong style={{ marginLeft: 4 }}>{filteredUsers.length}</strong> of {totalUsers} users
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
                    User
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600, color: "text.secondary" }}>
                    Email
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600, color: "text.secondary" }}>
                    Role
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600, color: "text.secondary" }}>
                    Department
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600, color: "text.secondary" }}>
                    Status
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={5} sx={{ textAlign: "center", py: 8 }}>
                      <CircularProgress sx={{ color: "#667eea" }} />
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                        Loading users...
                      </Typography>
                    </TableCell>
                  </TableRow>
                ) : filteredUsers.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} sx={{ textAlign: "center", py: 8 }}>
                      <PeopleIcon
                        sx={{
                          fontSize: 48,
                          color: "text.secondary",
                          opacity: 0.3,
                          mb: 2,
                        }}
                      />
                      <Typography variant="h6" color="text.secondary" gutterBottom>
                        No users found
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {search || roleFilter
                          ? "Try adjusting your search or filters"
                          : "No users registered yet"}
                      </Typography>
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredUsers.map((user) => (
                    <TableRow
                      key={user.id}
                      sx={{
                        "&:hover": {
                          bgcolor: alpha("#667eea", 0.02),
                        },
                        transition: "background-color 0.2s",
                      }}
                    >
                      <TableCell>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                          <Avatar
                            sx={{
                              bgcolor: alpha("#667eea", 0.1),
                              color: "#667eea",
                              width: 36,
                              height: 36,
                              fontWeight: 600,
                              fontSize: "0.875rem",
                            }}
                          >
                            {getInitials(user.full_name)}
                          </Avatar>
                          <Typography variant="body2" sx={{ fontWeight: 500 }}>
                            {user.full_name}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" color="text.secondary">
                          {user.email}
                        </Typography>
                      </TableCell>
                      <TableCell>{getRoleChip(user.role.name)}</TableCell>
                      <TableCell>
                        <Typography variant="body2" color="text.secondary">
                          {user.department || "-"}
                        </Typography>
                      </TableCell>
                      <TableCell>{getStatusChip(user.is_active)}</TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>

          {/* Footer */}
          {!loading && filteredUsers.length > 0 && (
            <Box
              sx={{
                p: 3,
                borderTop: `1px solid ${alpha("#667eea", 0.08)}`,
              }}
            >
              <Typography variant="body2" color="text.secondary">
                Showing {filteredUsers.length} of {totalUsers} users
              </Typography>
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

