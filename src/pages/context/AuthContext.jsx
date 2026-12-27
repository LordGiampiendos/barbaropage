import React, { createContext, useState, useContext } from 'react';
import api from '../../api';

const AuthContext = createContext();

function readUser() {
  try {
    return JSON.parse(localStorage.getItem('user')) || null;
  } catch {
    return null;
  }
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(readUser);
  const [email, setEmail] = useState('');

  const login = (userData) => {
    setUser(userData);
    try { localStorage.setItem('user', JSON.stringify(userData)); } catch { /* storage non disponibile */ }
  };

  // email in attesa del codice MFA
  const loginT = (value) => setEmail(value);

  /** Pulisce i dati locali senza chiamare il server (sessione già chiusa o account eliminato). */
  const clear = () => {
    setUser(null);
    try { localStorage.removeItem('user'); } catch { /* storage non disponibile */ }
  };

  const logout = () => api.post('/session/logout', 0)
    .catch(() => { /* la sessione può essere già scaduta */ })
    .finally(clear);

  return (
    <AuthContext.Provider value={{ user, email, login, logout, loginT, clear }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
