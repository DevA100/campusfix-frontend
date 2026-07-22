/**
 * Global authentication state: current user, login/logout actions, and
 * a loading flag while the session is being restored from storage.
 */

import { createContext, useContext, useEffect, useState } from "react";
import { login as loginRequest, fetchCurrentUser } from "../api/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const restoreSession = async () => {
      const token = localStorage.getItem("campusfix_token");
      
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const userData = await fetchCurrentUser();
        setUser(userData);
        setError(null);
        // Ensure user is stored in localStorage for persistence
        localStorage.setItem("campusfix_user", JSON.stringify(userData));
      } catch (err) {
        console.error("Session restoration error:", err);
        // Clear invalid session
        localStorage.removeItem("campusfix_token");
        localStorage.removeItem("campusfix_user");
        setUser(null);
        
        // Don't set error for session restoration - just silently fail
        // User will need to login again
      } finally {
        setLoading(false);
      }
    };

    restoreSession();
  }, []);

  async function login(email, password) {
    try {
      setError(null);
      
      // Call login API
      const tokenResponse = await loginRequest(email, password);
      
      if (!tokenResponse || !tokenResponse.access_token) {
        throw new Error("Invalid login response: No access token received");
      }
      
      // Store token
      localStorage.setItem("campusfix_token", tokenResponse.access_token);
      
      // Fetch user data
      const currentUser = await fetchCurrentUser();
      setUser(currentUser);
      localStorage.setItem("campusfix_user", JSON.stringify(currentUser));
      
      return currentUser;
    } catch (err) {
      console.error("Login error:", err);
      
      // Clear any stale data
      localStorage.removeItem("campusfix_token");
      localStorage.removeItem("campusfix_user");
      setUser(null);
      
      // Re-throw with meaningful message
      const errorMessage = 
        err.message || 
        err.response?.data?.detail || 
        err.response?.data?.message ||
        "Login failed. Please check your credentials and try again.";
      
      const enhancedError = new Error(errorMessage);
      enhancedError.originalError = err;
      throw enhancedError;
    }
  }

  function logout() {
    localStorage.removeItem("campusfix_token");
    localStorage.removeItem("campusfix_user");
    setUser(null);
    setError(null);
  }

  // Helper to check if user has a specific role
  function hasRole(roleName) {
    if (!user || !user.role) return false;
    return user.role.name === roleName;
  }

  const value = {
    user,
    loading,
    error,
    login,
    logout,
    hasRole,
    isAuthenticated: !!user,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}