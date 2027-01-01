import { useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { useSnackbar } from 'notistack';
import { Box, Button, MenuItem, Paper, TextField, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined';
import AutorenewIcon from '@mui/icons-material/Autorenew';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlineOutlined';
import ScheduleIcon from '@mui/icons-material/Schedule';
import { createTask, getTasks, updateTask } from '../api/taskApi.js';
import TaskDialog from '../components/TaskDialog.jsx';
import TaskTable from '../components/TaskTable.jsx';

function Dashboard() {
  const { user } = useOutletContext() || {};
  const { enqueueSnackbar } = useSnackbar();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const loadTasks = async () => {
    try {
      setLoading(true);
      const response = await getTasks();
      setTasks(response.data.tasks || []);
    } catch (error) {
      const message = error.response?.data?.message || 'Cannot reach the server';
      enqueueSnackbar(message, { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleOpenAdd = () => {
    setEditingTask(null);
    setDialogOpen(true);
  };

  const handleOpenEdit = (task) => {
    setEditingTask(task);
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setEditingTask(null);
  };

  const handleSaveTask = async (data) => {
    try {
      if (editingTask) {
        const response = await updateTask(editingTask.id, data);
        enqueueSnackbar(response.data?.message || 'Task updated successfully', {
          variant: 'success',
        });
      } else {
        const response = await createTask(data);
        enqueueSnackbar(response.data?.message || 'Task created successfully', {
          variant: 'success',
        });
      }
      handleCloseDialog();
      await loadTasks();
    } catch (error) {
      const message = error.response?.data?.message || 'Cannot reach the server';
      enqueueSnackbar(message, { variant: 'error' });
    }
  };

  const cards = [
    { title: 'Total Tasks', count: tasks.length, Icon: AssignmentOutlinedIcon, color: 'primary.main' },
    { title: 'Pending', count: tasks.filter((t) => t.status === 'Pending').length, Icon: ScheduleIcon, color: 'warning.main' },
    { title: 'In Progress', count: tasks.filter((t) => t.status === 'In Progress').length, Icon: AutorenewIcon, color: 'secondary.main' },
    { title: 'Completed', count: tasks.filter((t) => t.status === 'Completed').length, Icon: CheckCircleOutlineIcon, color: 'success.main' },
  ];

  const editDefaultValues = editingTask
    ? {
        title: editingTask.title,
        description: editingTask.description,
        priority: editingTask.priority,
        status: editingTask.status,
        dueDate: editingTask.due_date,
      }
    : undefined;

  return (
    <Box>
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2.5, sm: 3.5 },
          mb: 3,
          borderRadius: 3,
          color: '#FFFFFF',
          background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 2,
        }}
      >
        <Box>
          <Typography variant="h4" component="h1" color="inherit" gutterBottom>
            Welcome, {user?.name || 'User'}
          </Typography>
          <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.88)' }}>
            Keep your daily tasks organized and track your progress.
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleOpenAdd}
          sx={{
            bgcolor: '#FFFFFF',
            color: '#4F46E5',
            '&:hover': { bgcolor: '#EEF2FF' },
          }}
        >
          Add Task
        </Button>
      </Paper>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' }, gap: 2, mb: 3 }}>
        {cards.map(({ title, count, Icon, color }) => (
          <Paper
            key={title}
            variant="outlined"
            sx={{ p: 2, borderTop: '4px solid', borderTopColor: color }}
          >
            <Icon sx={{ color }} />
            <Typography color="text.secondary">{title}</Typography>
            <Typography variant="h4">{count}</Typography>
          </Paper>
        ))}
      </Box>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 2 }}>
        <TextField label="Search by title" size="small" sx={{ flex: 1, minWidth: 200 }} />
        <TextField select label="Status" size="small" defaultValue="All" sx={{ minWidth: 150 }}>
          <MenuItem value="All">All</MenuItem>
          <MenuItem value="Pending">Pending</MenuItem>
          <MenuItem value="In Progress">In Progress</MenuItem>
          <MenuItem value="Completed">Completed</MenuItem>
        </TextField>
        <TextField select label="Priority" size="small" defaultValue="All" sx={{ minWidth: 150 }}>
          <MenuItem value="All">All</MenuItem>
          <MenuItem value="Low">Low</MenuItem>
          <MenuItem value="Medium">Medium</MenuItem>
          <MenuItem value="High">High</MenuItem>
        </TextField>
        <TextField select label="Sort by" size="small" defaultValue="created_at" sx={{ minWidth: 150 }}>
          <MenuItem value="created_at">Created date</MenuItem>
          <MenuItem value="due_date">Due date</MenuItem>
        </TextField>
      </Box>

      <TaskTable
        tasks={tasks}
        loading={loading}
        onEdit={handleOpenEdit}
        onDeleted={loadTasks}
      />

      <TaskDialog
        open={dialogOpen}
        onClose={handleCloseDialog}
        title={editingTask ? 'Edit Task' : 'Create Task'}
        subtitle={editingTask ? 'Update your task details' : 'Add details to create a new task'}
        defaultValues={editDefaultValues}
        onSubmit={handleSaveTask}
        submitLabel={editingTask ? 'Update Task' : 'Save Task'}
      />
    </Box>
  );
}

export default Dashboard;
