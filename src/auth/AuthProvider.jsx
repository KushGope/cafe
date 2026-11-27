import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import { fetchClient } from "../api/fetchClient";
import { API_ENDPOINTS } from "../api/endpoints";

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem("token");

    if (!token) return null;

    try {
      return JSON.parse(localStorage.getItem("user"));
    } catch {
      return null;
    }
  });

  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  // LISTEN FOR TOKEN EXPIRATION
  useEffect(() => {
    const handleAuthExpired = () => {
      setUser(null);
    };

    window.addEventListener("flora-auth-expired", handleAuthExpired);

    return () => {
      window.removeEventListener("flora-auth-expired", handleAuthExpired);
    };
  }, []);

  // SHARED AUTHENTICATION SUCCESS HANDLER
  const saveAuth = (data) => {
    if (!data.success || !data.user || !data.token) {
      throw new Error(data.message || "Authentication failed.");
    }

    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));

    setUser(data.user);

    return data;
  };

  // NORMAL LOGIN
  const login = async (phone, password) => {
    setLoading(true);

    try {
      const data = await fetchClient(API_ENDPOINTS.AUTH.LOGIN, {
        method: "POST",
        auth: false,
        body: {
          username: phone,
          password,
        },
      });

      return saveAuth(data);
    } finally {
      setLoading(false);
    }
  };

  // GOOGLE LOGIN
  const googleLogin = async (idToken, number = null) => {
    if (!idToken) {
      throw new Error("Google authentication token is missing.");
    }

    setGoogleLoading(true);

    try {
      const body = { idToken };

      // Include mobile number only when provided
      if (number) {
        body.mobileNumber = number;
      }

      const data = await fetchClient(API_ENDPOINTS.AUTH.GOOGLE_LOGIN, {
        method: "POST",
        auth: false,
        body,
      });

      if (data.requiresMobileNumber) {
        return data;
      }
      // console.log("[Google Login Test] Intermediate backend response:", data);

      // Existing account login or completed registration
      if (data.success && data.token && data.user) return saveAuth(data);

      return data;
    } catch (error) {
      console.error("Google Login Failed:", error.data || error.message);
      throw error;
    } finally {
      setGoogleLoading(false);
    }
  };

  // LOGOUT
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        googleLoading,
        isAuthenticated: Boolean(user),
        login,
        googleLogin,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
