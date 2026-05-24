import React, { createContext, useEffect, useState } from 'react';
import { appParams } from '@/lib/app-params';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoadingAuth, setIsLoadingAuth] = useState(true);
  const [authError, setAuthError] = useState(null);

  // NOTE: The rest of this app (portfolio site) should still render even if
  // auth backend is misconfigured/unavailable.
  useEffect(() => {
    let cancelled = false;

    const boot = async () => {
      try {
        setIsLoadingAuth(true);
        setAuthError(null);

        // If there is no token, consider the user unauthenticated.
        if (!appParams?.token) {
          if (cancelled) return;
          setIsAuthenticated(false);
          setUser(null);
          setIsLoadingAuth(false);
          return;
        }

        // If token exists, you can plug real auth checks here.
        // For now we avoid crashing the whole UI.
        if (cancelled) return;
        setIsAuthenticated(false);
        setUser(null);
        setIsLoadingAuth(false);
      } catch (e) {
        if (cancelled) return;
        setAuthError(e);
        setIsAuthenticated(false);
        setUser(null);
        setIsLoadingAuth(false);
      }
    };

    boot();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        isLoadingAuth,
        authError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;



