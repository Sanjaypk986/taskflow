import { useParams } from 'react-router-dom';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

function EditTask() {
  const { id } = useParams();

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom>
        Edit Task
      </Typography>
      <Typography variant="body1" color="text.secondary">
        Edit form for task ID: {id}
      </Typography>
    </Box>
  );
}

export default EditTask;
