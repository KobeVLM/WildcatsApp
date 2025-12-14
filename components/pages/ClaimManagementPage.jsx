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
import Grid from '@mui/material/Grid';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';
import Alert from '@mui/material/Alert';
import { ItemCard } from './ItemCard';
import {
  ClipboardList,
  CheckCircle,
  XCircle,
  Clock,
  MessageCircle,
  User as UserIcon,
  Calendar,
  Phone,
} from 'lucide-react';

export function ClaimManagementPage({
  userEmail,
  items,
  claims,
  onApproveClaim,
  onRejectClaim,
  onMarkAsReturned,
}) {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedClaim, setSelectedClaim] = useState(null);
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);

  // Get claims for items reported by the current user
  const myItemsClaims = claims.filter((claim) => {
    const item = items.find((i) => i.id === claim.itemId);
    return item?.reportedBy === userEmail;
  });

  const pendingClaims = myItemsClaims.filter((c) => c.status === 'pending');
  const approvedClaims = myItemsClaims.filter((c) => c.status === 'approved');
  const rejectedClaims = myItemsClaims.filter((c) => c.status === 'rejected');

  const getItemForClaim = (claim) => {
    return items.find((i) => i.id === claim.itemId);
  };

  const handleReject = (claim) => {
    setSelectedClaim(claim);
    setRejectReason('');
    setRejectDialogOpen(true);
  };

  const confirmReject = () => {
    if (selectedClaim && rejectReason.trim()) {
      onRejectClaim(selectedClaim.id, rejectReason);
      setRejectDialogOpen(false);
      setSelectedClaim(null);
      setRejectReason('');
    }
  };

  const handleViewDetails = (claim) => {
    setSelectedClaim(claim);
    setDetailsDialogOpen(true);
  };

  const renderClaimCard = (claim) => {
    const item = getItemForClaim(claim);
    if (!item) return null;

    return (
      <Card key={claim.id} sx={{ mb: 2 }}>
        <CardContent>
          <Box sx={{ display: 'flex', gap: 3, flexDirection: { xs: 'column', sm: 'row' } }}>
            {/* Item Preview */}
            <Box sx={{ flexShrink: 0, width: { xs: '100%', sm: 128 } }}>
              <Box
                sx={{
                  width: '100%',
                  height: 128,
                  bgcolor: '#f8f8f8',
                  borderRadius: 2,
                  overflow: 'hidden',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {item.imageUrl ? (
                  <Box
                    component="img"
                    src={item.imageUrl}
                    alt={item.name}
                    sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                ) : (
                  <Typography sx={{ fontSize: '2.5rem' }}>📦</Typography>
                )}
              </Box>
            </Box>

            {/* Claim Details */}
            <Box sx={{ flexGrow: 1 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                <Box>
                  <Typography variant="h6" color="primary">
                    {item.name}
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1, mt: 0.5 }}>
                    <Chip
                      label={item.type}
                      size="small"
                      sx={{
                        bgcolor: item.type === 'lost' ? 'error.main' : 'success.main',
                        color: 'white',
                      }}
                    />
                    <Chip
                      label={claim.status}
                      size="small"
                      color={
                        claim.status === 'pending'
                          ? 'warning'
                          : claim.status === 'approved'
                          ? 'success'
                          : 'error'
                      }
                    />
                  </Box>
                </Box>
                <Typography variant="caption" color="text.secondary">
                  {new Date(claim.createdAt).toLocaleDateString()}
                </Typography>
              </Box>

              {/* Claimant Info */}
              <Box sx={{ mb: 2, p: 1.5, bgcolor: '#f8f8f8', borderRadius: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                  <UserIcon size={16} color="#737373" />
                  <Typography variant="body2">
                    <strong>Claimant:</strong> {claim.claimantName}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                  <Phone size={16} color="#737373" />
                  <Typography variant="body2">
                    <strong>Contact:</strong> {claim.contactInfo}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                  <MessageCircle size={16} color="#737373" style={{ marginTop: 2 }} />
                  <Typography variant="body2">
                    <strong>Answer:</strong> {claim.answer}
                  </Typography>
                </Box>
              </Box>

              {/* Actions */}
              {claim.status === 'pending' && (
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button
                    variant="contained"
                    size="small"
                    startIcon={<CheckCircle size={16} />}
                    onClick={() => onApproveClaim(claim.id)}
                    sx={{ bgcolor: '#16a34a', '&:hover': { bgcolor: '#15803d' } }}
                  >
                    Approve
                  </Button>
                  <Button
                    variant="contained"
                    color="error"
                    size="small"
                    startIcon={<XCircle size={16} />}
                    onClick={() => handleReject(claim)}
                  >
                    Reject
                  </Button>
                  <Button
                    variant="outlined"
                    size="small"
                    onClick={() => handleViewDetails(claim)}
                  >
                    View Details
                  </Button>
                </Box>
              )}

              {claim.status === 'approved' && (
                <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                  <Alert severity="success" sx={{ py: 0.5 }}>
                    Claim approved! Contact the claimant to arrange item handover.
                  </Alert>
                  {item.status !== 'claimed' && (
                    <Button
                      variant="contained"
                      size="small"
                      onClick={() => onMarkAsReturned(item.id)}
                    >
                      Mark as Returned
                    </Button>
                  )}
                </Box>
              )}

              {claim.status === 'rejected' && claim.rejectionReason && (
                <Alert severity="error" sx={{ py: 0.5 }}>
                  <strong>Rejection reason:</strong> {claim.rejectionReason}
                </Alert>
              )}
            </Box>
          </Box>
        </CardContent>
      </Card>
    );
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box
            sx={{
              width: 48,
              height: 48,
              bgcolor: 'primary.main',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ClipboardList size={24} color="white" />
          </Box>
          <Box>
            <Typography variant="h4" color="primary">
              Claims Management
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Review claims for your reported items
            </Typography>
          </Box>
        </Box>

        {/* Stats */}
        <Grid container spacing={2}>
          <Grid item xs={6} sm={3}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography variant="h5" color="primary">
                  {myItemsClaims.length}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Total Claims
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6} sm={3}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography variant="h5" sx={{ color: '#f59e0b' }}>
                  {pendingClaims.length}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Pending
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6} sm={3}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography variant="h5" sx={{ color: '#16a34a' }}>
                  {approvedClaims.length}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Approved
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6} sm={3}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography variant="h5" sx={{ color: '#dc2626' }}>
                  {rejectedClaims.length}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Rejected
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Pending Alert */}
        {pendingClaims.length > 0 && (
          <Alert
            icon={<Clock size={20} />}
            severity="warning"
            sx={{
              bgcolor: 'rgba(245, 158, 11, 0.1)',
              border: '1px solid rgba(245, 158, 11, 0.2)',
            }}
          >
            You have {pendingClaims.length} pending {pendingClaims.length === 1 ? 'claim' : 'claims'} awaiting your review
          </Alert>
        )}

        {/* Claims Tabs */}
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
                    Pending
                    <Chip label={pendingClaims.length} size="small" color="secondary" />
                  </Box>
                }
              />
              <Tab
                label={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    Approved
                    <Chip label={approvedClaims.length} size="small" color="secondary" />
                  </Box>
                }
              />
              <Tab
                label={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    Rejected
                    <Chip label={rejectedClaims.length} size="small" color="secondary" />
                  </Box>
                }
              />
            </Tabs>

            {/* Tab Content */}
            {activeTab === 0 && (
              <>
                {pendingClaims.length === 0 ? (
                  <Box sx={{ textAlign: 'center', py: 6 }}>
                    <Clock size={48} color="#737373" style={{ marginBottom: 16 }} />
                    <Typography variant="body1" color="text.secondary">
                      No pending claims to review
                    </Typography>
                  </Box>
                ) : (
                  pendingClaims.map(renderClaimCard)
                )}
              </>
            )}

            {activeTab === 1 && (
              <>
                {approvedClaims.length === 0 ? (
                  <Box sx={{ textAlign: 'center', py: 6 }}>
                    <CheckCircle size={48} color="#737373" style={{ marginBottom: 16 }} />
                    <Typography variant="body1" color="text.secondary">
                      No approved claims yet
                    </Typography>
                  </Box>
                ) : (
                  approvedClaims.map(renderClaimCard)
                )}
              </>
            )}

            {activeTab === 2 && (
              <>
                {rejectedClaims.length === 0 ? (
                  <Box sx={{ textAlign: 'center', py: 6 }}>
                    <XCircle size={48} color="#737373" style={{ marginBottom: 16 }} />
                    <Typography variant="body1" color="text.secondary">
                      No rejected claims
                    </Typography>
                  </Box>
                ) : (
                  rejectedClaims.map(renderClaimCard)
                )}
              </>
            )}
          </CardContent>
        </Card>

        {/* Reject Dialog */}
        <Dialog open={rejectDialogOpen} onClose={() => setRejectDialogOpen(false)} maxWidth="sm" fullWidth>
          <DialogTitle>Reject Claim</DialogTitle>
          <DialogContent>
            <Alert severity="warning" sx={{ mb: 2 }}>
              Please provide a reason for rejecting this claim. This will be shared with the claimant.
            </Alert>
            <TextField
              fullWidth
              multiline
              rows={4}
              label="Rejection Reason"
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              placeholder="e.g., The description doesn't match the item, Unable to verify ownership..."
              required
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setRejectDialogOpen(false)}>Cancel</Button>
            <Button
              onClick={confirmReject}
              variant="contained"
              color="error"
              disabled={!rejectReason.trim()}
            >
              Reject Claim
            </Button>
          </DialogActions>
        </Dialog>

        {/* Details Dialog */}
        <Dialog open={detailsDialogOpen} onClose={() => setDetailsDialogOpen(false)} maxWidth="md" fullWidth>
          <DialogTitle>Claim Details</DialogTitle>
          <DialogContent>
            {selectedClaim && (
              <Box sx={{ display: 'flex', gap: 3, flexDirection: { xs: 'column', md: 'row' } }}>
                {/* Item Details */}
                <Box sx={{ flex: 1 }}>
                  <Typography variant="h6" gutterBottom>
                    Item Information
                  </Typography>
                  {(() => {
                    const item = getItemForClaim(selectedClaim);
                    if (!item) return <Typography>Item not found</Typography>;
                    return (
                      <ItemCard item={item} onClaim={() => {}} showClaimButton={false} />
                    );
                  })()}
                </Box>

                {/* Claim Details */}
                <Box sx={{ flex: 1 }}>
                  <Typography variant="h6" gutterBottom>
                    Claim Information
                  </Typography>
                  <Card variant="outlined">
                    <CardContent>
                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        <Box>
                          <Typography variant="caption" color="text.secondary">
                            Claimant
                          </Typography>
                          <Typography variant="body1">{selectedClaim.claimantName}</Typography>
                          <Typography variant="body2" color="text.secondary">
                            {selectedClaim.claimantEmail}
                          </Typography>
                        </Box>
                        <Box>
                          <Typography variant="caption" color="text.secondary">
                            Contact Information
                          </Typography>
                          <Typography variant="body1">{selectedClaim.contactInfo}</Typography>
                        </Box>
                        <Box>
                          <Typography variant="caption" color="text.secondary">
                            Verification Answer
                          </Typography>
                          <Typography variant="body1">{selectedClaim.answer}</Typography>
                        </Box>
                        <Box>
                          <Typography variant="caption" color="text.secondary">
                            Submitted
                          </Typography>
                          <Typography variant="body1">
                            {new Date(selectedClaim.createdAt).toLocaleString()}
                          </Typography>
                        </Box>
                        <Box>
                          <Typography variant="caption" color="text.secondary">
                            Status
                          </Typography>
                          <Box sx={{ mt: 0.5 }}>
                            <Chip
                              label={selectedClaim.status}
                              color={
                                selectedClaim.status === 'pending'
                                  ? 'warning'
                                  : selectedClaim.status === 'approved'
                                  ? 'success'
                                  : 'error'
                              }
                            />
                          </Box>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>
                </Box>
              </Box>
            )}
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setDetailsDialogOpen(false)}>Close</Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Container>
  );
}
