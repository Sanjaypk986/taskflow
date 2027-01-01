import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

function Dashboard() {
  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom>
        Dashboard
      </Typography>
      <Typography variant="body1" color="text.secondary">
        Welcome to TaskFlow.
      </Typography>
    </Box>
  );
}

export default Dashboard;
