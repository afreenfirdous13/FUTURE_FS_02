import { createContext, useState, useEffect, useCallback } from 'react';
import { loginAdmin as apiLogin, getMe } from '../services/api';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('crm_token'));
  const [loading, setLoading] = useState(true);

  const isAuthenticated = !!user && !!token;

  // Verify token on mount
  useEffect(() => {
    const verifyToken = async () => {
      const storedToken = localStorage.getItem('crm_token');
      if (!storedToken) {
        setLoading(false);
        return;
      }

      try {
        const data = await getMe();
        setUser(data.user || data);
        setToken(storedToken);
      } catch (error) {
        console.error('Token verification failed:', error);
        localStorage.removeItem('crm_token');
        localStorage.removeItem('crm_user');
        setUser(null);
        setToken(null);
      } finally {
        setLoading(false);
      }
    };

    verifyToken();
  }, []);

  const login = useCallback(async (email, password) => {
    const data = await apiLogin(email, password);
    const authToken = data.token;
    const authUser = data.user || data;

    localStorage.setItem('crm_token', authToken);
    localStorage.setItem('crm_user', JSON.stringify(authUser));
    setToken(authToken);
    setUser(authUser);

    return data;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('crm_token');
    localStorage.removeItem('crm_user');
    setToken(null);
    setUser(null);
  }, []);

  const value = {
    user,
    token,
    loading,
    login,
    logout,
    isAuthenticated,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
