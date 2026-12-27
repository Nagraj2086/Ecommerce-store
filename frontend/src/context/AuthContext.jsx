import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  loginUser,
  getProfile,
  refreshAccessToken,
} from "../api/authApi";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {

  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(true);

  const [authError, setAuthError] = useState("");

  // Remove stored authentication data

  const clearAuth = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    setUser(null);
  };

  // Login function

  const login = async (credentials) => {

    const tokens = await loginUser(credentials);

    const profile = await getProfile(tokens.access);

    localStorage.setItem("access", tokens.access);
    localStorage.setItem("refresh", tokens.refresh);

    setUser(profile);
    setAuthError("");

    return profile;
  };

  // Logout function

  const logout = () => {
    clearAuth();
    setAuthError("");
  };

  // Restore authentication on page reload

  useEffect(() => {

    let active = true;

    const restoreSession = async () => {

      const access = localStorage.getItem("access");
      const refresh = localStorage.getItem("refresh");

      if (!access && !refresh) {
        if (active) {
          setLoading(false);
        }
        return;
      }

      try {

        let profile;

        if (access) {
          try {
            profile = await getProfile(access);
          } catch (error) {
            // Only refresh if access token is rejected.
            if (error.response?.status !== 401) {
              throw error;
            }
          }
        }

        if (!profile && refresh) {

          const tokens = await refreshAccessToken(refresh);

          profile = await getProfile(tokens.access);

          if (active) {
            localStorage.setItem("access", tokens.access);

            // Handle rotated refresh token if returned.
            if (tokens.refresh) {
              localStorage.setItem(
                "refresh",
                tokens.refresh
              );
            }
          }
        }

        if (active && profile) {
          setUser(profile);
          setAuthError("");
        }

      } catch (error) {

        if (active) {

          const status = error.response?.status;

          if (status === 401 || status === 403) {
            clearAuth();
            setAuthError("Your session has expired. Please log in again.");
          } else {
            // Keep tokens during temporary network/server errors.
            setAuthError("Unable to verify your session. Reload to retry.");
          }
        }

      } finally {

        if (active) {
          setLoading(false);
        }

      }

    };

    restoreSession();

    return () => {
      active = false;
    };

  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        loading,
        authError,
        isAuthenticated: Boolean(user),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook

export function useAuth() {

  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
}