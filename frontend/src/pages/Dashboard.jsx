import { Link, useOutletContext } from 'react-router-dom';
import {
  Box, Button, MenuItem, Paper, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, TextField, Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined';
import ScheduleIcon from '@mui/icons-material/Schedule';
import AutorenewIcon from '@mui/icons-material/Autorenew';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlineOutlined';

// Counts stay 0 until the task API is connected
const cards = [
  { title: 'Total Tasks', count: 0, Icon: AssignmentOutlinedIcon, color: 'primary.main' },
  { title: 'Pending', count: 0, Icon: ScheduleIcon, color: 'warning.main' },
  { title: 'In Progress', count: 0, Icon: AutorenewIcon, color: 'secondary.main' },
  { title: 'Completed', count: 0, Icon: CheckCircleOutlineIcon, color: 'success.main' },
];

function Dashboard() {
  const { user } = useOutletContext() || {};

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2, mb: 3 }}>
        <Typography variant="h4" component="h1">
          Welcome, {user?.name}
        </Typography>
        <Button component={Link} to="/tasks/new" variant="contained" startIcon={<AddIcon />}>
          Add Task
        </Button>
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' }, gap: 2, mb: 3 }}>
        {cards.map(({ title, count, Icon, color }) => (
          <Paper key={title} variant="outlined" sx={{ p: 2 }}>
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

      <TableContainer component={Paper} variant="outlined">
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Title</TableCell>
              <TableCell>Priority</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Due date</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow>
              <TableCell colSpan={5} align="center">No tasks yet</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}

export default Dashboard;