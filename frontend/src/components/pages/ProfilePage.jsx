import { useState } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import TextField from '@mui/material/TextField';
import Alert from '@mui/material/Alert';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import Divider from '@mui/material/Divider';
import { ItemCard } from '../common/ItemCard';
import {
  User as UserIcon,
  Mail,
  Bell,
  LogOut,
  Settings,
  Lock,
  Trash2,
  AlertTriangle,
  X,
  Package
} from 'lucide-react';

function AccountSettingsDialog({
  open,
  onClose,
  userEmail,
  userRole,
  onPasswordChange,
  onDeleteAccount
}) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);

  const handlePasswordChange = () => {
    setPasswordError('');
    if (newPassword.length < 6) {
      setPasswordError('New password must be at least 6 characters');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError('Passwords do not match');
      return;
    }
    if (onPasswordChange) {
      onPasswordChange(currentPassword, newPassword);
    }
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 3, p: 1 } }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, p: 2, pb: 1 }}>
        <Settings size={24} />
        <Typography variant="h6" sx={{ fontWeight: 600 }}>Account Settings</Typography>
        <IconButton onClick={onClose} sx={{ ml: 'auto' }}><X size={20} /></IconButton>
      </Box>

      <DialogContent>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {/* Account Information */}
          <Box>
            <Typography variant="subtitle1" sx={{ color: '#800020', fontWeight: 600, mb: 2 }}>
              Account Information
            </Typography>
            <Box sx={{ display: 'flex', gap: 4 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Mail size={16} color="#737373" />
                <Typography variant="body2" color="text.secondary">Email:</Typography>
                <Typography variant="body2" fontWeight="bold" color="text.secondary">{userEmail}</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <UserIcon size={16} color="#737373" />
                <Typography variant="body2" color="text.secondary">Role:</Typography>
                <Typography variant="body2" fontWeight="bold" color="text.secondary">{userRole}</Typography>
              </Box>
            </Box>
          </Box>

          <Divider />

          {/* Change Password */}
          <Box>
            <Typography variant="subtitle1" sx={{ color: '#800020', fontWeight: 600, mb: 2 }}>
              Change Password
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {passwordError && <Alert severity="error">{passwordError}</Alert>}
              <TextField
                label="Current Password"
                type="password"
                fullWidth
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                size="small"
              />
              <Box>
                <TextField
                  label="New Password"
                  type="password"
                  fullWidth
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  size="small"
                  helperText="Must be at least 6 characters"
                />
              </Box>
              <TextField
                label="Confirm New Password"
                type="password"
                fullWidth
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                size="small"
              />
              <Button
                variant="contained"
                onClick={handlePasswordChange}
                sx={{
                  bgcolor: '#800020',
                  width: 'fit-content',
                  '&:hover': { bgcolor: '#600018' }
                }}
                startIcon={<Lock size={16} />}
              >
                Update Password
              </Button>
            </Box>
          </Box>

          <Divider />

          {/* Danger Zone */}
          <Box>
            <Typography variant="subtitle1" sx={{ color: '#dc2626', fontWeight: 600, mb: 2 }}>
              Danger Zone
            </Typography>
            <Alert severity="warning" icon={<AlertTriangle size={20} />} sx={{ mb: 2, bgcolor: '#fef7eb', color: '#624617' }}>
              Deleting your account is permanent and cannot be undone. All your reports and data will be lost.
            </Alert>
            <Button
              variant="outlined"
              color="error"
              onClick={() => setDeleteConfirmOpen(true)}
              startIcon={<Trash2 size={16} />}
            >
              Delete Account
            </Button>
          </Box>
        </Box>
      </DialogContent>

      <Box sx={{ p: 2, display: 'flex', justifyContent: 'center' }}>
        <Button onClick={onClose} sx={{ color: '#800020' }}>Close</Button>
      </Box>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteConfirmOpen} onClose={() => setDeleteConfirmOpen(false)}>
        <DialogTitle>Delete Account?</DialogTitle>
        <DialogContent>
          <Typography>Are you sure you want to delete your account? This action cannot be undone.</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteConfirmOpen(false)}>Cancel</Button>
          <Button onClick={onDeleteAccount} color="error" variant="contained">Delete</Button>
        </DialogActions>
      </Dialog>
    </Dialog>
  );
}

