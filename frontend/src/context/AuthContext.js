import { createContext, useContext, useState } from 'react';
import api from '../utils/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('rr_user') || 'null'));
  const [loading, setLoading] = useState(false);

  const save = (userData, token) => {
    localStorage.setItem('rr_token', token);
    localStorage.setItem('rr_user', JSON.stringify(userData));
    setUser(userData);
  };

  const register = async (data) => {
    setLoading(true);
    try {
      const res = await api.post('/auth/register', data);
      save(res.data.user, res.data.token);
      return { success: true };
    } catch (err) { return { success: false, message: err.response?.data?.message || 'Registration failed.' }; }
    finally { setLoading(false); }
  };

  const login = async (email, password) => {
    setLoading(true);
    try {
      const res = await api.post('/auth/login', { email, password });
      save(res.data.user, res.data.token);
      const sid = localStorage.getItem('rr_session');
      if (sid) api.post('/visitors/link', { sessionId: sid }).catch(() => {});
      return { success: true, user: res.data.user };
    } catch (err) { return { success: false, message: err.response?.data?.message || 'Login failed.' }; }
    finally { setLoading(false); }
  };

  const adminLogin = async (email, password) => {
    setLoading(true);
    try {
      const res = await api.post('/auth/admin-login', { email, password });
      save(res.data.user, res.data.token);
      return { success: true };
    } catch (err) { return { success: false, message: err.response?.data?.message || 'Invalid admin credentials.' }; }
    finally { setLoading(false); }
  };

  const logout = () => {
    localStorage.removeItem('rr_token');
    localStorage.removeItem('rr_user');
    setUser(null);
  };

  const updateProfile = async (data) => {
    try {
      const res = await api.put('/auth/me', data);
      const updated = { ...user, ...res.data.user };
      localStorage.setItem('rr_user', JSON.stringify(updated));
      setUser(updated);
      return { success: true };
    } catch (err) { return { success: false, message: err.response?.data?.message }; }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, adminLogin, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
