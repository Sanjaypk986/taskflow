import { useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import moment from 'moment';
import { useSnackbar } from 'notistack';
import {
  Box, Button, Chip, Fade, LinearProgress, MenuItem, Paper, Stack, TextField, Typography,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import AddIcon from '@mui/icons-material/Add';
import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined';
import AutorenewIcon from '@mui/icons-material/Autorenew';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlineOutlined';
import NotificationsActiveOutlinedIcon from '@mui/icons-material/NotificationsActiveOutlined';
import ScheduleIcon from '@mui/icons-material/Schedule';
import { createTask, getTasks, updateTask } from '../api/taskApi.js';
import TaskDialog from '../components/TaskDialog.jsx';
import TaskTable from '../components/TaskTable.jsx';

const emptyCounts = {
  total: 0,
  pending: 0,
  inProgress: 0,
  completed: 0,
  low: 0,
  medium: 0,
  high: 0,
};

function Dashboard() {
  const { user } = useOutletContext() || {};
  const { enqueueSnackbar } = useSnackbar();
  const [tasks, setTasks] = useState([]);
  const [deadlineTasks, setDeadlineTasks] = useState([]);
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

  const loadDeadlines = async () => {
    try {
      const response = await getTasks({ sortBy: 'due_date', limit: 10, page: 1 });
      const today = moment().utcOffset(330).startOf('day');
      const urgent = (response.data?.tasks || [])
        .filter((task) => task.status !== 'Completed')
        .map((task) => {
          const dueDay = moment(Number(task.due_date)).utcOffset(330).startOf('day');
          const diffDays = dueDay.diff(today, 'days');
          return { ...task, diffDays };
        })
        .filter((task) => task.diffDays <= 2)
        .slice(0, 4);

      setDeadlineTasks(urgent);
    } catch {
      // Ignore silent deadline fetch errors; loadTasks handles API error popups.
    }
  };

  useEffect(() => {
    loadDeadlines();
  }, []);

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
      await Promise.all([loadTasks(), loadDeadlines()]);
    } catch (error) {
      const message = error.response?.data?.message || 'Cannot reach the server';
      enqueueSnackbar(message, { variant: 'error' });
    }
  };

  const handleTaskDeleted = async () => {
    await loadDeadlines();
    if (tasks.length === 1 && page > 0) {
      setPage((prev) => prev - 1);
      return;
    }
    await loadTasks();
  };

  const getPercent = (value) => (counts.total > 0 ? Math.round((value / counts.total) * 100) : 0);

  const pendingPercent = getPercent(counts.pending);
  const inProgressPercent = getPercent(counts.inProgress);
  const completedPercent = getPercent(counts.completed);

  const cards = [
    {
      title: 'Total Tasks',
      count: counts.total,
      note: 'All active tasks',
      Icon: AssignmentOutlinedIcon,
      color: 'primary.main',
      iconBg: (theme) => alpha(theme.palette.primary.main, 0.12),
    },
    {
      title: 'Pending',
      count: counts.pending,
      note: `${pendingPercent}% of total`,
      Icon: ScheduleIcon,
      color: 'warning.main',
      iconBg: (theme) => alpha(theme.palette.warning.main, 0.12),
    },
    {
      title: 'In Progress',
      count: counts.inProgress,
      note: `${inProgressPercent}% of total`,
      Icon: AutorenewIcon,
      color: 'info.main',
      iconBg: (theme) => alpha(theme.palette.info.main, 0.12),
    },
    {
      title: 'Completed',
      count: counts.completed,
      note: `${completedPercent}% completion rate`,
      Icon: CheckCircleOutlineIcon,
      color: 'success.main',
      iconBg: (theme) => alpha(theme.palette.success.main, 0.12),
    },
  ];

  const pendingEnd = counts.total > 0 ? (counts.pending / counts.total) * 100 : 0;
  const inProgressEnd =
    counts.total > 0 ? ((counts.pending + counts.inProgress) / counts.total) * 100 : 0;
  const getDonutGradient = (theme) =>
    counts.total > 0
      ? `conic-gradient(${theme.palette.taskStatus.Pending} 0% ${pendingEnd}%, ${theme.palette.taskStatus['In Progress']} ${pendingEnd}% ${inProgressEnd}%, ${theme.palette.taskStatus.Completed} ${inProgressEnd}% 100%)`
      : `conic-gradient(${theme.palette.divider} 0% 100%)`;

  const statusItems = [
    { label: 'Pending', count: counts.pending, percent: pendingPercent, color: 'taskStatus.Pending' },
    { label: 'In Progress', count: counts.inProgress, percent: inProgressPercent, color: 'taskStatus.In Progress' },
    { label: 'Completed', count: counts.completed, percent: completedPercent, color: 'taskStatus.Completed' },
  ];

  const priorityItems = [
    { label: 'High', count: counts.high, percent: getPercent(counts.high), color: 'taskPriority.High' },
    { label: 'Medium', count: counts.medium, percent: getPercent(counts.medium), color: 'taskPriority.Medium' },
    { label: 'Low', count: counts.low, percent: getPercent(counts.low), color: 'taskPriority.Low' },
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
    <Fade in timeout={260}>
      <Box>
      <Paper
        elevation={0}
        sx={{
          p: { xs: 1.75, sm: 2.75 },
          mb: { xs: 2, sm: 2.5 },
          borderRadius: { xs: '12px', sm: '14px' },
          color: '#FFFFFF',
          background: (theme) => theme.palette.bannerGradient,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: { xs: 1.25, sm: 2 },
        }}
      >
        <Box>
          <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.8)', display: 'block', mb: 0.25 }}>
            {moment().utcOffset(330).format('dddd, MMM D, YYYY')}
          </Typography>
          <Typography
            variant="h4"
            component="h1"
            color="inherit"
            sx={{ mb: 0.25, fontSize: { xs: '1.3rem', sm: '1.75rem' } }}
          >
            Welcome, {user?.name || 'User'}
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: 'rgba(255, 255, 255, 0.88)', fontSize: { xs: '0.8rem', sm: '0.875rem' } }}
          >
            Here is a quick overview of your tasks and progress.
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleOpenAdd}
          sx={(theme) => ({
            bgcolor: '#FFFFFF',
            color: theme.palette.sidebar.active,
            background: '#FFFFFF',
            minHeight: { xs: 36, sm: 40 },
            py: { xs: 0.75, sm: 1 },
            px: { xs: 1.75, sm: 2.25 },
            '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.9)', background: 'rgba(255, 255, 255, 0.9)' },
          })}
        >
          Add Task
        </Button>
      </Paper>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' }, gap: 2, mb: 2.5 }}>
        {cards.map(({ title, count, note, Icon, color, iconBg }) => (
          <Paper
            key={title}
            variant="outlined"
            sx={{
              p: 2.25,
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              borderTop: '4px solid',
              borderTopColor: color,
              transition: 'transform 180ms ease, box-shadow 180ms ease',
              '&:hover': {
                transform: 'translateY(-3px)',
                boxShadow: 3,
              },
              '&:hover .stat-icon': {
                transform: 'scale(1.08)',
              },
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
              <Typography variant="body2" color="text.secondary" fontWeight={600}>
                {title}
              </Typography>
              <Box
                className="stat-icon"
                sx={{
                  width: 38,
                  height: 38,
                  borderRadius: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  bgcolor: iconBg,
                  color,
                  transition: 'transform 180ms ease',
                }}
              >
                <Icon fontSize="small" />
              </Box>
            </Box>
            <Typography variant="h3" component="p" fontWeight={700} sx={{ fontSize: '2rem', mb: 0.5 }}>
              {count}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {note}
            </Typography>
          </Paper>
        ))}
      </Box>

      {deadlineTasks.length > 0 && (
        <Paper
          variant="outlined"
          sx={(theme) => {
            const hasOverdue = deadlineTasks.some((t) => t.diffDays < 0);
            const accent = hasOverdue ? theme.palette.error.main : theme.palette.warning.main;
            return {
              p: 2.25,
              mb: 3,
              borderLeft: '4px solid',
              borderLeftColor: accent,
              bgcolor: theme.palette.mode === 'dark' ? 'background.paper' : alpha(accent, 0.03),
            };
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1, mb: 1.5 }}>
            <Stack direction="row" spacing={1.25} alignItems="center">
              <Box
                sx={(theme) => {
                  const hasOverdue = deadlineTasks.some((t) => t.diffDays < 0);
                  const accent = hasOverdue ? theme.palette.error.main : theme.palette.warning.main;
                  return {
                    width: 34,
                    height: 34,
                    borderRadius: 2,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    bgcolor: alpha(accent, 0.14),
                    color: accent,
                  };
                }}
              >
                <NotificationsActiveOutlinedIcon fontSize="small" />
              </Box>
              <Box>
                <Typography variant="subtitle1" fontWeight={700} sx={{ lineHeight: 1.2 }}>
                  Task Deadline Alerts
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Overdue or due within the next 2 days
                </Typography>
              </Box>
            </Stack>
            <Chip
              size="small"
              label={`${deadlineTasks.length} ${deadlineTasks.length === 1 ? 'task' : 'tasks'}`}
              sx={(theme) => {
                const hasOverdue = deadlineTasks.some((t) => t.diffDays < 0);
                const accent = hasOverdue ? theme.palette.error.main : theme.palette.warning.main;
                return {
                  fontWeight: 600,
                  bgcolor: alpha(accent, 0.12),
                  color: accent,
                };
              }}
            />
          </Box>

          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 1.25 }}>
            {deadlineTasks.map((task) => {
              const { diffDays } = task;
              const label =
                diffDays < 0
                  ? `Overdue by ${Math.abs(diffDays)} ${Math.abs(diffDays) === 1 ? 'day' : 'days'}`
                  : diffDays === 0
                    ? 'Due today'
                    : `Due in ${diffDays} ${diffDays === 1 ? 'day' : 'days'}`;

              return (
                <Box
                  key={task.id}
                  sx={{
                    px: 1.75,
                    py: 1.25,
                    borderRadius: 2,
                    bgcolor: 'background.paper',
                    border: '1px solid',
                    borderColor: 'divider',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 1.5,
                    transition: 'transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: 2,
                      borderColor: 'primary.main',
                    },
                  }}
                >
                  <Box sx={{ minWidth: 0, flex: 1 }}>
                    <Typography variant="body2" fontWeight={600} noWrap>
                      {task.title}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Due {moment(Number(task.due_date)).utcOffset(330).format('MMM D, YYYY')}
                    </Typography>
                  </Box>
                  <Chip
                    size="small"
                    label={label}
                    sx={(theme) => {
                      const chipColor =
                        diffDays < 0
                          ? theme.palette.error.main
                          : diffDays <= 1
                            ? theme.palette.warning.main
                            : theme.palette.primary.main;
                      return {
                        fontWeight: 600,
                        fontSize: '0.75rem',
                        flexShrink: 0,
                        bgcolor: alpha(chipColor, 0.12),
                        color: chipColor,
                      };
                    }}
                  />
                </Box>
              );
            })}
          </Box>
        </Paper>
      )}

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2.5, mb: 3 }}>
        <Paper
          variant="outlined"
          sx={{
            p: 2.5,
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            transition: 'transform 180ms ease, box-shadow 180ms ease',
            '&:hover': {
              transform: 'translateY(-2px)',
              boxShadow: 3,
            },
          }}
        >
          <Typography variant="h6" sx={{ mb: 2.5 }}>
            Status Overview
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} alignItems="center" sx={{ my: 'auto' }}>
            <Box
              sx={{
                position: 'relative',
                width: 152,
                height: 152,
                flexShrink: 0,
                borderRadius: '50%',
                background: getDonutGradient,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Box
                sx={{
                  width: 102,
                  height: 102,
                  borderRadius: '50%',
                  bgcolor: 'background.paper',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Typography variant="h4" fontWeight={700} sx={{ lineHeight: 1.1 }}>
                  {counts.total}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Tasks
                </Typography>
              </Box>
            </Box>

            <Stack spacing={1.75} sx={{ flex: 1, width: '100%' }}>
              {statusItems.map((item) => (
                <Box
                  key={item.label}
                  sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
                >
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: item.color }} />
                    <Typography variant="body2" fontWeight={500}>
                      {item.label}
                    </Typography>
                  </Stack>
                  <Typography variant="body2" fontWeight={600} color="text.secondary">
                    {item.count} ({item.percent}%)
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Stack>
        </Paper>

        <Paper
          variant="outlined"
          sx={{
            p: 2.5,
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            transition: 'transform 180ms ease, box-shadow 180ms ease',
            '&:hover': {
              transform: 'translateY(-2px)',
              boxShadow: 3,
            },
          }}
        >
          <Typography variant="h6" sx={{ mb: 2.5 }}>
            Priority Breakdown
          </Typography>
          <Stack spacing={2.25} sx={{ my: 'auto' }}>
            {priorityItems.map((item) => (
              <Box key={item.label}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.75 }}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: item.color }} />
                    <Typography variant="body2" fontWeight={500}>
                      {item.label}
                    </Typography>
                  </Stack>
                  <Typography variant="body2" fontWeight={600} color="text.secondary">
                    {item.count} ({item.percent}%)
                  </Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={item.percent}
                  sx={{
                    height: 10,
                    borderRadius: 5,
                    bgcolor: (theme) => alpha(item.label === 'High' ? theme.palette.taskPriority.High : item.label === 'Medium' ? theme.palette.taskPriority.Medium : theme.palette.taskPriority.Low, 0.16),
                    '& .MuiLinearProgress-bar': { bgcolor: item.color, borderRadius: 5 },
                  }}
                />
              </Box>
            ))}
          </Stack>
        </Paper>
      </Box>

      <Typography variant="h6" sx={{ mb: 2 }}>
        Tasks
      </Typography>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 2 }}>
        <TextField
          label="Search by title"
          size="small"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          sx={{ flex: 1, minWidth: 200 }}
        />
        <TextField
          select
          label="Status"
          size="small"
          value={statusFilter}
          onChange={(event) => {
            setStatusFilter(event.target.value);
            setPage(0);
          }}
          sx={{ minWidth: 150 }}
        >
          <MenuItem value="All">All</MenuItem>
          <MenuItem value="Pending">Pending</MenuItem>
          <MenuItem value="In Progress">In Progress</MenuItem>
          <MenuItem value="Completed">Completed</MenuItem>
        </TextField>
        <TextField
          select
          label="Priority"
          size="small"
          value={priorityFilter}
          onChange={(event) => {
            setPriorityFilter(event.target.value);
            setPage(0);
          }}
          sx={{ minWidth: 150 }}
        >
          <MenuItem value="All">All</MenuItem>
          <MenuItem value="Low">Low</MenuItem>
          <MenuItem value="Medium">Medium</MenuItem>
          <MenuItem value="High">High</MenuItem>
        </TextField>
        <TextField
          select
          label="Sort by"
          size="small"
          value={sortBy}
          onChange={(event) => {
            setSortBy(event.target.value);
            setPage(0);
          }}
          sx={{ minWidth: 150 }}
        >
          <MenuItem value="created_at">Created date</MenuItem>
          <MenuItem value="due_date">Due date</MenuItem>
        </TextField>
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

export default Dashboard;
