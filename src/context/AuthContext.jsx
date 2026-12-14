import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const AuthContext = createContext(null);
const SESSION_KEY = 'medisphere-demo-session';

function readSession() {
  try {
    const user = JSON.parse(sessionStorage.getItem(SESSION_KEY) || 'null');
    return user && typeof user.name === 'string' && typeof user.email === 'string' ? { name: user.name, email: user.email, role: 'patient' } : null;
  } catch { return null; }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readSession);

  const saveSession = useCallback(nextUser => {
    try { sessionStorage.setItem(SESSION_KEY, JSON.stringify(nextUser)); } catch { /* Continue in memory if storage is unavailable. */ }
    setUser(nextUser);
  }, []);

  const login = useCallback(({ email }) => {
    const cleanEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) return { ok: false, message: 'Enter a valid email address.' };
    saveSession({ name: cleanEmail.split('@')[0], email: cleanEmail, role: 'patient' });
    return { ok: true };
  }, [saveSession]);

  const register = useCallback(({ firstName, lastName, email }) => {
    saveSession({ name: `${firstName.trim()} ${lastName.trim()}`, email: email.trim().toLowerCase(), role: 'patient' });
    return { ok: true };
  }, [saveSession]);

  const logout = useCallback(() => {
    try { sessionStorage.removeItem(SESSION_KEY); } catch { /* The in-memory session can still be cleared. */ }
    setUser(null);
  }, []);

  const value = useMemo(() => ({ user, login, register, logout, isAuthenticated: Boolean(user) }), [user, login, register, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() { return useContext(AuthContext); }
