/**
 * Top navigation bar. Shows the current user's name, role, and a
 * logout action.
 */

import { useState } from "react";
import { useNavigate, Link as RouterLink, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Logo from "../../components/common/Logo";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Avatar,
  Menu,
  MenuItem,
  IconButton,
  Divider,
  ListItemIcon,
  ListItemText,
  alpha,
  Chip
} from "@mui/material";
import {
  Dashboard,
  Assignment,
  Logout,
  Person,
  AdminPanelSettings,
  Build,
  Home
} from "@mui/icons-material";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    handleMenuClose();
    logout();
    navigate("/login");
  };

  const getRoleIcon = () => {
    switch(user?.role?.name) {
      case 'ADMIN': return <AdminPanelSettings fontSize="small" />;
      case 'MAINTENANCE_OFFICER': return <Build fontSize="small" />;
      default: return <Person fontSize="small" />;
    }
  };

  const getDashboardLink = () => {
    switch(user?.role?.name) {
      case 'STUDENT':
      case 'STAFF':
        return '/student/dashboard';
      case 'MAINTENANCE_OFFICER':
        return '/officer/dashboard';
      case 'ADMIN':
        return '/admin/dashboard';
      default:
        return '/dashboard';
    }
  };

  const getRequestsLink = () => {
    switch(user?.role?.name) {
      case 'STUDENT':
      case 'STAFF':
        return '/student/requests';
      case 'MAINTENANCE_OFFICER':
        return '/officer/dashboard'; // Officers see assigned requests on their dashboard
      case 'ADMIN':
        return '/admin/requests';
      default:
        return '/requests';
    }
  };

  const getRequestsLabel = () => {
    switch(user?.role?.name) {
      case 'STUDENT':
      case 'STAFF':
        return 'My Requests';
      case 'MAINTENANCE_OFFICER':
        return 'Assigned Requests';
      case 'ADMIN':
        return 'Requests';
      default:
        return 'Requests';
    }
  };

  const getInitials = () => {
    if (!user?.full_name) return 'U';
    return user.full_name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  // If no user, show minimal navbar
  if (!user) {
    return (
      <AppBar position="sticky" elevation={0} sx={{ bgcolor: 'white', borderBottom: `1px solid ${alpha('#667eea', 0.08)}` }}>
        <Toolbar>
          <Logo size="md" color="gradient" showVersion={true} />
        </Toolbar>
      </AppBar>
    );
  }

  return (
    <AppBar 
      position="sticky" 
      elevation={0}
      sx={{ 
        bgcolor: 'white',
        borderBottom: `1px solid ${alpha('#667eea', 0.08)}`,
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 2, sm: 4 } }}>
        {/* Logo/Brand - Using the Logo component */}
        <Logo size="md" color="gradient" showVersion={true} />

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {/* Navigation Links */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1, mr: 2 }}>
            <Button
              component={RouterLink}
              to={getDashboardLink()}
              startIcon={<Dashboard />}
              sx={{
                color: location.pathname.includes('dashboard') ? '#667eea' : 'text.secondary',
                fontWeight: location.pathname.includes('dashboard') ? 600 : 400,
                textTransform: 'none',
                borderRadius: 2,
                '&:hover': {
                  bgcolor: alpha('#667eea', 0.04),
                  color: '#667eea'
                }
              }}
            >
              Dashboard
            </Button>
            <Button
              component={RouterLink}
              to={getRequestsLink()}
              startIcon={<Assignment />}
              sx={{
                color: location.pathname.includes('requests') ? '#667eea' : 'text.secondary',
                fontWeight: location.pathname.includes('requests') ? 600 : 400,
                textTransform: 'none',
                borderRadius: 2,
                '&:hover': {
                  bgcolor: alpha('#667eea', 0.04),
                  color: '#667eea'
                }
              }}
            >
              {getRequestsLabel()}
            </Button>
          </Box>

          {/* User Menu */}
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Box sx={{ display: { xs: 'none', sm: 'block' }, mr: 2, textAlign: 'right' }}>
              <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary' }}>
                {user.full_name}
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', textTransform: 'capitalize' }}>
                {user.role?.name?.replace('_', ' ') || 'User'}
              </Typography>
            </Box>
            
            <IconButton
              onClick={handleMenuOpen}
              size="medium"
              sx={{ 
                p: 0.5,
                border: `2px solid ${alpha('#667eea', 0.2)}`,
                '&:hover': {
                  borderColor: '#667eea'
                }
              }}
            >
              <Avatar 
                sx={{ 
                  bgcolor: 'transparent',
                  color: '#667eea',
                  width: 40,
                  height: 40,
                  fontWeight: 600
                }}
              >
                {getInitials()}
              </Avatar>
            </IconButton>
          </Box>

          {/* Menu Dropdown */}
          <Menu
            anchorEl={anchorEl}
            open={open}
            onClose={handleMenuClose}
            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            PaperProps={{
              elevation: 0,
              sx: {
                mt: 1.5,
                minWidth: 220,
                borderRadius: 3,
                border: `1px solid ${alpha('#667eea', 0.08)}`,
                boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
                overflow: 'visible',
                '&:before': {
                  content: '""',
                  display: 'block',
                  position: 'absolute',
                  top: 0,
                  right: 20,
                  width: 10,
                  height: 10,
                  bgcolor: 'white',
                  transform: 'translateY(-50%) rotate(45deg)',
                  border: `1px solid ${alpha('#667eea', 0.08)}`,
                  borderRight: 'none',
                  borderBottom: 'none',
                  zIndex: 0,
                },
              },
            }}
          >
            <Box sx={{ px: 2, py: 1.5 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                {user.full_name}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {user.email}
              </Typography>
              <Chip 
                label={user.role?.name?.replace('_', ' ') || 'User'}
                size="small"
                icon={getRoleIcon()}
                sx={{ 
                  mt: 1, 
                  bgcolor: alpha('#667eea', 0.08),
                  color: '#667eea',
                  fontWeight: 500
                }} 
              />
            </Box>
            <Divider />
            <MenuItem component={RouterLink} to={getDashboardLink()} onClick={handleMenuClose}>
              <ListItemIcon>
                <Home fontSize="small" sx={{ color: '#667eea' }} />
              </ListItemIcon>
              <ListItemText>Dashboard</ListItemText>
            </MenuItem>
            <MenuItem component={RouterLink} to={getRequestsLink()} onClick={handleMenuClose}>
              <ListItemIcon>
                <Assignment fontSize="small" sx={{ color: '#667eea' }} />
              </ListItemIcon>
              <ListItemText>{getRequestsLabel()}</ListItemText>
            </MenuItem>
            <Divider />
            <MenuItem onClick={handleLogout} sx={{ color: '#d32f2f' }}>
              <ListItemIcon>
                <Logout fontSize="small" sx={{ color: '#d32f2f' }} />
              </ListItemIcon>
              <ListItemText>Logout</ListItemText>
            </MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
}