export function ProfilePage({
  userEmail,
  userRole,
  items,
  notifications,
  onClaim,
  onLogout,
  onPasswordChange,
  onDeleteAccount,
}) {
  const [activeTab, setActiveTab] = useState(0);
  const [settingsOpen, setSettingsOpen] = useState(false);

  // Filter items
  const myItems = items.filter((item) => item.reportedBy === userEmail);
  const activeItems = myItems.filter(i => i.status === 'active' || !i.status); // Default to active if no status
  const pendingItems = myItems.filter(i => i.status === 'pending');
  const claimedItems = myItems.filter(i => i.status === 'claimed');

  const getTabItems = () => {
    switch (activeTab) {
      case 0: return activeItems;
      case 1: return pendingItems;
      case 2: return claimedItems;
      default: return [];
    }
  };

  const unreadNotifications = notifications.filter((n) => !n.read);

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>

        {/* Profile Header Card */}
        <Card sx={{ borderRadius: 3, boxShadow: '0px 1px 3px rgba(0,0,0,0.1)' }}>
          <CardContent sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3, flexWrap: 'wrap', gap: 2 }}>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Box
                  sx={{
                    width: 64,
                    height: 64,
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, rgba(128, 0, 32, 1) 0%, rgba(128, 0, 32, 0.8) 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <UserIcon size={32} color="white" />
                </Box>
                <Box>
                  <Typography variant="h5" sx={{ color: '#800020', fontWeight: 500 }}>
                    {userEmail?.split('@')[0] || 'User'}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                    <Mail size={14} color="#737373" />
                    <Typography variant="body2" color="text.secondary">{userEmail}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                    <UserIcon size={14} color="#737373" />
                    <Chip
                      label={userRole || 'Student'}
                      size="small"
                      sx={{
                        bgcolor: '#ffd700',
                        height: 24,
                        '& .MuiChip-label': { px: 1, fontSize: 13, fontWeight: 500 }
                      }}
                    />
                  </Box>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', gap: 1 }}>
                <Button
                  variant="outlined"
                  startIcon={<Settings size={16} />}
                  onClick={() => setSettingsOpen(true)}
                  sx={{
                    borderColor: '#e5e5e5',
                    color: '#800020',
                    '&:hover': { borderColor: '#800020', bgcolor: 'rgba(128,0,32,0.04)' }
                  }}
                >
                  Settings
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<LogOut size={16} />}
                  onClick={onLogout}
                  sx={{
                    borderColor: 'rgba(128,0,32,0.5)',
                    color: '#800020',
                    '&:hover': { borderColor: '#800020', bgcolor: 'rgba(128,0,32,0.04)' }
                  }}
                >
                  Logout
                </Button>
              </Box>
            </Box>

            {/* Stats */}
            <Grid container spacing={2}>
              <Grid item xs={12} sm={4}>
                <Box sx={{ bgcolor: 'rgba(248,248,248,0.5)', p: 2, borderRadius: 4 }}>
                  <Typography variant="h5" sx={{ color: '#800020' }}>{activeItems.length}</Typography>
                  <Typography variant="body2" color="text.secondary">Active Reports</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} sm={4}>
                <Box sx={{ bgcolor: 'rgba(248,248,248,0.5)', p: 2, borderRadius: 4 }}>
                  <Typography variant="h5" sx={{ color: '#ffd700' }}>{claimedItems.length}</Typography>
                  <Typography variant="body2" color="text.secondary">Claimed</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} sm={4}>
                <Box sx={{ bgcolor: 'rgba(248,248,248,0.5)', p: 2, borderRadius: 4 }}>
                  <Typography variant="h5" sx={{ color: '#800020' }}>{pendingItems.length}</Typography>
                  <Typography variant="body2" color="text.secondary">Pending</Typography>
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        {/* Notifications Card */}
        <Card sx={{ borderRadius: 3, boxShadow: '0px 1px 3px rgba(0,0,0,0.1)' }}>
          <CardContent sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
              <Bell size={20} />
              <Typography variant="h6" sx={{ fontWeight: 500 }}>Notifications</Typography>
              {unreadNotifications.length > 0 && (
                <Chip
                  label={unreadNotifications.length}
                  size="small"
                  sx={{ bgcolor: '#dc2626', color: 'white', height: 20, fontSize: 12 }}
                />
              )}
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {notifications.length === 0 ? (
                <Typography color="text.secondary">No notifications</Typography>
              ) : (
                notifications.slice(0, 3).map((notification, index) => (
                  <Alert
                    key={index}
                    severity="info"
                    icon={<Bell size={20} />}
                    sx={{
                      bgcolor: '#eff5fe',
                      '& .MuiAlert-icon': { color: 'primary.main', opacity: 0.9 }
                    }}
                  >
                    <Typography variant="body2" sx={{ color: '#273e62' }}>
                      {notification.message}
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#737373' }}>
                      {new Date(notification.date).toLocaleString()}
                    </Typography>
                  </Alert>
                ))
              )}
            </Box>
          </CardContent>
        </Card>

        {/* My Reports Card */}
        <Card sx={{ borderRadius: 3, boxShadow: '0px 1px 3px rgba(0,0,0,0.1)' }}>
          <CardContent sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
              <Package size={20} />
              <Typography variant="h6" sx={{ fontWeight: 500 }}>My Reports</Typography>
            </Box>

            <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
              <Tabs
                value={activeTab}
                onChange={(e, v) => setActiveTab(v)}
                sx={{
                  '& .MuiTab-root': { textTransform: 'none', minHeight: 48 },
                  '& .Mui-selected': { color: '#800020' },
                  '& .MuiTabs-indicator': { bgcolor: '#800020' }
                }}
              >
                <Tab label={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    Active
                    <Chip label={activeItems.length} size="small" sx={{ bgcolor: '#ffd700', height: 20, fontSize: 12 }} />
                  </Box>
                } />
                <Tab label={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    Pending
                    <Chip label={pendingItems.length} size="small" sx={{ bgcolor: '#ffd700', height: 20, fontSize: 12 }} />
                  </Box>
                } />
                <Tab label={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    Claimed
                    <Chip label={claimedItems.length} size="small" sx={{ bgcolor: '#ffd700', height: 20, fontSize: 12 }} />
                  </Box>
                } />
              </Tabs>
            </Box>

            <Box>
              {getTabItems().length === 0 ? (
                <Typography align="center" color="text.secondary" sx={{ py: 4 }}>
                  No {activeTab === 0 ? 'active' : activeTab === 1 ? 'pending' : 'claimed'} reports
                </Typography>
              ) : (
                <Grid container spacing={3}>
                  {getTabItems().map((item) => (
                    <Grid item xs={12} sm={6} md={4} key={item.id}>
                      <ItemCard
                        item={item}
                        onClaim={onClaim}
                        currentUserEmail={userEmail}
                        showClaimButton={false}
                      />
                    </Grid>
                  ))}
                </Grid>
              )}
            </Box>
          </CardContent>
        </Card>

      </Box>

      <AccountSettingsDialog
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        userEmail={userEmail}
        userRole={userRole}
        onPasswordChange={onPasswordChange}
        onDeleteAccount={onDeleteAccount}
      />
    </Container>
  );
}
