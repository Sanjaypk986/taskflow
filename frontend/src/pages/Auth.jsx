import { useState } from 'react';
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Typography from '@mui/material/Typography';

function Auth() {
  const [activeTab, setActiveTab] = useState(0);

  const handleTabChange = (event, newTab) => {
    setActiveTab(newTab);
  };

  return (
    <Box>
      <Tabs
        value={activeTab}
        onChange={handleTabChange}
        variant="fullWidth"
        aria-label="Authentication tabs"
        sx={{ mb: 3, borderBottom: 1, borderColor: 'divider' }}
      >
        <Tab label="Login" />
        <Tab label="Register" />
      </Tabs>

      {activeTab === 0 ? (
        <Box>
          <Typography variant="h6" component="h2" gutterBottom>
            Login
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Login form will be implemented here.
          </Typography>
        </Box>
      ) : (
        <Box>
          <Typography variant="h6" component="h2" gutterBottom>
            Register
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Registration form will be implemented here.
          </Typography>
        </Box>
      )}
    </Box>
  );
}

export default Auth;
