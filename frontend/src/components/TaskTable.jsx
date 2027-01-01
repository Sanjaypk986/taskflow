import { useState } from 'react';
import moment from 'moment';
import { useSnackbar } from 'notistack';
import {
  Button, Chip, CircularProgress, Dialog, DialogActions, DialogContent,
  DialogTitle, IconButton, Paper, Stack, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Tooltip, Typography,
} from '@mui/material';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import { deleteTask } from '../api/taskApi.js';

const priorityColors = {
  Low: 'success',
  Medium: 'warning',
  High: 'error',
};

const statusColors = {
  Pending: 'primary',
  'In Progress': 'secondary',
  Completed: 'success',
};

function TaskTable({ tasks, loading, onEdit, onDeleted }) {
  const { enqueueSnackbar } = useSnackbar();
  const [taskToDelete, setTaskToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const handleConfirmDelete = async () => {
    if (!taskToDelete) return;

    try {
      setDeleting(true);
      const response = await deleteTask(taskToDelete.id);
      enqueueSnackbar(response.data?.message || 'Task deleted successfully', {
        variant: 'success',
      });
      setTaskToDelete(null);
      await onDeleted();
    } catch (error) {
      const message = error.response?.data?.message || 'Cannot reach the server';
      enqueueSnackbar(message, { variant: 'error' });
    } finally {
      setDeleting(false);
    }
  };

  return (
    <>
      <TableContainer component={Paper} variant="outlined">
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Title</TableCell>
              <TableCell>Priority</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Due date</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={5} align="center">Loading tasks...</TableCell>
              </TableRow>
            ) : tasks.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} align="center">No tasks yet</TableCell>
              </TableRow>
            ) : (
              tasks.map((task) => (
                <TableRow key={task.id} hover>
                  <TableCell>{task.title}</TableCell>
                  <TableCell>
                    <Chip
                      label={task.priority}
                      size="small"
                      color={priorityColors[task.priority] || 'default'}
                      variant="outlined"
                    />
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={task.status}
                      size="small"
                      color={statusColors[task.status] || 'default'}
                      variant="outlined"
                    />
                  </TableCell>
                  <TableCell>{moment(task.due_date, 'YYYY-MM-DD').format('MMM D, YYYY')}</TableCell>
                  <TableCell align="right">
                    <Stack direction="row" spacing={0.5} justifyContent="flex-end">
                      <Tooltip title="Edit task">
                        <IconButton size="small" aria-label="Edit task" onClick={() => onEdit(task)}>
                          <EditOutlinedIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete task">
                        <IconButton
                          size="small"
                          color="error"
                          aria-label="Delete task"
                          onClick={() => setTaskToDelete(task)}
                        >
                          <DeleteOutlinedIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={Boolean(taskToDelete)} onClose={() => !deleting && setTaskToDelete(null)} maxWidth="xs" fullWidth>
        <DialogTitle>Delete Task</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            Are you sure you want to delete &quot;{taskToDelete?.title}&quot;?
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button variant="outlined" disabled={deleting} onClick={() => setTaskToDelete(null)}>
            Cancel
          </Button>
          <Button
            variant="contained"
            color="error"
            disabled={deleting}
            startIcon={deleting ? <CircularProgress size={16} color="inherit" /> : null}
            onClick={handleConfirmDelete}
          >
            {deleting ? 'Deleting...' : 'Delete'}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default TaskTable;
