
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
} from "react";

import {
  loginUser,
  logoutUser,
  refreshUserToken,
} from "../services/authService";

import {
  setApiAccessToken,
  setApiAuthHandlers,
} from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(null);
  const [loading, setLoading] = useState(true);

  const sessionChecked = useRef(false);

  // AUTO LOGIN + TOKEN REFRESH HANDLERS
  useEffect(() => {
    // API se naya token milne par React state update
    setApiAuthHandlers({
      onTokenRefreshed: (newToken) => {
        setAccessToken(newToken);
      },

      // Refresh token expire hone par logout
      onSessionExpired: () => {
        setUser(null);
        setAccessToken(null);
        setApiAccessToken(null);
      },
    });

    if (sessionChecked.current) return;

    sessionChecked.current = true;

    const restoreSession = async () => {
      try {
        const response = await refreshUserToken();

        setUser(response.data.user);
        setAccessToken(response.data.accessToken);
        setApiAccessToken(response.data.accessToken);
      } catch (error) {
        setUser(null);
        setAccessToken(null);
        setApiAccessToken(null);
      } finally {
        setLoading(false);
      }
    };

    restoreSession();
  }, []);

  // LOGIN
  const login = async (credentials) => {
    setLoading(true);

    try {
      const response = await loginUser(credentials);

      setUser(response.data.user);
      setAccessToken(response.data.accessToken);
      setApiAccessToken(response.data.accessToken);

      return response;
    } finally {
      setLoading(false);
    }
  };

  // LOGOUT
  const logout = async () => {
    try {
      await logoutUser();
    } finally {
      setUser(null);
      setAccessToken(null);
      setApiAccessToken(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        accessToken,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// CUSTOM HOOK
export const useAuth = () => {
  return useContext(AuthContext);
};
