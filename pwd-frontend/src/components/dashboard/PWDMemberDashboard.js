import React from 'react';
import { Box, Typography, Container, Paper, Button, Grid } from '@mui/material';
import { Add as AddIcon, Visibility as ViewIcon, Download as DownloadIcon } from '@mui/icons-material';

function PWDMemberDashboard() {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          PWD Member Dashboard
        </Typography>
        <Typography variant="body1" sx={{ mb: 4 }}>
          Welcome to your PWD Member Dashboard. Here you can manage your PWD identification and access various services.
        </Typography>
        
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3, bgcolor: '#E3F2FD' }}>
              <Typography variant="h6" gutterBottom>
                My PWD ID
              </Typography>
              <Typography variant="body2" sx={{ mb: 2 }}>
                View and download your PWD identification card
              </Typography>
              <Button 
                variant="contained" 
                startIcon={<DownloadIcon />}
                sx={{ mr: 1 }}
              >
                Download ID
              </Button>
              <Button 
                variant="outlined" 
                startIcon={<ViewIcon />}
              >
                View Details
              </Button>
            </Paper>
          </Grid>
          
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3, bgcolor: '#F3E5F5' }}>
              <Typography variant="h6" gutterBottom>
                Apply for Benefits
              </Typography>
              <Typography variant="body2" sx={{ mb: 2 }}>
                Submit applications for PWD benefits and services
              </Typography>
              <Button 
                variant="contained" 
                startIcon={<AddIcon />}
                color="secondary"
              >
                Apply Now
              </Button>
            </Paper>
          </Grid>
          
          <Grid item xs={12}>
            <Paper sx={{ p: 3, bgcolor: '#E8F5E8' }}>
              <Typography variant="h6" gutterBottom>
                Recent Activities
              </Typography>
              <Typography variant="body2" component="ul">
                <li>PWD ID Application submitted - September 2, 2025</li>
                <li>Medical certificate uploaded - September 1, 2025</li>
                <li>Account created - August 30, 2025</li>
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
}

export default PWDMemberDashboard;
