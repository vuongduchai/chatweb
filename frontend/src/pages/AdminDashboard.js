import React from 'react';
import { AppBar, Toolbar, Typography, Container, Box } from '@mui/material';
import UserTable from '../components/UserTable';

const AdminDashboard = () => {
  return (
    <Box>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6">Admin Dashboard</Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg">
        <Box mt={4}>
          <UserTable />
        </Box>
      </Container>
    </Box>
  );
};

export default AdminDashboard;