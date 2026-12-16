

import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";


const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore login after refreshing the browser
 useEffect(() => {
  const savedToken = localStorage.getItem("atithi_token");
  const savedUser = localStorage.getItem("atithi_user");

  if (savedToken && savedUser) {
    setToken(savedToken);
    setUser(JSON.parse(savedUser));
  }

  setLoading(false);
}, []);

  // REGISTER
  const register = async (userData) => {
    try {
      const response = await api.post("/auth/register", userData);

      const { token, user } = response.data;

      localStorage.setItem("atithi_token", token);
      localStorage.setItem("atithi_user", JSON.stringify(user));

      setToken(token);
      setUser(user);

      return {
        success: true,
        user,
      };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message ||
          "Registration failed. Please try again.",
      };
    }
  };

  // LOGIN
  const login = async (email, password) => {
    try {
      const response = await api.post("/auth/login", {
        email,
        password,
      });

      const { token, user } = response.data;

      localStorage.setItem("atithi_token", token);
      localStorage.setItem("atithi_user", JSON.stringify(user));

      setToken(token);
      setUser(user);

      return {
        success: true,
        user,
      };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message ||
          "Login failed. Please try again.",
      };
    }
  };

  // LOGOUT
const logout = () => {
  localStorage.removeItem("atithi_token");
  localStorage.removeItem("atithi_user");

  setToken(null);
  setUser(null);
};

  const value = {
    user,
    token,
    loading,
    register,
    login,
    logout,
    isAuthenticated: !!user && !!token,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}