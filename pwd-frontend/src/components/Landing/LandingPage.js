// src/components/Landing/LandingPage.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Container,
  Box,
  Grid,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Fade,
  Grow,
  Avatar
} from '@mui/material';
import { Close as CloseIcon, ArrowForward as ArrowForwardIcon } from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';
import PWDMemberDashboard from '../dashboard/PWDMemberDashboard';
import Login from '../auth/login';
import ApplicationForm from '../application/ApplicationForm';

function LandingPage() {
  const { currentUser, logout } = useAuth();
  const [applicationModalOpen, setApplicationModalOpen] = useState(false);
  const navigate = useNavigate();

  const handleApplyClick = () => {
    setApplicationModalOpen(true);
  };

  const handleCloseModal = () => {
    setApplicationModalOpen(false);
  };

  const handleLoginClick = () => {
    // Clear any existing authentication data to ensure clean login
    if (currentUser) {
      logout();
    }
    // Clear localStorage manually to ensure clean state
    localStorage.removeItem('auth.currentUser');
    // Navigate to login page
    navigate('/login');
  };

  // If user is logged in as PWD Member, show dashboard directly
  if (currentUser && currentUser.role === 'PWDMember') {
    return <PWDMemberDashboard />;
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* Header with PDAO Logo */}
      <AppBar 
        position="static" 
        sx={{ 
          bgcolor: '#253D90',
          boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
          position: 'relative',
          zIndex: 1200
        }}
      >
        <Toolbar sx={{ py: 1.5, px: { xs: 2, md: 4 } }}>
          <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
            <Avatar 
              sx={{ 
                bgcolor: 'white', 
                color: '#1B2631',
                width: 52,
                height: 52,
                mr: 3,
                border: '3px solid #E74C3C',
                boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
                transition: 'transform 0.2s ease-in-out',
                '&:hover': {
                  transform: 'scale(1.05)'
                }
              }}
            >
              <Box sx={{ fontSize: '1.1rem', fontWeight: 'bold' }}>PDAO</Box>
            </Avatar>
            <Typography 
              variant="h5" 
              component="div" 
              sx={{ 
                fontWeight: 'bold',
                textShadow: '0 2px 4px rgba(0,0,0,0.3)',
                letterSpacing: '0.5px'
              }}
            >
              CABUYAO PDAO RMS
            </Typography>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Main Content - PDAO Office fixed on far right */}
      <Container maxWidth={false} sx={{ mt: 0, p: 0, position: 'relative' }}>
        {/* Left Section - White (main content area) */}
        <Box sx={{ 
          bgcolor: 'white', 
          p: { xs: 4, md: 8 },
          minHeight: 'calc(100vh - 80px)',
          width: { xs: '100%', md: 'calc(100% - 400px)' }, // Full width minus PDAO Office width
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center'
        }}>
          {/* Hero Section */}
          <Fade in timeout={1000}>
            <Box>
              <Typography 
                variant="h2" 
                sx={{ 
                  color: '#1B2631', 
                  mb: 4, 
                  fontWeight: 'bold',
                  textShadow: '0 4px 8px rgba(0,0,0,0.1)',
                  letterSpacing: '0.5px',
                  lineHeight: 1.1
                }}
              >
                PDAO Management System
              </Typography>
              <Typography 
                variant="h5" 
                sx={{ 
                  color: '#2C3E50', 
                  maxWidth: 600, 
                  mb: 6,
                  lineHeight: 1.6,
                  opacity: 0.9,
                  fontWeight: 400
                }}
              >
                Empowering Persons with Disabilities through comprehensive support and services. 
                Access benefits, track applications, and manage your PWD identification.
              </Typography>
              
              {/* Apply for PWD Button */}
              <Grow in timeout={1500}>
                <Button 
                  variant="contained" 
                  color="secondary" 
                  size="large"
                  endIcon={<ArrowForwardIcon />}
                  sx={{ 
                    py: 3,
                    px: 6,
                    fontSize: '1.3rem',
                    fontWeight: 'bold',
                    borderRadius: 3,
                    boxShadow: '0 8px 25px rgba(76, 175, 80, 0.3)',
                    transition: 'all 0.3s ease-in-out',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: '0 12px 35px rgba(76, 175, 80, 0.4)',
                      bgcolor: 'secondary.dark'
                    }
                  }}
                  onClick={handleApplyClick}
                >
                  Apply for PWD ID
                </Button>
              </Grow>
            </Box>
          </Fade>
        </Box>

        {/* Right Section - Dark Blue PDAO Office (fixed on far right) */}
        <Box sx={{ 
          position: 'fixed',
          right: 0,
          top: '75px', // Adjusted to match login.js positioning
          width: '400px',
          height: 'calc(100vh - 75px)', // Adjusted height to match
          bgcolor: '#1C4C74', // Same color as login.js
          p: { xs: 4, md: 6 },
          zIndex: 1000,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          color: 'white',
          boxShadow: '-4px 0 20px rgba(0,0,0,0.3)'
        }}>
          {/* PDAO Office Title */}
          <Typography 
            variant="h5" 
            sx={{ 
              fontWeight: 'bold', 
              mb: 2, 
              textAlign: 'center',
              textShadow: '0 2px 4px rgba(0,0,0,0.3)'
            }}
          >
            PDAO Office
          </Typography>
          <Typography 
            variant="h6" 
            sx={{ 
              mb: 5, 
              textAlign: 'center',
              opacity: 0.9,
              fontWeight: 500
            }}
          >
            Cabuyao
          </Typography>

          {/* PDAO Logo */}
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 5 }}>
            <Avatar sx={{ 
              width: 120, 
              height: 120, 
              bgcolor: 'white',
              border: '4px solid #E74C3C',
              position: 'relative',
              boxShadow: '0 8px 25px rgba(0,0,0,0.3)',
              transition: 'transform 0.3s ease-in-out',
              '&:hover': {
                transform: 'scale(1.05)'
              }
            }}>
              <Box sx={{ 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center',
                color: '#1B2631'
              }}>
                <Box sx={{ fontSize: '2.5rem', mb: 1 }}>♿</Box>
                <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#E74C3C' }}>
                  PDAO
                </Typography>
              </Box>
            </Avatar>
          </Box>

          {/* Login Button */}
          <Button
            fullWidth
            variant="contained"
            onClick={handleLoginClick}
            sx={{ 
              bgcolor: '#4CAF50',
              '&:hover': { bgcolor: '#388E3C' },
              py: 2,
              fontSize: '1.1rem',
              fontWeight: 'bold',
              borderRadius: 2,
              boxShadow: '0 4px 15px rgba(76, 175, 80, 0.3)',
              '&:hover': {
                transform: 'translateY(-2px)',
                boxShadow: '0 6px 20px rgba(76, 175, 80, 0.4)'
              }
            }}
          >
            Login
          </Button>
        </Box>
      </Container>

      {/* Application Form Modal - Enhanced color contrast */}
      <Dialog
        open={applicationModalOpen}
        onClose={handleCloseModal}
        maxWidth="md"
        fullWidth
        TransitionComponent={Grow}
        transitionDuration={300}
        PaperProps={{
          sx: {
            borderRadius: 3,
            boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
            bgcolor: 'white'
          }
        }}
      >
        <DialogTitle sx={{ 
          bgcolor: 'primary.main', 
          color: 'white',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          pr: 1,
          py: 3
        }}>
          <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
            Apply for PWD Identification
          </Typography>
          <IconButton
            onClick={handleCloseModal}
            sx={{ 
              color: 'white',
              '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' }
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ p: 0, bgcolor: 'white' }}>
          <ApplicationForm />
        </DialogContent>
        <DialogActions sx={{ 
          p: 3, 
          bgcolor: 'grey.50',
          borderTop: '1px solid',
          borderColor: 'grey.200'
        }}>
          <Button 
            onClick={handleCloseModal}
            variant="outlined"
            sx={{ 
              borderColor: 'primary.main',
              color: 'primary.main',
              borderWidth: 2,
              px: 4,
              py: 1.5,
              fontWeight: 600,
              '&:hover': { 
                borderColor: 'primary.dark',
                bgcolor: 'primary.main',
                color: 'white'
              }
            }}
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default LandingPage;