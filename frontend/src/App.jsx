// ============================================================================
// CloudWise - Main Application Component
// ============================================================================
// Root component that handles:
// - Routing between pages
// - Authentication state management
// - Dark mode toggle
// - Protected routes (requires login)
// ============================================================================

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Optimizations from './pages/Optimizations';
import Anomalies from './pages/Anomalies';
import Allocations from './pages/Allocations';
import SavingsPlan from './pages/SavingsPlan';
import Forecast from './pages/Forecast';
import MultiAccount from './pages/MultiAccount';
import TaggingCompliance from './pages/TaggingCompliance';
import SpotAdvisor from './pages/SpotAdvisor';
import Login from './pages/Login';
import { authService } from './services/auth-mock'; // Mock auth for local dev (use auth.js for production)

function App() {
  // ============================================================================
  // STATE MANAGEMENT
  // ============================================================================
  const [isAuthenticated, setIsAuthenticated] = useState(false); // User login status
  const [loading, setLoading] = useState(true);                  // Initial auth check loading
  const [darkMode, setDarkMode] = useState(false);               // Dark mode toggle

  // Check authentication status on app load
  useEffect(() => {
    checkAuth();
  }, []);

  // ============================================================================
  // AUTHENTICATION HANDLERS
  // ============================================================================

  // Check if user is already authenticated (e.g., has valid token)
  const checkAuth = async () => {
    const authenticated = await authService.isAuthenticated();
    setIsAuthenticated(authenticated);
    setLoading(false);
  };

  // Handle successful login
  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  // Handle logout - clear auth state and tokens
  const handleLogout = () => {
    authService.logout();
    setIsAuthenticated(false);
  };

  // ============================================================================
  // DARK MODE HANDLER
  // ============================================================================

  // Toggle dark mode by adding/removing 'dark' class to document root
  // TailwindCSS uses this class to apply dark mode styles
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  // ============================================================================
  // LOADING STATE
  // ============================================================================

  // Show loading screen while checking authentication
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  // ============================================================================
  // ROUTING CONFIGURATION
  // ============================================================================

  return (
    <div className={darkMode ? 'dark' : ''}>
      <Router>
        {/* UNAUTHENTICATED ROUTES - Show login page */}
        {!isAuthenticated ? (
          <Routes>
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            {/* Redirect all other routes to login */}
            <Route path="*" element={<Navigate to="/login" />} />
          </Routes>
        ) : (
          /* AUTHENTICATED ROUTES - Show main application */
          <Layout onLogout={handleLogout} darkMode={darkMode} toggleDarkMode={toggleDarkMode}>
            <Routes>
              {/* Dashboard - Overview of costs and trends */}
              <Route path="/" element={<Dashboard />} />
              
              {/* Optimizations - Cost saving recommendations */}
              <Route path="/optimizations" element={<Optimizations />} />
              
              {/* Anomalies - Cost spike alerts */}
              <Route path="/anomalies" element={<Anomalies />} />
              
              {/* Allocations - Cost breakdown by tags */}
              <Route path="/allocations" element={<Allocations />} />
              
              {/* Savings Plan Analyzer */}
              <Route path="/savings-plan" element={<SavingsPlan />} />
              
              {/* Cost Forecast */}
              <Route path="/forecast" element={<Forecast />} />
              
              {/* Multi-Account Consolidation */}
              <Route path="/multi-account" element={<MultiAccount />} />
              
              {/* Tagging Compliance */}
              <Route path="/tagging" element={<TaggingCompliance />} />
              
              {/* Spot Instance Advisor */}
              <Route path="/spot-advisor" element={<SpotAdvisor />} />
              
              {/* Redirect unknown routes to dashboard */}
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </Layout>
        )}
      </Router>
    </div>
  );
}

export default App;
