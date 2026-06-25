// src/context/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import jwtDecode from 'jwt-decode';
import axios from 'axios';

const AuthContext = createContext();

const decodeUserFromToken = (token) => {
  if (!token) return null;

  try {
    const decoded = jwtDecode(token);
    const isExpired = decoded.exp && decoded.exp * 1000 <= Date.now();

    if (isExpired) return null;

    return { id: decoded.id, email: decoded.email, name: decoded.name };
  } catch (err) {
    return null;
  }
};

const clearStoredAuth = () => {
  localStorage.removeItem('token');
  delete axios.defaults.headers.common.Authorization;
};

const getInitialAuth = () => {
  const storedToken = localStorage.getItem('token');
  const storedUser = decodeUserFromToken(storedToken);

  if (!storedUser) {
    clearStoredAuth();
    return { token: null, user: null };
  }

  axios.defaults.headers.common.Authorization = `Bearer ${storedToken}`;
  return { token: storedToken, user: storedUser };
};

export const AuthProvider = ({ children }) => {
  const [initialAuth] = useState(getInitialAuth);
  const [token, setToken] = useState(initialAuth.token);
  const [user, setUser] = useState(initialAuth.user);

  useEffect(() => {
    if (!token) {
      clearStoredAuth();
      setUser(null);
      return;
    }

    const decodedUser = decodeUserFromToken(token);
    if (!decodedUser) {
      clearStoredAuth();
      setToken(null);
      setUser(null);
      return;
    }

    axios.defaults.headers.common.Authorization = `Bearer ${token}`;
    setUser(decodedUser);
  }, [token]);

  const login = async (email, password) => {
    const res = await axios.post('/api/auth/login', { email, password });
    const { token: newToken } = res.data;
    localStorage.setItem('token', newToken);
    axios.defaults.headers.common.Authorization = `Bearer ${newToken}`;
    setToken(newToken);
  };

  const register = async (name, email, password) => {
    const res = await axios.post('/api/auth/register', { name, email, password });
    const { token: newToken } = res.data;
    localStorage.setItem('token', newToken);
    axios.defaults.headers.common.Authorization = `Bearer ${newToken}`;
    setToken(newToken);
  };

  const logout = () => {
    clearStoredAuth();
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ token, user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
