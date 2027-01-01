import { useState } from 'react';
import moment from 'moment';
import { useSnackbar } from 'notistack';
import {
  Box, Button, Chip, CircularProgress, Dialog, DialogActions, DialogContent,
  DialogTitle, IconButton, Paper, Stack, Table, TableBody, TableCell,
  TableContainer, TableHead, TablePagination, TableRow, Tooltip, Typography,
} from '@mui/material';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import { deleteTask } from '../api/taskApi.js';
import TaskViewDialog from './TaskViewDialog.jsx';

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

function TaskTable({
  tasks,
  loading,
  onEdit,
  onDeleted,
  total = 0,
  page = 0,
  rowsPerPage = 10,
  onPageChange,
  onRowsPerPageChange,
}) {
  const { enqueueSnackbar } = useSnackbar();
  const [taskToDelete, setTaskToDelete] = useState(null);
  const [viewingTask, setViewingTask] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const todayIndia = moment().utcOffset(330).format('YYYY-MM-DD');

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
      <Paper variant="outlined">
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Title</TableCell>
                <TableCell>Description</TableCell>
                <TableCell>Priority</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Due date</TableCell>
                <TableCell align="right" sx={{ width: 110 }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody sx={{ opacity: loading && tasks.length > 0 ? 0.6 : 1, transition: 'opacity 150ms ease' }}>
              {loading && tasks.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} align="center">Loading tasks...</TableCell>
                </TableRow>
              ) : tasks.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} align="center">No tasks yet</TableCell>
                </TableRow>
              ) : (
                tasks.map((task) => {
                  const dueDate = moment(Number(task.due_date)).utcOffset(330);
                  const dueDateStr = dueDate.format('YYYY-MM-DD');
                  const isNotCompleted = task.status !== 'Completed';
                  const isOverdue = isNotCompleted && dueDateStr < todayIndia;
                  const isDueToday = isNotCompleted && dueDateStr === todayIndia;

                  return (
                    <TableRow
                      key={task.id}
                      hover
                      onClick={() => setViewingTask(task)}
                      sx={{ cursor: 'pointer' }}
                    >
                      <TableCell sx={{ maxWidth: 180 }}>
                        <Tooltip title={task.title}>
                          <Typography variant="body2" noWrap>
                            {task.title}
                          </Typography>
                        </Tooltip>
                      </TableCell>
                      <TableCell sx={{ maxWidth: 260 }}>
                        <Tooltip title={task.description}>
                          <Typography variant="body2" color="text.secondary" noWrap>
                            {task.description}
                          </Typography>
                        </Tooltip>
                      </TableCell>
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
                      <TableCell>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <Typography variant="body2">
                            {dueDate.format('MMM D, YYYY')}
                          </Typography>
                          {isOverdue && (
                            <Chip label="Overdue" size="small" color="error" variant="outlined" />
                          )}
                          {isDueToday && (
                            <Chip label="Due today" size="small" color="warning" variant="outlined" />
                          )}
                        </Stack>
                      </TableCell>
                      <TableCell align="right">
                        <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5 }}>
                          <Tooltip title="Edit task">
                            <IconButton
                              size="small"
                              aria-label="Edit task"
                              onClick={(event) => {
                                event.stopPropagation();
                                onEdit(task);
                              }}
                            >
                              <EditOutlinedIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Delete task">
                            <IconButton
                              size="small"
                              color="error"
                              aria-label="Delete task"
                              onClick={(event) => {
                                event.stopPropagation();
                                setTaskToDelete(task);
                              }}
                            >
                              <DeleteOutlinedIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        </Box>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </TableContainer>

        {onPageChange && (
          <TablePagination
            component="div"
            count={total}
            page={page}
            rowsPerPage={rowsPerPage}
            rowsPerPageOptions={[5, 10, 25, 50]}
            onPageChange={onPageChange}
            onRowsPerPageChange={onRowsPerPageChange}
          />
        )}
      </Paper>

      <TaskViewDialog
        task={viewingTask}
        onClose={() => setViewingTask(null)}
        onEdit={onEdit}
      />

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
