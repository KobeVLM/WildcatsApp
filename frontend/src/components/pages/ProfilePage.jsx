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
import { ItemCard } from './ItemCard';
import {
  User as UserIcon,
  Mail,
  Bell,
  LogOut,
  Settings,
  Lock,
  Trash2,
  Package,
} from 'lucide-react';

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
  const [passwordDialogOpen, setPasswordDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');

  // Get user's reported items
  const myItems = items.filter((item) => item.reportedBy === userEmail);
  const unreadNotifications = notifications.filter((n) => !n.read);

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

    setPasswordDialogOpen(false);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  const handleDeleteAccount = () => {
    if (onDeleteAccount) {
      onDeleteAccount();
    }
    setDeleteDialogOpen(false);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        {/* Profile Header */}
        <Card>
          <CardContent sx={{ p: 4 }}>
            <Box sx={{ display: 'flex', gap: 3, alignItems: 'center', flexWrap: 'wrap' }}>
              <Box
                sx={{
                  width: 80,
                  height: 80,
                  bgcolor: 'primary.main',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <UserIcon size={40} color="white" />
              </Box>
              <Box sx={{ flexGrow: 1 }}>
                <Typography variant="h5" color="primary" gutterBottom>
                  {userEmail.split('@')[0]}
                </Typography>
                <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', mb: 1 }}>
                  <Mail size={16} color="#737373" />
                  <Typography variant="body2" color="text.secondary">
                    {userEmail}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Chip
                    label={userRole === 'admin' ? 'Administrator' : 'Student'}
                    size="small"
                    color={userRole === 'admin' ? 'secondary' : 'primary'}
                  />
                  {unreadNotifications.length > 0 && (
                    <Chip
                      icon={<Bell size={14} />}
                      label={`${unreadNotifications.length} new`}
                      size="small"
                      color="error"
                    />
                  )}
                </Box>
              </Box>
              <Button
                variant="outlined"
                color="error"
                startIcon={<LogOut size={16} />}
                onClick={onLogout}
              >
                Logout
              </Button>
            </Box>
          </CardContent>
        </Card>

        {/* Stats */}
        <Grid container spacing={2}>
          <Grid item xs={6} sm={3}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography variant="h5" color="primary">
                  {myItems.length}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Items Reported
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6} sm={3}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography variant="h5" color="error">
                  {myItems.filter((i) => i.type === 'lost').length}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Lost Items
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6} sm={3}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography variant="h5" sx={{ color: '#16a34a' }}>
                  {myItems.filter((i) => i.type === 'found').length}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Found Items
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6} sm={3}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography variant="h5" sx={{ color: '#3b82f6' }}>
                  {myItems.filter((i) => i.status === 'claimed').length}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Reunited
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Tabs */}
        <Card>
          <CardContent>
            <Tabs
              value={activeTab}
              onChange={(_, newValue) => setActiveTab(newValue)}
              sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}
            >
              <Tab
                label={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Package size={16} />
                    My Reports
                    <Chip label={myItems.length} size="small" color="secondary" />
                  </Box>
                }
              />
              <Tab
                label={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Settings size={16} />
                    Account Settings
                  </Box>
                }
              />
            </Tabs>

            {/* My Reports Tab */}
            {activeTab === 0 && (
              <>
                {myItems.length === 0 ? (
                  <Box sx={{ textAlign: 'center', py: 6 }}>
                    <Package size={48} color="#737373" style={{ marginBottom: 16 }} />
                    <Typography variant="body1" color="text.secondary" gutterBottom>
                      You haven't reported any items yet
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Report lost or found items to help reunite Wildcats with their belongings
                    </Typography>
                  </Box>
                ) : (
                  <Grid container spacing={3}>
                    {myItems.map((item) => (
                      <Grid item xs={12} sm={6} md={4} key={item.id}>
                        <ItemCard item={item} onClaim={onClaim} showClaimButton={false} />
                      </Grid>
                    ))}
                  </Grid>
                )}
              </>
            )}

            {/* Account Settings Tab */}
            {activeTab === 1 && (
              <Box sx={{ maxWidth: 480 }}>
                <Typography variant="h6" gutterBottom>
                  Security
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <Button
                    variant="outlined"
                    startIcon={<Lock size={16} />}
                    onClick={() => setPasswordDialogOpen(true)}
                    sx={{ justifyContent: 'flex-start' }}
                  >
                    Change Password
                  </Button>

                  <Box sx={{ mt: 3 }}>
                    <Typography variant="h6" gutterBottom color="error">
                      Danger Zone
                    </Typography>
                    <Alert severity="warning" sx={{ mb: 2 }}>
                      Deleting your account is permanent and cannot be undone. All your data will be lost.
                    </Alert>
                    <Button
                      variant="outlined"
                      color="error"
                      startIcon={<Trash2 size={16} />}
                      onClick={() => setDeleteDialogOpen(true)}
                    >
                      Delete Account
                    </Button>
                  </Box>
                </Box>
              </Box>
            )}
          </CardContent>
        </Card>

        {/* Password Change Dialog */}
        <Dialog open={passwordDialogOpen} onClose={() => setPasswordDialogOpen(false)} maxWidth="sm" fullWidth>
          <DialogTitle>Change Password</DialogTitle>
          <DialogContent>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
              <TextField
                fullWidth
                type="password"
                label="Current Password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
              />
              <TextField
                fullWidth
                type="password"
                label="New Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                helperText="Password must be at least 6 characters"
              />
              <TextField
                fullWidth
                type="password"
                label="Confirm New Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
              {passwordError && (
                <Alert severity="error">{passwordError}</Alert>
              )}
            </Box>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setPasswordDialogOpen(false)}>Cancel</Button>
            <Button
              onClick={handlePasswordChange}
              variant="contained"
              disabled={!currentPassword || !newPassword || !confirmPassword}
            >
              Change Password
            </Button>
          </DialogActions>
        </Dialog>

        {/* Delete Account Dialog */}
        <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)} maxWidth="sm" fullWidth>
          <DialogTitle>Delete Account</DialogTitle>
          <DialogContent>
            <Alert severity="error">
              <Typography variant="body2" sx={{ mb: 1 }}>
                <strong>This action cannot be undone!</strong>
              </Typography>
              <Typography variant="body2">
                Deleting your account will permanently remove:
              </Typography>
              <Box component="ul" sx={{ mt: 1, mb: 0 }}>
                <li>Your profile and personal information</li>
                <li>All items you've reported</li>
                <li>All claims you've submitted</li>
              </Box>
            </Alert>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleDeleteAccount} variant="contained" color="error">
              Permanently Delete Account
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Container>
  );
}
