import { useEffect, useState } from 'react';
import moment from 'moment';
import { useSnackbar } from 'notistack';
import {
  Box, Button, Fade, InputAdornment, MenuItem, Stack, TextField, Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import FilterListIcon from '@mui/icons-material/FilterList';
import SearchIcon from '@mui/icons-material/Search';
import SortIcon from '@mui/icons-material/Sort';
import { createTask, getTasks, updateTask } from '../api/taskApi.js';
import TaskDialog from '../components/TaskDialog.jsx';
import TaskTable from '../components/TaskTable.jsx';

const emptyCounts = { total: 0, pending: 0, inProgress: 0, completed: 0 };

function Tasks() {
  const { enqueueSnackbar } = useSnackbar();
  const [tasks, setTasks] = useState([]);
  const [total, setTotal] = useState(0);
  const [counts, setCounts] = useState(emptyCounts);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [sortBy, setSortBy] = useState('created_at');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const loadTasks = async () => {
    try {
      setLoading(true);
      const params = {
        page: page + 1,
        limit: rowsPerPage,
        sortBy,
      };
      if (debouncedSearch.trim()) params.search = debouncedSearch.trim();
      if (statusFilter !== 'All') params.status = statusFilter;
      if (priorityFilter !== 'All') params.priority = priorityFilter;

      const response = await getTasks(params);
      setTasks(response.data.tasks || []);
      setTotal(response.data.total ?? 0);
      setCounts(response.data.counts || emptyCounts);
    } catch (error) {
      const message = error.response?.data?.message || 'Cannot reach the server';
      enqueueSnackbar(message, { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (search !== debouncedSearch) {
        setDebouncedSearch(search);
        setPage(0);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [search, debouncedSearch]);

  useEffect(() => {
    loadTasks();
  }, [page, rowsPerPage, debouncedSearch, statusFilter, priorityFilter, sortBy]);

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

  const handleTaskDeleted = async () => {
    if (tasks.length === 1 && page > 0) {
      setPage((prev) => prev - 1);
      return;
    }
    await loadTasks();
  };

  const statusTabs = [
    { value: 'All', label: 'All Tasks', count: counts.total },
    { value: 'Pending', label: 'Pending', count: counts.pending },
    { value: 'In Progress', label: 'In Progress', count: counts.inProgress },
    { value: 'Completed', label: 'Completed', count: counts.completed },
  ];

  const editDefaultValues = editingTask
    ? {
        title: editingTask.title,
        description: editingTask.description,
        priority: editingTask.priority,
        status: editingTask.status,
        dueDate: moment(Number(editingTask.due_date)).utcOffset(330).format('YYYY-MM-DD'),
      }
    : undefined;

  return (
    <Fade in timeout={240}>
      <Box sx={{ width: '100%', maxWidth: '100%', minWidth: 0 }}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 2,
            mb: 3,
          }}
        >
          <Box>
            <Typography variant="h4" component="h1" sx={{ mb: 0.5 }}>
              Tasks
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Manage, filter and track all your tasks in one workspace.
            </Typography>
          </Box>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleOpenAdd}
            sx={{ borderRadius: 999, px: 2.5 }}
          >
            Add Task
          </Button>
        </Box>

        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 1.5,
            mb: 2.25,
          }}
        >
          <Stack
            direction="row"
            spacing={1}
            useFlexGap
            sx={{
              width: { xs: '100%', md: 'auto' },
              maxWidth: '100%',
              overflowX: 'auto',
              flexWrap: { xs: 'nowrap', sm: 'wrap' },
              pb: { xs: 0.5, sm: 0 },
              '&::-webkit-scrollbar': { display: 'none' },
              scrollbarWidth: 'none',
            }}
          >
            {statusTabs.map((tab) => {
              const isActive = statusFilter === tab.value;

              return (
                <Button
                  key={tab.value}
                  size="small"
                  variant={isActive ? 'contained' : 'outlined'}
                  onClick={() => {
                    setStatusFilter(tab.value);
                    setPage(0);
                  }}
                  sx={{
                    borderRadius: '999px',
                    flexShrink: 0,
                    minHeight: { xs: 32, sm: 36 },
                    px: { xs: 1.5, sm: 2 },
                    py: 0.5,
                    whiteSpace: 'nowrap',
                    fontSize: { xs: '0.78rem', sm: '0.84rem' },
                    ...(isActive
                      ? {}
                      : {
                          bgcolor: 'background.paper',
                          color: 'text.secondary',
                          borderColor: 'divider',
                          '&:hover': {
                            borderColor: 'primary.main',
                            color: 'text.primary',
                          },
                        }),
                  }}
                >
                  {tab.label} ({tab.count})
                </Button>
              );
            })}
          </Stack>

          <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1.25, width: { xs: '100%', md: 'auto' } }}>
            <TextField
              size="small"
              placeholder="Search tasks..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              sx={{
                width: { xs: '100%', sm: 220 },
                '& .MuiOutlinedInput-root': {
                  borderRadius: 999,
                  bgcolor: 'background.paper',
                },
              }}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon fontSize="small" />
                    </InputAdornment>
                  ),
                },
              }}
            />

            <TextField
              select
              size="small"
              value={priorityFilter}
              onChange={(event) => {
                setPriorityFilter(event.target.value);
                setPage(0);
              }}
              sx={{
                flex: { xs: 1, sm: 'none' },
                minWidth: { xs: 0, sm: 140 },
                '& .MuiOutlinedInput-root': {
                  borderRadius: 999,
                  bgcolor: 'background.paper',
                },
              }}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <FilterListIcon fontSize="small" />
                    </InputAdornment>
                  ),
                },
              }}
            >
              <MenuItem value="All">All Priorities</MenuItem>
              <MenuItem value="Low">Low</MenuItem>
              <MenuItem value="Medium">Medium</MenuItem>
              <MenuItem value="High">High</MenuItem>
            </TextField>

            <TextField
              select
              size="small"
              value={sortBy}
              onChange={(event) => {
                setSortBy(event.target.value);
                setPage(0);
              }}
              sx={{
                flex: { xs: 1, sm: 'none' },
                minWidth: { xs: 0, sm: 160 },
                '& .MuiOutlinedInput-root': {
                  borderRadius: 999,
                  bgcolor: 'background.paper',
                },
              }}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <SortIcon fontSize="small" />
                    </InputAdornment>
                  ),
                },
              }}
            >
              <MenuItem value="created_at">Created date</MenuItem>
              <MenuItem value="due_date">Due date</MenuItem>
            </TextField>
          </Box>
        </Box>

        <TaskTable
          tasks={tasks}
          loading={loading}
          onEdit={handleOpenEdit}
          onDeleted={handleTaskDeleted}
          total={total}
          page={page}
          rowsPerPage={rowsPerPage}
          onPageChange={(event, newPage) => setPage(newPage)}
          onRowsPerPageChange={(event) => {
            setRowsPerPage(Number(event.target.value));
            setPage(0);
          }}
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
    </Fade>
  );
}

export default Tasks;
