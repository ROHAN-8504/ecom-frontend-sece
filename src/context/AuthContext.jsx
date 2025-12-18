import { createContext, useState } from 'react';

const AuthContext = createContext();

const getInitialToken = () => localStorage.getItem('token') || null;
const getInitialUser = () => {
  const storedUser = localStorage.getItem('user');
  return storedUser ? JSON.parse(storedUser) : null;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getInitialUser);
  const [token, setToken] = useState(getInitialToken);
  const [loading, setLoading] = useState(false);

  const API_URL = 'https://ecommerce-backend-sece.onrender.com';

  const signup = async (username, email, password) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password }),
      });
      const data = await response.json();
      setLoading(false);
      return data;
    } catch (error) {
      setLoading(false);
      return { msg: error.message };
    }
  };

  const signin = async (username, password) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/signin`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await response.json();
      
      if (data.token) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify({ username }));
        setToken(data.token);
        setUser({ username });
      }
      
      setLoading(false);
      return data;
    } catch (error) {
      setLoading(false);
      return { msg: error.message };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  };

  const value = {
    user,
    token,
    loading,
    signup,
    signin,
    logout,
    isAuthenticated: !!token,
    API_URL,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthContext;
