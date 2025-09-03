// src/contexts/AuthContext.js
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('auth.currentUser');
      if (raw) {
        const user = JSON.parse(raw);
        // Only set user if the data is valid and not expired
        if (user && user.id && user.role) {
          setCurrentUser(user);
        } else {
          // Clear invalid data
          localStorage.removeItem('auth.currentUser');
        }
      }
    } catch (error) {
      // Clear corrupted data
      localStorage.removeItem('auth.currentUser');
      console.error('Error parsing stored user data:', error);
    }
    setLoading(false);
  }, []);

  const login = async ({ username, password }) => {
    // Placeholder: accept any credentials and set a demo role
    const demoUser = { id: 1, username, role: 'Admin' };
    setCurrentUser(demoUser);
    localStorage.setItem('auth.currentUser', JSON.stringify(demoUser));
    return demoUser;
  };

  const register = async (payload) => {
    // Placeholder: immediately set a user with selected role
    const demoUser = { id: Date.now(), email: payload.email, role: payload.role };
    setCurrentUser(demoUser);
    localStorage.setItem('auth.currentUser', JSON.stringify(demoUser));
    return demoUser;
  };

  const logout = async () => {
    setCurrentUser(null);
    localStorage.removeItem('auth.currentUser');
  };

  const value = useMemo(() => ({ 
    currentUser, 
    login, 
    register, 
    logout,
    isAuthenticated: !!currentUser 
  }), [currentUser]);

  if (loading) return null;

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}


