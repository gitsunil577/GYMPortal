import { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedToken = localStorage.getItem('gym_token');
    if (!savedToken) { setLoading(false); return; }

    setToken(savedToken);
    authAPI.me()
      .then((res) => {
        setUser(res.data.user);
        localStorage.setItem('gym_user', JSON.stringify(res.data.user));
      })
      .catch(() => {
        localStorage.removeItem('gym_token');
        localStorage.removeItem('gym_user');
        setToken(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const login = (userData, authToken) => {
    setUser(userData);
    setToken(authToken);
    localStorage.setItem('gym_token', authToken);
    localStorage.setItem('gym_user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('gym_token');
    localStorage.removeItem('gym_user');
  };

  const updateUser = (userData) => {
    setUser(userData);
    localStorage.setItem('gym_user', JSON.stringify(userData));
  };

  const isAdmin = () => user?.role === 'admin';
  const isUser = () => user?.role === 'user';
  const isAuthenticated = () => !!token;

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout, updateUser, isAdmin, isUser, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
