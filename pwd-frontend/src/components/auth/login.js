// src/components/auth/login.js
import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  TextField,
  Button,
  Container,
  Grid,
  Avatar,
  IconButton
} from '@mui/material';
import { ArrowBack as ArrowBackIcon } from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';

function Login({ onSuccess }) {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [errors, setErrors] = useState({});

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    const newErrors = {};
    if (!formData.username) newErrors.username = 'Username is required';
    if (!formData.password) newErrors.password = 'Password is required';
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      // TODO: Implement actual login logic
      console.log('Login attempt:', formData);
      if (onSuccess) onSuccess();
    } catch (error) {
      console.error('Login error:', error);
    }
  };

  const handleBackToLanding = () => {
    window.location.href = '/';
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* Header with PDAO Logo and Back Button */}
      <AppBar position="static" sx={{ bgcolor: '#253D90' }}>
        <Toolbar sx={{ py: 1.5, px: { xs: 2, md: 4 } }}>
          <IconButton
            edge="start"
            color="inherit"
            onClick={handleBackToLanding}
            sx={{ mr: 2 }}
          >
            <ArrowBackIcon />
          </IconButton>
          
          <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
            <Avatar 
              sx={{ 
                bgcolor: 'white', 
                color: '#1B2631',
                width: 52,
                height: 52,
                mr: 2,
                border: '2px solid #E74C3C'
              }}
            >
              <Box sx={{ fontSize: '1rem', fontWeight: 'bold' }}>PDAO</Box>
            </Avatar>
            <Typography 
              variant="h6" 
              component="div" 
              sx={{ 
                fontWeight: 'bold',
                color: 'white'
              }}
            >
              CABUYAO PDAO RMS
            </Typography>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Main Content - Two Column Layout */}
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
          textAlign: 'center'
        }}>
          {/* Left section content can be added here in the future */}
          <Typography variant="h4" sx={{ color: 'grey.400', opacity: 0.5 }}>
            Welcome to PDAO Management System
          </Typography>
        </Box>

        {/* Right Section - Dark Blue Login Panel (fixed on right side) */}
        <Box sx={{ 
          position: 'fixed',
          right: 0,
          top: '75px', // Adjusted to start below the header
          width: '400px',
          height: 'calc(100vh - 75px)', // Adjusted height to match
          bgcolor: '#1C4C74',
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
            variant="h4" 
            sx={{ 
              fontWeight: 'bold', 
              mb: 4, 
              textAlign: 'center',
              textShadow: '0 2px 4px rgba(0,0,0,0.3)'
            }}
          >
            PDAO Office Cabuyao
          </Typography>

          {/* PDAO Logo */}
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 6 }}>
            <Box sx={{ 
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}>
              {/* Main Logo Circle */}
              <Avatar sx={{ 
                width: 140, 
                height: 140, 
                bgcolor: 'white',
                border: '4px solid #1B2631',
                position: 'relative',
                mb: 2
              }}>
                <Box sx={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  alignItems: 'center',
                  color: '#1B2631'
                }}>
                  <Box sx={{ fontSize: '3rem', mb: 1 }}>♿</Box>
                  <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#1B2631' }}>
                    PDAO
                  </Typography>
                </Box>
              </Avatar>
              
              {/* Ring with Text */}
              <Box sx={{
                position: 'absolute',
                top: -10,
                left: -10,
                right: -10,
                bottom: -10,
                border: '3px solid #1B2631',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'center',
                width: 160,
                height: 160,
                pb: 2
              }}>
                <Typography 
                  variant="caption" 
                  sx={{ 
                    color: '#1B2631',
                    fontSize: '0.7rem',
                    fontWeight: 600,
                    textAlign: 'center',
                    lineHeight: 1.2,
                    maxWidth: 120
                  }}
                >
                
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* Login Form */}
          <Box component="form" onSubmit={handleSubmit} sx={{ mt: 4 }}>
            {/* Username Field */}
            <Box sx={{ mb: 3 }}>
              <Typography 
                variant="body1" 
                sx={{ 
                  mb: 1, 
                  fontWeight: 600,
                  color: 'white'
                }}
              >
                Username
              </Typography>
              <TextField
                fullWidth
                placeholder="Username"
                value={formData.username}
                onChange={(e) => handleInputChange('username', e.target.value)}
                error={!!errors.username}
                helperText={errors.username}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    bgcolor: 'white',
                    '& fieldset': {
                      borderColor: '#1B2631',
                      borderWidth: 1
                    },
                    '&:hover fieldset': {
                      borderColor: '#2C3E50',
                      borderWidth: 2
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#2C3E50',
                      borderWidth: 2
                    }
                  },
                  '& .MuiInputBase-input': {
                    color: '#2C3E50',
                    fontSize: '1rem'
                  },
                  '& .MuiFormHelperText-root': {
                    color: '#F39C12',
                    fontSize: '0.8rem'
                  }
                }}
              />
            </Box>

            {/* Password Field */}
            <Box sx={{ mb: 3 }}>
              <Typography 
                variant="body1" 
                sx={{ 
                  mb: 1, 
                  fontWeight: 600,
                  color: 'white'
                }}
              >
                Password
              </Typography>
              <TextField
                fullWidth
                type="password"
                placeholder="Password"
                value={formData.password}
                onChange={(e) => handleInputChange('password', e.target.value)}
                error={!!errors.password}
                helperText={errors.password}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    bgcolor: 'white',
                    '& fieldset': {
                      borderColor: '#1B2631',
                      borderWidth: 1
                    },
                    '&:hover fieldset': {
                      borderColor: '#2C3E50',
                      borderWidth: 2
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#2C3E50',
                      borderWidth: 2
                    }
                  },
                  '& .MuiInputBase-input': {
                    color: '#2C3E50',
                    fontSize: '1rem'
                  },
                  '& .MuiFormHelperText-root': {
                    color: '#F39C12',
                    fontSize: '0.8rem'
                  }
                }}
              />
            </Box>

            {/* Forgot Password Link */}
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 4 }}>
              <Typography 
                variant="body2" 
                sx={{ 
                  color: 'white',
                  textDecoration: 'underline',
                  cursor: 'pointer',
                  '&:hover': {
                    opacity: 0.8
                  }
                }}
              >
                Forgot Password
              </Typography>
            </Box>

            {/* Login Buttons */}
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Button
                type="submit"
                fullWidth
                variant="contained"
                sx={{
                  bgcolor: '#4CAF50',
                  color: 'white',
                  py: 2,
                  fontSize: '1.1rem',
                  fontWeight: 'bold',
                  borderRadius: 2,
                  '&:hover': {
                    bgcolor: '#388E3C'
                  }
                }}
              >
                Login
              </Button>
              
              <Button
                fullWidth
                variant="contained"
                sx={{
                  bgcolor: '#4CAF50',
                  color: 'white',
                  py: 2,
                  fontSize: '1.1rem',
                  fontWeight: 'bold',
                  borderRadius: 2,
                  '&:hover': {
                    bgcolor: '#388E3C'
                  }
                }}
              >
                User Login
              </Button>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default Login;