import { createContext, useState, useEffect, useCallback } from 'react';
import {
  fetchCurrentUser,
  loginUser,
  googleAuthUser,
  registerUser,
  logoutUser,
} from '../api/authApi.js';

const SESSION_HINT_KEY = 'fytrova_has_session';

function setSessionHint(active) {
  try {
    if (active) {
      localStorage.setItem(SESSION_HINT_KEY, '1');
    } else {
      localStorage.removeItem(SESSION_HINT_KEY);
    }
  } catch {
    // Ignore storage errors in restricted environments
  }
}

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = useCallback(async () => {
    try {
      const data = await fetchCurrentUser();
      setUser(data.user);
      setProfile(data.profile || null);
      setSessionHint(true);
      return data;
    } catch {
      setUser(null);
      setProfile(null);
      setSessionHint(false);
      return null;
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    let hasHint = false;
    try {
      hasHint = localStorage.getItem(SESSION_HINT_KEY) === '1';
    } catch {
      hasHint = false;
    }

    // Avoid an unnecessary 401 network call on the public landing page for first-time visitors
    if (window.location.pathname === '/' && !hasHint) {
      setLoading(false);
      return () => {
        mounted = false;
      };
    }

    fetchCurrentUser()
      .then((data) => {
        if (mounted) {
          setUser(data.user);
          setProfile(data.profile || null);
          setSessionHint(true);
        }
      })
      .catch(() => {
        if (mounted) {
          setUser(null);
          setProfile(null);
          setSessionHint(false);
        }
      })
      .finally(() => {
        if (mounted) {
          setLoading(false);
        }
      });

    return () => {
      mounted = false;
    };
  }, []);

  const login = async (credentials) => {
    await loginUser(credentials);
    return refreshUser();
  };

  const loginWithGoogle = async (credential) => {
    await googleAuthUser(credential);
    return refreshUser();
  };

  const register = async (payload) => {
    const data = await registerUser(payload);
    setUser(data.user);
    setProfile(null);
    setSessionHint(true);
    return data;
  };

  const logout = async () => {
    await logoutUser();
    setUser(null);
    setProfile(null);
    setSessionHint(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        loading,
        login,
        loginWithGoogle,
        register,
        logout,
        setProfile,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
