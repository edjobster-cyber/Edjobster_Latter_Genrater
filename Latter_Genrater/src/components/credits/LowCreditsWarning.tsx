// import React, { useState } from 'react';
// import { Alert, Button } from '@mui/material';
// import { Warning as WarningIcon } from '@mui/icons-material';
// import { useCredits } from '@/hooks/useCredits';
// import BuyCreditsDialog from './BuyCreditsDialog';

// const LowCreditsWarning: React.FC = () => {
//   const { remaining, isLow } = useCredits();
//   const [dialogOpen, setDialogOpen] = useState(false);

//   if (!isLow) return null;

//   return (
//     <>
//       <Alert
//         severity="warning"
//         icon={<WarningIcon />}
//         action={
//           <Button
//             color="warning"
//             size="small"
//             variant="outlined"
//             onClick={() => setDialogOpen(true)}
//             sx={{ fontWeight: 600 }}
//           >
//             Buy Now
//           </Button>
//         }
//         sx={{ mb: 2 }}
//       >
//         You have only {remaining} credit{remaining !== 1 ? 's' : ''} left.
//       </Alert>
//       <BuyCreditsDialog
//         open={dialogOpen}
//         onClose={() => setDialogOpen(false)}
//       />
//     </>
//   );
// };

// export default LowCreditsWarning;

import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  Box,
  Typography,
  Button,
  IconButton,
} from '@mui/material';
import {
  Close as CloseIcon,
  Warning as WarningIcon,
} from '@mui/icons-material';
import BuyCreditsDialog from './BuyCreditsDialog';
import { useCredits } from '@/hooks/useCredits';

interface LowCreditsWarningProps {
  open: boolean;
  onClose: () => void;
  remaining: number;
  isLow: boolean;
}

const LowCreditsWarning: React.FC<LowCreditsWarningProps> = ({ open, onClose, remaining, isLow }) => {
  const [buyDialogOpen, setBuyDialogOpen] = useState(false);

  const handleBuyCredits = () => {
    onClose();
    setBuyDialogOpen(true);
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={onClose}
        maxWidth="xs"
        fullWidth
        PaperProps={{
          sx: { borderRadius: 3 }
        }}
      >
        <IconButton
          onClick={onClose}
          sx={{ position: 'absolute', right: 8, top: 8 }}
        >
          <CloseIcon />
        </IconButton>

        <DialogContent sx={{ textAlign: 'center', py: 5, px: 4 }}>
          <Box
            sx={{
              width: 80,
              height: 80,
              borderRadius: '50%',
              bgcolor: 'error.50',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mx: 'auto',
              mb: 3,
            }}
          >
            <WarningIcon sx={{ fontSize: 40, color: 'error.main' }} />
          </Box>

          <Typography variant="h6" fontWeight={600} gutterBottom>
            You have only {remaining} credit{remaining !== 1 ? 's' : ''} left.
          </Typography>

          <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
            Purchase more credits to continue generating professional HR documents.
          </Typography>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Button
              variant="contained"
              size="large"
              onClick={handleBuyCredits}
              fullWidth
            >
              Buy Credits
            </Button>
            <Button
              variant="text"
              onClick={onClose}
              color="inherit"
            >
              Maybe Later
            </Button>
          </Box>
        </DialogContent>
      </Dialog>

      <BuyCreditsDialog
        open={buyDialogOpen}
        onClose={() => setBuyDialogOpen(false)}
      />
    </>
  );
};

export default LowCreditsWarning;
