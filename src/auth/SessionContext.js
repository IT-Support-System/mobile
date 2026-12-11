import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import authService from './authService';
import { clearSession, readSession, writeSession } from './sessionStorage';

const SessionContext = createContext(null);

export function SessionProvider({ children }) {
  const [session, setSession] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [initializationError, setInitializationError] = useState('');

  const retryInitialization = useCallback(async () => {
    setIsLoading(true);
    setInitializationError('');
    try {
      setSession(await readSession());
    } catch (error) {
      setInitializationError(error.message || 'Unable to load the saved session.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    retryInitialization();
  }, [retryInitialization]);

  const saveAuthenticatedSession = useCallback(async (nextSession) => {
    await writeSession(nextSession);
    setSession(nextSession);
  }, []);

  const signIn = useCallback(async (email, password) => {
    const nextSession = await authService.login(email.trim(), password);
    await saveAuthenticatedSession(nextSession);
  }, [saveAuthenticatedSession]);

  const register = useCallback(async (email, password) => {
    const nextSession = await authService.register(email.trim(), password);
    await saveAuthenticatedSession(nextSession);
  }, [saveAuthenticatedSession]);

  const signOut = useCallback(async () => {
    await clearSession();
    setSession(null);
  }, []);

  const value = useMemo(() => ({
    session,
    isLoading,
    initializationError,
    retryInitialization,
    signIn,
    register,
    signOut,
  }), [
    session,
    isLoading,
    initializationError,
    retryInitialization,
    signIn,
    register,
    signOut,
  ]);

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession() {
  const context = useContext(SessionContext);
  if (!context) {
    throw new Error('useSession must be used within a SessionProvider.');
  }
  return context;
}
