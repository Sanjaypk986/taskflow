import { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Grow from '@mui/material/Grow';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined';
import CloseIcon from '@mui/icons-material/Close';
import TaskForm from './TaskForm.jsx';

function TaskDialog({
  open,
  onClose,
  title = 'Create Task',
  subtitle = 'Add details to create a new task',
  defaultValues,
  onSubmit,
  submitLabel = 'Save Task',
}) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('sm'));
  const [pendingData, setPendingData] = useState(null);
  const [updating, setUpdating] = useState(false);

  const handleFormSubmit = async (data) => {
    // When editing (defaultValues provided), ask for confirmation before updating.
    if (defaultValues) {
      setPendingData(data);
      return;
    }

    await onSubmit(data);
  };

  const handleConfirmUpdate = async () => {
    if (!pendingData) return;

    try {
      setUpdating(true);
      await onSubmit(pendingData);
      setPendingData(null);
    } finally {
      setUpdating(false);
    }
  };

  const handleDialogClose = () => {
    if (updating) return;
    setPendingData(null);
    onClose();
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={handleDialogClose}
        fullWidth
        maxWidth="sm"
        fullScreen={fullScreen}
        slots={{ transition: Grow }}
        slotProps={{
          paper: {
            sx: {
              borderRadius: fullScreen ? 0 : 3,
              overflow: 'hidden',
            },
          },
        }}
      >
        <DialogTitle
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
            color: '#FFFFFF',
            py: 2,
            px: 3,
          }}
        >
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Box
              sx={{
                width: 38,
                height: 38,
                flexShrink: 0,
                borderRadius: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: 'rgba(255, 255, 255, 0.18)',
              }}
            >
              <AssignmentOutlinedIcon fontSize="small" sx={{ color: '#FFFFFF' }} />
            </Box>
            <Box>
              <Typography variant="h6" component="span" fontWeight={700} color="inherit" sx={{ display: 'block', lineHeight: 1.25 }}>
                {title}
              </Typography>
              <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.85)', display: 'block' }}>
                {subtitle}
              </Typography>
            </Box>
          </Stack>

          <IconButton
            onClick={handleDialogClose}
            aria-label="Close dialog"
            size="small"
            sx={{
              color: '#FFFFFF',
              bgcolor: 'rgba(255, 255, 255, 0.16)',
              '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.28)' },
            }}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </DialogTitle>

        <DialogContent
          sx={{
            px: { xs: 2.5, sm: 3.5 },
            pb: { xs: 2.5, sm: 3.5 },
            '&.MuiDialogContent-root': { pt: { xs: 3, sm: 3.5 } },
          }}
        >
          {/* Unmounting when closed resets TaskForm back to default values */}
          {open && (
            <TaskForm
              defaultValues={defaultValues}
              onSubmit={handleFormSubmit}
              onCancel={handleDialogClose}
              submitLabel={submitLabel}
            />
          )}
        </DialogContent>
      </Dialog>

      <Dialog
        open={Boolean(pendingData)}
        onClose={() => !updating && setPendingData(null)}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle>Update Task</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            Are you sure you want to update &quot;{pendingData?.title}&quot;?
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button variant="outlined" disabled={updating} onClick={() => setPendingData(null)}>
            Cancel
          </Button>
          <Button
            variant="contained"
            disabled={updating}
            startIcon={updating ? <CircularProgress size={16} color="inherit" /> : null}
            onClick={handleConfirmUpdate}
          >
            {updating ? 'Updating...' : 'Update'}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default TaskDialog;
