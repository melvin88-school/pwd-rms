import React from 'react';
import { Box, Typography, Container, Paper } from '@mui/material';

function AdminDashboard() {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Admin Dashboard
        </Typography>
        <Typography variant="body1">
          Welcome to the Admin Dashboard. This is where administrators can manage the PWD Management System.
        </Typography>
        <Box sx={{ mt: 3 }}>
          <Typography variant="h6" gutterBottom>
            Quick Actions:
          </Typography>
          <Typography variant="body2" component="ul">
            <li>Manage PWD Applications</li>
            <li>View System Reports</li>
            <li>Manage Users</li>
            <li>System Settings</li>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
}

export default AdminDashboard;
