/**
 * Wildcats Finder - Main App Component
 * Integrated with Spring Boot backend via Axios
 */

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Toaster, toast } from 'sonner';

import { theme } from './theme';
import { AuthProvider, useAuth } from './context/AuthContext';
import { itemsService, claimsService, adminService, notificationsService } from './services';

// Import page components
import { WelcomePage } from './components/pages/WelcomePage';
import { Navigation } from './components/common/Navigation';
import { LoginPage } from './components/pages/LoginPage';
import { RegistrationPage } from './components/pages/RegistrationPage';
import { HomePage } from './components/pages/HomePage';
import { ReportItemPage } from './components/pages/ReportItemPage';
import { SearchPage } from './components/pages/SearchPage';
import { ProfilePage } from './components/pages/ProfilePage';
import { AdminPage } from './components/pages/AdminPage';
import { ClaimDialog } from './components/dialogs/ClaimDialog';
import { ClaimManagementPage } from './components/pages/ClaimManagementPage';

function AppContent() {
  const { user, isAuthenticated, isAdmin, login, register, logout } = useAuth();

  const [showWelcome, setShowWelcome] = useState(true);
  const [authView, setAuthView] = useState('login');
  const [currentPage, setCurrentPage] = useState('home');

  // Data states
  const [items, setItems] = useState([]);
  const [claims, setClaims] = useState([]);
  const [myClaims, setMyClaims] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  // Claim dialog state
  const [claimDialogOpen, setClaimDialogOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  // Fetch items on mount and when authenticated
  const fetchItems = useCallback(async () => {
    try {
      // Fetch public (ACTIVE) items
      const publicItems = await itemsService.getAll();
      let allItems = Array.isArray(publicItems) ? publicItems : [];

      // If admin, also fetch pending items
      if (isAdmin) {
        try {
          const pendingItems = await adminService.getPendingItems();
          if (Array.isArray(pendingItems)) {
            allItems = [...allItems, ...pendingItems];
          }
        } catch (err) {
          console.error('Failed to fetch pending items:', err);
        }
      }

      setItems(allItems);
    } catch (error) {
      console.error('Failed to fetch items:', error);
    }
  }, [isAdmin]);

  // Fetch claims
  const fetchClaims = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      const [claimsOnMyItems, myOwnClaims] = await Promise.all([
        claimsService.getClaimsOnMyItems(),
        claimsService.getMyClaims()
      ]);
      setClaims(Array.isArray(claimsOnMyItems) ? claimsOnMyItems : []);
      setMyClaims(Array.isArray(myOwnClaims) ? myOwnClaims : []);
    } catch (error) {
      console.error('Failed to fetch claims:', error);
    }
  }, [isAuthenticated]);

  // Fetch notifications
  const fetchNotifications = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      const data = await notificationsService.getAll();
      setNotifications(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Failed to fetch notifications:', error);
    }
  }, [isAuthenticated]);

  // Fetch users (admin only)
  const fetchUsers = useCallback(async () => {
    if (!isAdmin) return;
    try {
      const data = await adminService.getAllUsers();
      setUsers(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Failed to fetch users:', error);
    }
  }, [isAdmin]);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  useEffect(() => {
    if (isAuthenticated) {
      fetchClaims();
      fetchNotifications();
    }
  }, [isAuthenticated, fetchClaims, fetchNotifications]);

  useEffect(() => {
    if (isAdmin) {
      fetchUsers();
    }
  }, [isAdmin, fetchUsers]);

  // Handle registration
  const handleRegister = async (email, password, name, studentId) => {
    try {
      setLoading(true);
      await register({ email, password, name, studentId });
      // Auto-login after registration
      await login(email, password);
      setShowWelcome(false);
      toast.success(`Welcome to Wildcats Finder, ${name}!`);
    } catch (error) {
      toast.error(error.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  // Handle login
  const handleLogin = async (email, password) => {
    try {
      setLoading(true);
      await login(email, password);
      setShowWelcome(false);
      toast.success(`Welcome back!`);
    } catch (error) {
      toast.error(error.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  // Handle logout
  const handleLogout = () => {
    logout();
    setCurrentPage('home');
    setShowWelcome(true);
    toast.info('Logged out successfully');
  };

  // Handle report submission
  const handleReportSubmit = async (newItem) => {
    try {
      setLoading(true);
      await itemsService.create(newItem);
      toast.success('Report submitted! Waiting for admin approval.');
      setCurrentPage('profile');
      fetchItems();
    } catch (error) {
      toast.error(error.message || 'Failed to submit report');
    } finally {
      setLoading(false);
    }
  };

  // Handle claim dialog open
  const handleClaim = (item) => {
    setSelectedItem(item);
    setClaimDialogOpen(true);
  };

  // Handle claim submission
  const handleClaimSubmit = async (itemId, answer, contactInfo) => {
    try {
      await claimsService.create({ itemId, answer, contactInfo });
      toast.success('Claim submitted successfully!');
      setClaimDialogOpen(false);
      setSelectedItem(null);
    } catch (error) {
      toast.error(error.message || 'Failed to submit claim');
    }
  };

  // Admin: Approve item
  const handleApprove = async (itemId) => {
    try {
      await adminService.approveItem(itemId);
      toast.success('Item approved and published');
      fetchItems();
    } catch (error) {
      toast.error(error.message || 'Failed to approve item');
    }
  };

  // Admin: Reject item
  const handleReject = async (itemId) => {
    try {
      await adminService.rejectItem(itemId);
      toast.error('Item rejected and removed');
      fetchItems();
    } catch (error) {
      toast.error(error.message || 'Failed to reject item');
    }
  };

  // Admin: Delete item
  const handleDelete = async (itemId) => {
    try {
      await adminService.deleteItem(itemId);
      toast.error('Item deleted');
      fetchItems();
    } catch (error) {
      toast.error(error.message || 'Failed to delete item');
    }
  };

  // User: Delete own item
  const handleDeleteMyItem = async (itemId) => {
    try {
      await itemsService.delete(itemId);
      toast.success('Your report has been deleted');
      fetchItems();
    } catch (error) {
      toast.error(error.message || 'Failed to delete item');
    }
  };

  // Handle claim approval
  const handleApproveClaim = async (claimId) => {
    try {
      await claimsService.approve(claimId);
      toast.success('Claim approved successfully');
      fetchClaims();
    } catch (error) {
      toast.error(error.message || 'Failed to approve claim');
    }
  };

  // Handle claim rejection
  const handleRejectClaim = async (claimId, reason) => {
    try {
      await claimsService.reject(claimId, reason);
      toast.info('Claim rejected');
      fetchClaims();
    } catch (error) {
      toast.error(error.message || 'Failed to reject claim');
    }
  };

  // Handle mark as returned
  const handleMarkAsReturned = async (itemId) => {
    try {
      await claimsService.markAsReturned(itemId);
      toast.success('Item marked as returned!');
      fetchItems();
    } catch (error) {
      toast.error(error.message || 'Failed to mark as returned');
    }
  };

  // Admin: Suspend user
  const handleSuspendUser = async (userId, reason) => {
    try {
      await adminService.suspendUser(userId, reason);
      toast.warning('User has been suspended');
      fetchUsers();
    } catch (error) {
      toast.error(error.message || 'Failed to suspend user');
    }
  };

  // Admin: Unsuspend user
  const handleUnsuspendUser = async (userId) => {
    try {
      await adminService.unsuspendUser(userId);
      toast.success('User has been unsuspended');
      fetchUsers();
    } catch (error) {
      toast.error(error.message || 'Failed to unsuspend user');
    }
  };

  // Admin: Delete user
  const handleDeleteUser = async (userId) => {
    try {
      await adminService.deleteUser(userId);
      toast.error('User has been permanently deleted');
      fetchUsers();
    } catch (error) {
      toast.error(error.message || 'Failed to delete user');
    }
  };

  // Handle password change
  const handlePasswordChange = async (oldPassword, newPassword) => {
    try {
      const { authService } = await import('./services');
      await authService.changePassword({ oldPassword, newPassword });
      toast.success('Password changed successfully');
    } catch (error) {
      toast.error(error.message || 'Failed to change password');
    }
  };

  // Handle account deletion
  const handleDeleteAccount = async () => {
    try {
      const { authService } = await import('./services');
      await authService.deleteAccount();
      logout();
      setShowWelcome(true);
      toast.success('Account deleted successfully');
    } catch (error) {
      toast.error(error.message || 'Failed to delete account');
    }
  };

  const unreadNotifications = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  const pendingClaimsOnMyItems = useMemo(
    () => claims.filter((claim) => claim.status?.toUpperCase() === 'PENDING').length,
    [claims]
  );

  // Show Welcome Page first
  if (showWelcome && !isAuthenticated) {
    return (
      <>
        <WelcomePage
          onGetStarted={() => {
            setShowWelcome(false);
            setAuthView('register');
          }}
          onLogin={() => {
            setShowWelcome(false);
            setAuthView('login');
          }}
        />
        <Toaster position="top-right" richColors />
      </>
    );
  }

  if (!isAuthenticated) {
    if (authView === 'register') {
      return (
        <>
          <RegistrationPage
            onRegister={handleRegister}
            onBackToLogin={() => setAuthView('login')}
          />
          <Toaster position="top-right" richColors />
        </>
      );
    }

    return (
      <>
        <LoginPage
          onLogin={handleLogin}
          onNavigateToRegister={() => setAuthView('register')}
        />
        <Toaster position="top-right" richColors />
      </>
    );
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <Navigation
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        userRole={user?.role?.toLowerCase() || 'student'}
        notificationCount={unreadNotifications}
        claimsCount={pendingClaimsOnMyItems}
      />

      <main>
        {currentPage === 'home' && (
          <HomePage items={items} onClaim={handleClaim} onDelete={handleDeleteMyItem} currentUserEmail={user?.email} />
        )}

        {currentPage === 'report' && (
          <ReportItemPage
            onSubmit={handleReportSubmit}
            userEmail={user?.email}
          />
        )}

        {currentPage === 'search' && (
          <SearchPage items={items} onClaim={handleClaim} onDelete={handleDeleteMyItem} currentUserEmail={user?.email} />
        )}

        {currentPage === 'claims' && (
          <ClaimManagementPage
            userEmail={user?.email}
            items={items}
            claims={claims}
            myClaims={myClaims}
            onApproveClaim={handleApproveClaim}
            onRejectClaim={handleRejectClaim}
            onMarkAsReturned={handleMarkAsReturned}
          />
        )}

        {currentPage === 'profile' && (
          <ProfilePage
            userEmail={user?.email}
            userRole={user?.role?.toLowerCase()}
            items={items}
            notifications={notifications}
            onClaim={handleClaim}
            onLogout={handleLogout}
            onPasswordChange={handlePasswordChange}
            onDeleteAccount={handleDeleteAccount}
          />
        )}

        {currentPage === 'admin' && isAdmin && (
          <AdminPage
            items={items}
            users={users}
            claims={claims}
            onApprove={handleApprove}
            onReject={handleReject}
            onDelete={handleDelete}
            onSuspendUser={handleSuspendUser}
            onUnsuspendUser={handleUnsuspendUser}
            onDeleteUser={handleDeleteUser}
            currentUserEmail={user?.email}
          />
        )}
      </main>

      <ClaimDialog
        item={selectedItem}
        open={claimDialogOpen}
        onClose={() => {
          setClaimDialogOpen(false);
          setSelectedItem(null);
        }}
        onSubmit={handleClaimSubmit}
      />

      <Toaster position="top-right" richColors />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
