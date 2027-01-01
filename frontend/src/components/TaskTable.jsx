import { useState } from 'react';
import moment from 'moment';
import { useSnackbar } from 'notistack';
import {
  Box, Button, Chip, CircularProgress, Dialog, DialogActions, DialogContent,
  DialogTitle, IconButton, Paper, Stack, Table, TableBody, TableCell,
  TableContainer, TableHead, TablePagination, TableRow, Tooltip, Typography,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import { deleteTask } from '../api/taskApi.js';
import LogoLoader from './LogoLoader.jsx';
import TaskViewDialog from './TaskViewDialog.jsx';

const getChipSx = (color) => ({
  height: 24,
  fontSize: '0.76rem',
  fontWeight: 600,
  border: 'none',
  bgcolor: alpha(color, 0.14),
  color,
});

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
      <Paper variant="outlined" sx={{ borderRadius: '10px', overflow: 'hidden', position: 'relative' }}>
        {loading && tasks.length > 0 && (
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              zIndex: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              bgcolor: (theme) => alpha(theme.palette.background.paper, 0.55),
              backdropFilter: 'blur(2px)',
              pointerEvents: 'none',
            }}
          >
            <LogoLoader size="small" />
          </Box>
        )}
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell sx={{ py: 1.5, px: 2.5 }}>Title</TableCell>
                <TableCell sx={{ py: 1.5, px: 2 }}>Description</TableCell>
                <TableCell sx={{ py: 1.5, px: 2 }}>Priority</TableCell>
                <TableCell sx={{ py: 1.5, px: 2 }}>Status</TableCell>
                <TableCell sx={{ py: 1.5, px: 2 }}>Due date</TableCell>
                <TableCell align="right" sx={{ py: 1.5, px: 2.5, width: 110 }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody sx={{ opacity: loading && tasks.length > 0 ? 0.6 : 1, transition: 'opacity 150ms ease' }}>
              {loading && tasks.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                    <LogoLoader label="Loading tasks..." />
                  </TableCell>
                </TableRow>
              ) : tasks.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} align="center" sx={{ py: 5 }}>
                    <Box
                      sx={{
                        width: 46,
                        height: 46,
                        mx: 'auto',
                        mb: 1.25,
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        bgcolor: (theme) => alpha(theme.palette.primary.main, 0.12),
                        color: 'primary.main',
                      }}
                    >
                      <AssignmentOutlinedIcon fontSize="small" />
                    </Box>
                    <Typography variant="subtitle2" fontWeight={600}>
                      No tasks found
                    </Typography>
                  </TableCell>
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
                      onClick={() => setViewingTask(task)}
                      sx={{
                        cursor: 'pointer',
                        transition: 'background-color 150ms ease',
                        '&:hover': {
                          bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
                        },
                      }}
                    >
                      <TableCell sx={{ maxWidth: 190, py: 1.6, px: 2.5 }}>
                        <Tooltip title={task.title}>
                          <Typography variant="body2" fontWeight={600} noWrap>
                            {task.title}
                          </Typography>
                        </Tooltip>
                      </TableCell>
                      <TableCell sx={{ maxWidth: 260, py: 1.6, px: 2 }}>
                        <Tooltip title={task.description}>
                          <Typography variant="body2" color="text.secondary" noWrap>
                            {task.description}
                          </Typography>
                        </Tooltip>
                      </TableCell>
                      <TableCell sx={{ py: 1.6, px: 2 }}>
                        <Chip
                          size="small"
                          label={
                            <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75 }}>
                              <Box
                                sx={{
                                  width: 6,
                                  height: 6,
                                  borderRadius: '50%',
                                  bgcolor: (theme) => theme.palette.taskPriority[task.priority] || 'text.secondary',
                                }}
                              />
                              <span>{task.priority}</span>
                            </Box>
                          }
                          sx={(theme) => getChipSx(theme.palette.taskPriority[task.priority] || theme.palette.text.secondary)}
                        />
                      </TableCell>
                      <TableCell sx={{ py: 1.6, px: 2 }}>
                        <Chip
                          size="small"
                          label={
                            <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75 }}>
                              <Box
                                sx={{
                                  width: 6,
                                  height: 6,
                                  borderRadius: '50%',
                                  bgcolor: (theme) => theme.palette.taskStatus[task.status] || 'text.secondary',
                                }}
                              />
                              <span>{task.status}</span>
                            </Box>
                          }
                          sx={(theme) => getChipSx(theme.palette.taskStatus[task.status] || theme.palette.text.secondary)}
                        />
                      </TableCell>
                      <TableCell sx={{ py: 1.6, px: 2 }}>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <Typography variant="body2" noWrap>
                            {dueDate.format('MMM D, YYYY')}
                          </Typography>
                          {isOverdue && (
                            <Chip label="Overdue" size="small" sx={(theme) => getChipSx(theme.palette.error.main)} />
                          )}
                          {isDueToday && (
                            <Chip label="Due today" size="small" sx={(theme) => getChipSx(theme.palette.warning.main)} />
                          )}
                        </Stack>
                      </TableCell>
                      <TableCell align="right" sx={{ py: 1.6, px: 2.5 }}>
                        <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5 }}>
                          <Tooltip title="Edit task">
                            <IconButton
                              size="small"
                              aria-label="Edit task"
                              sx={{ transition: 'transform 140ms ease', '&:hover': { transform: 'scale(1.08)' } }}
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
                              sx={{ transition: 'transform 140ms ease', '&:hover': { transform: 'scale(1.08)' } }}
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
            sx={{
              '& .MuiTablePagination-toolbar': {
                flexWrap: 'wrap',
                justifyContent: { xs: 'center', sm: 'flex-end' },
                px: { xs: 1, sm: 2 },
                gap: 0.5,
              },
            }}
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
