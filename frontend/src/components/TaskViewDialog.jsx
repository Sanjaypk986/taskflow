import moment from 'moment';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Divider from '@mui/material/Divider';
import Grow from '@mui/material/Grow';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import CloseIcon from '@mui/icons-material/Close';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';

const priorityColors = {
  Low: 'success',
  Medium: 'warning',
  High: 'error',
};

const statusColors = {
  Pending: 'warning',
  'In Progress': 'info',
  Completed: 'success',
};

function TaskViewDialog({ task, onClose, onEdit }) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Dialog
      open={Boolean(task)}
      onClose={onClose}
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
          background: (theme) => theme.palette.bannerGradient,
          color: '#FFFFFF',
          py: 2,
          px: 3,
        }}
      >
        <Typography variant="h6" component="span" fontWeight={700} color="inherit">
          Task Details
        </Typography>
        <IconButton
          onClick={onClose}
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

      {task && (
        <>
          <DialogContent
            sx={{
              px: { xs: 2.5, sm: 3.5 },
              pb: 2.5,
              '&.MuiDialogContent-root': { pt: { xs: 3, sm: 3.5 } },
            }}
          >
            <Stack spacing={2.25}>
              <Box>
                <Typography variant="h6" component="h2" sx={{ wordBreak: 'break-word', mb: 1 }}>
                  {task.title}
                </Typography>
                <Stack direction="row" spacing={1}>
                  <Chip
                    label={task.priority}
                    size="small"
                    variant="outlined"
                    sx={{
                      color: (t) => t.palette.taskPriority[task.priority] || 'text.primary',
                      borderColor: (t) => t.palette.taskPriority[task.priority] || 'divider',
                    }}
                  />
                  <Chip
                    label={task.status}
                    size="small"
                    color={statusColors[task.status] || 'default'}
                    variant="outlined"
                  />
                </Stack>
              </Box>

              <Divider />

              <Box>
                <Typography variant="caption" color="text.secondary" fontWeight={600} sx={{ display: 'block', mb: 0.5, textTransform: 'uppercase' }}>
                  Description
                </Typography>
                <Typography variant="body2" color="text.primary" sx={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                  {task.description}
                </Typography>
              </Box>

              <Divider />

              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' },
                  gap: 2,
                }}
              >
                <Box>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                    Due date
                  </Typography>
                  <Typography variant="body2" fontWeight={500}>
                    {moment(Number(task.due_date)).utcOffset(330).format('MMM D, YYYY')}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                    Created
                  </Typography>
                  <Typography variant="body2" fontWeight={500}>
                    {moment(Number(task.created_at)).utcOffset(330).format('MMM D, YYYY, h:mm A')}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                    Updated
                  </Typography>
                  <Typography variant="body2" fontWeight={500}>
                    {moment(Number(task.updated_at)).utcOffset(330).format('MMM D, YYYY, h:mm A')}
                  </Typography>
                </Box>
              </Box>
            </Stack>
          </DialogContent>

          <DialogActions sx={{ px: { xs: 2.5, sm: 3.5 }, pb: 2.5 }}>
            <Button variant="outlined" onClick={onClose}>
              Close
            </Button>
            <Button
              variant="contained"
              startIcon={<EditOutlinedIcon fontSize="small" />}
              onClick={() => {
                onClose();
                onEdit(task);
              }}
            >
              Edit
            </Button>
          </DialogActions>
        </>
      )}
    </Dialog>
  );
}

export default TaskViewDialog;
