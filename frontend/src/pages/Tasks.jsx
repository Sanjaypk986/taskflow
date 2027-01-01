import { useEffect, useState } from 'react';
import { useSnackbar } from 'notistack';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import AddIcon from '@mui/icons-material/Add';
import { createTask, getTasks, updateTask } from '../api/taskApi.js';
import TaskDialog from '../components/TaskDialog.jsx';
import TaskTable from '../components/TaskTable.jsx';

function Tasks() {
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
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2, mb: 3 }}>
        <Typography variant="h4" component="h1">
          Tasks
        </Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={handleOpenAdd}>
          Add Task
        </Button>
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

export default Tasks;
