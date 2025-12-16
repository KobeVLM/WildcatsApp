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
import Divider from '@mui/material/Divider';
import Alert from '@mui/material/Alert';
import { ItemCard } from '../common/ItemCard';
import {
  CheckCircle,
  XCircle,
  Clock,
  MessageCircle,
  User as UserIcon,
  Phone,
  MapPin,
  Tag,
  Mail,
  Calendar,
  Eye,
  AlertCircle
} from 'lucide-react';

export function ClaimManagementPage({
  userEmail,
  items,
  claims, // Claims on my items (incoming)
  myClaims, // Claims I've made (outgoing)
  onApproveClaim,
  onRejectClaim,
  onMarkAsReturned,
}) {
  const [mainTab, setMainTab] = useState(0); // 0: Claims on My Items, 1: My Claims
  const [incomingTab, setIncomingTab] = useState(0); // 0: Pending, 1: Approved, 2: Rejected
  const [outgoingTab, setOutgoingTab] = useState(0); // 0: Pending, 1: Approved, 2: Rejected
  const [selectedClaim, setSelectedClaim] = useState(null);
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);

  // --- Claims on My Items Logic ---
  // The backend already filters claims on my items, so no need to re-filter here
  // Just use the claims prop directly (which comes from getClaimsOnMyItems API)
  const myItemsClaims = claims;

  // Helper function to normalize status comparison (backend sends UPPERCASE)
  const normalizeStatus = (status) => status?.toLowerCase() || '';

  const incomingPending = myItemsClaims.filter((c) => normalizeStatus(c.status) === 'pending');
  const incomingApproved = myItemsClaims.filter((c) => normalizeStatus(c.status) === 'approved');
  const incomingRejected = myItemsClaims.filter((c) => normalizeStatus(c.status) === 'rejected');

  // --- My Claims Logic ---
  const outgoingPending = myClaims.filter((c) => normalizeStatus(c.status) === 'pending');
  const outgoingApproved = myClaims.filter((c) => normalizeStatus(c.status) === 'approved');
  const outgoingRejected = myClaims.filter((c) => normalizeStatus(c.status) === 'rejected');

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

  // Custom Tab Panel
  function CustomTabPanel(props) {
    const { children, value, index, ...other } = props;
    return (
      <div
        role="tabpanel"
        hidden={value !== index}
        id={`simple-tabpanel-${index}`}
        aria-labelledby={`simple-tab-${index}`}
        {...other}
      >
        {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
      </div>
    );
  }

  const renderIncomingClaimCard = (claim) => {
    const item = getItemForClaim(claim);
    if (!item) return null;

    return (
      <Card key={claim.id} sx={{ mb: 3, border: '1px solid #e5e5e5', boxShadow: 'none', borderRadius: 2 }}>
        <CardContent sx={{ p: 3 }}>
          {/* Header */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 500, color: '#1a1a1a', mb: 1 }}>
                {item.name}
              </Typography>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Chip
                  label={item.type === 'lost' ? 'Lost' : 'Found'}
                  size="small"
                  sx={{
                    bgcolor: item.type === 'lost' ? '#fee2e2' : '#dcfce7',
                    color: item.type === 'lost' ? '#dc2626' : '#16a34a',
                    fontWeight: 500,
                    borderRadius: 1
                  }}
                />
                <Chip
                  label={claim.status}
                  size="small"
                  sx={{
                    bgcolor: normalizeStatus(claim.status) === 'pending' ? '#fef3c7' : normalizeStatus(claim.status) === 'approved' ? '#dcfce7' : '#fee2e2',
                    color: normalizeStatus(claim.status) === 'pending' ? '#d97706' : normalizeStatus(claim.status) === 'approved' ? '#16a34a' : '#dc2626',
                    fontWeight: 500,
                    borderRadius: 1,
                    textTransform: 'capitalize'
                  }}
                />
              </Box>
            </Box>
          </Box>

          {/* Details Grid */}
          <Grid container spacing={4} sx={{ mb: 3 }}>
            {/* Column 1: Claimant Info */}
            <Grid item xs={12} md={6}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <UserIcon size={18} color="#737373" />
                  <Typography variant="body2" color="text.primary">
                    <span style={{ color: '#737373' }}>Claimant:</span> {claim.claimantName}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Mail size={18} color="#737373" />
                  <Typography variant="body2" color="text.primary">
                    {claim.claimantEmail}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Calendar size={18} color="#737373" />
                  <Typography variant="body2" color="text.primary">
                    <span style={{ color: '#737373' }}>Claimed:</span> {new Date(claim.createdAt).toLocaleDateString()}
                  </Typography>
                </Box>
              </Box>
            </Grid>

            {/* Column 2: Item Info */}
            <Grid item xs={12} md={6}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Tag size={18} color="#737373" />
                  <Typography variant="body2" color="text.primary">
                    {item.category || 'Uncategorized'}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <MapPin size={18} color="#737373" />
                  <Typography variant="body2" color="text.primary">
                    {item.location}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Phone size={18} color="#737373" />
                  <Typography variant="body2" color="text.primary">
                    {claim.contactInfo}
                  </Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>

          <Divider sx={{ my: 2 }} />

          {/* Verification Answer */}
          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle2" sx={{ color: '#1a1a1a', fontWeight: 600, mb: 0.5 }}>
              Verification Answer:
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
              "{claim.answer}"
            </Typography>
          </Box>

          {/* Rejection Reason (if rejected) */}
          {normalizeStatus(claim.status) === 'rejected' && claim.rejectionReason && (
            <Box sx={{ mb: 3, p: 2, bgcolor: '#fee2e2', borderRadius: 1 }}>
              <Typography variant="subtitle2" sx={{ color: '#dc2626', fontWeight: 600, mb: 0.5 }}>
                Rejection Reason:
              </Typography>
              <Typography variant="body2" color="text.primary">
                {claim.rejectionReason}
              </Typography>
            </Box>
          )}

          {/* Actions */}
          {normalizeStatus(claim.status) === 'pending' && (
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button
                variant="outlined"
                startIcon={<Eye size={16} />}
                onClick={() => handleViewDetails(claim)}
                sx={{
                  color: '#800020',
                  borderColor: 'rgba(128,0,32,0.5)',
                  textTransform: 'none',
                  fontWeight: 500,
                  borderRadius: 2,
                  px: 2,
                  '&:hover': {
                    borderColor: '#800020',
                    bgcolor: 'rgba(128,0,32,0.04)'
                  }
                }}
              >
                View Details
              </Button>
              <Button
                variant="contained"
                startIcon={<CheckCircle size={16} />}
                onClick={() => onApproveClaim(claim.id)}
                sx={{
                  bgcolor: '#16a34a',
                  color: 'white',
                  textTransform: 'none',
                  fontWeight: 500,
                  borderRadius: 2,
                  px: 2,
                  boxShadow: '0px 3px 1px -2px rgba(0,0,0,0.2), 0px 2px 2px 0px rgba(0,0,0,0.14), 0px 1px 5px 0px rgba(0,0,0,0.12)',
                  '&:hover': { bgcolor: '#15803d' }
                }}
              >
                Approve
              </Button>
              <Button
                variant="contained"
                startIcon={<XCircle size={16} />}
                onClick={() => handleReject(claim)}
                sx={{
                  bgcolor: '#dc2626',
                  color: 'white',
                  textTransform: 'none',
                  fontWeight: 500,
                  borderRadius: 2,
                  px: 2,
                  boxShadow: '0px 3px 1px -2px rgba(0,0,0,0.2), 0px 2px 2px 0px rgba(0,0,0,0.14), 0px 1px 5px 0px rgba(0,0,0,0.12)',
                  '&:hover': { bgcolor: '#b91c1c' }
                }}
              >
                Reject
              </Button>
            </Box>
          )}
        </CardContent>
      </Card>
    );
  };

  const renderOutgoingClaimCard = (claim) => {
    const item = getItemForClaim(claim);
    if (!item) return null;

    return (
      <Card key={claim.id} sx={{ mb: 2, borderRadius: 3, boxShadow: '0px 1px 3px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
        <Box sx={{ p: 2, pb: 0 }}>
          {/* Header */}
          <Box sx={{ mb: 2 }}>
            <Typography sx={{ fontSize: 20, fontWeight: 500, color: '#800020', mb: 1 }}>
              {item.name}
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Box sx={{
                bgcolor: item.type === 'lost' ? '#dc2626' : '#16a34a',
                color: 'white',
                borderRadius: 1.5,
                px: 1,
                py: 0.5,
                fontSize: 13,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {item.type === 'lost' ? 'Lost' : 'Found'}
              </Box>
              <Box sx={{
                bgcolor: normalizeStatus(claim.status) === 'pending' ? '#f59e0b' : normalizeStatus(claim.status) === 'approved' ? '#16a34a' : '#dc2626',
                color: normalizeStatus(claim.status) === 'pending' ? 'rgba(0,0,0,0.87)' : 'white',
                borderRadius: 1.5,
                px: 1,
                py: 0.5,
                fontSize: 13,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textTransform: 'capitalize'
              }}>
                {claim.status}
              </Box>
            </Box>
          </Box>

          {/* Info */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <UserIcon size={16} color="#737373" />
              <Typography sx={{ fontSize: 14, color: '#737373' }}>
                Owner: {item.reportedBy.split('@')[0]}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Calendar size={16} color="#737373" />
              <Typography sx={{ fontSize: 14, color: '#737373' }}>
                Claimed on: {new Date(claim.createdAt).toLocaleDateString()}
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Status Box */}
        {normalizeStatus(claim.status) === 'pending' && (
          <Box sx={{ bgcolor: '#fef3c7', p: 2 }}>
            <Box sx={{ display: 'flex', gap: 0.5 }}>
              <Typography sx={{ fontSize: 14, fontWeight: 'bold', color: '#92400e' }}>
                Pending Review:
              </Typography>
              <Typography sx={{ fontSize: 14, color: '#92400e' }}>
                Waiting for owner's approval
              </Typography>
            </Box>
          </Box>
        )}

        {normalizeStatus(claim.status) === 'approved' && (
          <Box sx={{ bgcolor: '#dcfce7', p: 2 }}>
            <Typography sx={{ fontSize: 14, fontWeight: 'bold', color: '#16a34a', mb: 0.5 }}>
              Your claim has been approved!
            </Typography>
            <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
              <Typography sx={{ fontSize: 14, color: '#737373' }}>
                Contact the owner at:
              </Typography>
              <Typography sx={{ fontSize: 14, fontWeight: 'bold', color: '#737373' }}>
                {item.reportedBy}
              </Typography>
            </Box>
          </Box>
        )}

        {normalizeStatus(claim.status) === 'rejected' && (
          <Box sx={{ bgcolor: '#fee2e2', p: 2 }}>
            <Typography sx={{ fontSize: 14, fontWeight: 'bold', color: '#dc2626', mb: 0.5 }}>
              Your claim was rejected
            </Typography>
            <Box sx={{ display: 'flex', gap: 0.5 }}>
              <Typography sx={{ fontSize: 14, color: '#737373' }}>
                Reason: {claim.rejectionReason || 'No reason provided.'}
              </Typography>
            </Box>
          </Box>
        )}
      </Card>
    );
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Main Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 4 }}>
        <Tabs
          value={mainTab}
          onChange={(_, v) => setMainTab(v)}
          sx={{
            '& .MuiTab-root': {
              textTransform: 'none',
              fontSize: '1rem',
              fontWeight: 500,
              color: '#737373',
              minHeight: 48,
            },
            '& .Mui-selected': {
              color: '#800020 !important',
            },
            '& .MuiTabs-indicator': {
              backgroundColor: '#800020',
              height: 2,
            },
          }}
        >
          <Tab
            label={
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                Claims on My Items
                <Box sx={{
                  bgcolor: '#f59e0b',
                  color: 'white',
                  borderRadius: 1,
                  px: 0.8,
                  py: 0.2,
                  fontSize: '0.75rem',
                  fontWeight: 'bold'
                }}>
                  {incomingPending.length}
                </Box>
              </Box>
            }
          />
          <Tab label="My Claims" />
        </Tabs>
      </Box>

      {/* Tab Content */}
      <CustomTabPanel value={mainTab} index={0}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
          <Tabs value={incomingTab} onChange={(_, v) => setIncomingTab(v)}>
            <Tab label={`Pending (${incomingPending.length})`} />
            <Tab label={`Approved (${incomingApproved.length})`} />
            <Tab label={`Rejected (${incomingRejected.length})`} />
          </Tabs>
        </Box>

        {/* Pending Section */}
        {incomingTab === 0 && (
          <Box sx={{ mb: 6 }}>
            {incomingPending.length === 0 ? (
              <Typography color="text.secondary" sx={{ fontStyle: 'italic' }}>No pending claims.</Typography>
            ) : (
              incomingPending.map(renderIncomingClaimCard)
            )}
          </Box>
        )}

        {/* Approved Section */}
        {incomingTab === 1 && (
          <Box sx={{ mb: 6 }}>
            {incomingApproved.length === 0 ? (
              <Typography color="text.secondary" sx={{ fontStyle: 'italic' }}>No approved claims.</Typography>
            ) : (
              incomingApproved.map(renderIncomingClaimCard)
            )}
          </Box>
        )}

        {/* Rejected Section */}
        {incomingTab === 2 && (
          <Box sx={{ mb: 6 }}>
            {incomingRejected.length === 0 ? (
              <Typography color="text.secondary" sx={{ fontStyle: 'italic' }}>No rejected claims.</Typography>
            ) : (
              incomingRejected.map(renderIncomingClaimCard)
            )}
          </Box>
        )}
      </CustomTabPanel>

      <CustomTabPanel value={mainTab} index={1}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
          <Tabs value={outgoingTab} onChange={(_, v) => setOutgoingTab(v)}>
            <Tab label={`Pending (${outgoingPending.length})`} />
            <Tab label={`Approved (${outgoingApproved.length})`} />
            <Tab label={`Rejected (${outgoingRejected.length})`} />
          </Tabs>
        </Box>

        {/* Pending Section */}
        {outgoingTab === 0 && (
          <Box sx={{ mb: 6 }}>
            {outgoingPending.length === 0 ? (
              <Typography color="text.secondary" sx={{ fontStyle: 'italic' }}>No pending claims.</Typography>
            ) : (
              outgoingPending.map(renderOutgoingClaimCard)
            )}
          </Box>
        )}

        {/* Approved Section */}
        {outgoingTab === 1 && (
          <Box sx={{ mb: 6 }}>
            {outgoingApproved.length === 0 ? (
              <Typography color="text.secondary" sx={{ fontStyle: 'italic' }}>No approved claims.</Typography>
            ) : (
              outgoingApproved.map(renderOutgoingClaimCard)
            )}
          </Box>
        )}

        {/* Rejected Section */}
        {outgoingTab === 2 && (
          <Box sx={{ mb: 6 }}>
            {outgoingRejected.length === 0 ? (
              <Typography color="text.secondary" sx={{ fontStyle: 'italic' }}>No rejected claims.</Typography>
            ) : (
              outgoingRejected.map(renderOutgoingClaimCard)
            )}
          </Box>
        )}
      </CustomTabPanel>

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
      <Dialog
        open={detailsDialogOpen}
        onClose={() => setDetailsDialogOpen(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 2,
            boxShadow: '0px 11px 15px -7px rgba(0,0,0,0.2), 0px 24px 38px 3px rgba(0,0,0,0.14), 0px 9px 46px 8px rgba(0,0,0,0.12)'
          }
        }}
      >
        <DialogTitle sx={{ fontSize: 20, fontWeight: 500, color: '#1a1a1a', p: 3, pb: 2 }}>
          Claim Details
        </DialogTitle>
        <DialogContent sx={{ p: 3 }}>
          {selectedClaim && (() => {
            const item = getItemForClaim(selectedClaim);
            if (!item) return <Typography>Item not found</Typography>;

            return (
              <Box>
                {/* Item Name */}
                <Typography sx={{ fontSize: 20, fontWeight: 500, color: '#800020', mb: 0.5 }}>
                  {item.name}
                </Typography>
                <Typography sx={{ fontSize: 14, color: '#737373', mb: 2 }}>
                  {item.description}
                </Typography>

                <Divider sx={{ mb: 3 }} />

                {/* Details Grid */}
                <Grid container spacing={3} sx={{ mb: 3 }}>
                  {/* Column 1 */}
                  <Grid item xs={12} md={4}>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                      <Box>
                        <Typography sx={{ fontSize: 14, fontWeight: 'bold', color: '#1a1a1a' }}>
                          Category:
                        </Typography>
                        <Typography sx={{ fontSize: 14, color: '#1a1a1a' }}>
                          {item.category}
                        </Typography>
                      </Box>
                      <Box>
                        <Typography sx={{ fontSize: 14, fontWeight: 'bold', color: '#1a1a1a' }}>
                          Location:
                        </Typography>
                        <Typography sx={{ fontSize: 14, color: '#1a1a1a' }}>
                          {item.location}
                        </Typography>
                      </Box>
                      <Box>
                        <Typography sx={{ fontSize: 14, fontWeight: 'bold', color: '#1a1a1a' }}>
                          Date:
                        </Typography>
                        <Typography sx={{ fontSize: 14, color: '#1a1a1a' }}>
                          {new Date(item.dateReported).toLocaleDateString()}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>

                  {/* Column 2 */}
                  <Grid item xs={12} md={8}>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                      <Box>
                        <Typography sx={{ fontSize: 14, fontWeight: 'bold', color: '#1a1a1a' }}>
                          Claimant:
                        </Typography>
                        <Typography sx={{ fontSize: 14, color: '#1a1a1a' }}>
                          {selectedClaim.claimantName}
                        </Typography>
                      </Box>
                      <Box>
                        <Typography sx={{ fontSize: 14, fontWeight: 'bold', color: '#1a1a1a' }}>
                          Email:
                        </Typography>
                        <Typography sx={{ fontSize: 14, color: '#1a1a1a' }}>
                          {selectedClaim.claimantEmail}
                        </Typography>
                      </Box>
                      <Box>
                        <Typography sx={{ fontSize: 14, fontWeight: 'bold', color: '#1a1a1a' }}>
                          Contact:
                        </Typography>
                        <Typography sx={{ fontSize: 14, color: '#1a1a1a' }}>
                          {selectedClaim.contactInfo}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                </Grid>

                <Divider sx={{ mb: 3 }} />

                {/* Verification Answer */}
                <Box>
                  <Typography sx={{ fontSize: 14, fontWeight: 'bold', color: '#1a1a1a', mb: 1 }}>
                    Verification Answer:
                  </Typography>
                  <Box sx={{ bgcolor: '#f5f5f5', p: 2, borderRadius: 1 }}>
                    <Typography sx={{ fontSize: 14, color: '#1a1a1a' }}>
                      {selectedClaim.answer}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            );
          })()}
        </DialogContent>
        <DialogActions sx={{ p: 3, pt: 0, justifyContent: 'center' }}>
          <Button
            onClick={() => setDetailsDialogOpen(false)}
            sx={{
              color: '#800020',
              fontWeight: 500,
              textTransform: 'none',
              fontSize: 14
            }}
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}
