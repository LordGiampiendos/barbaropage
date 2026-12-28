import React, { useEffect } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import NavBar from './components/navbar';
import Footer from './components/footer';
import Home from './pages/home';
import ProfilePage from './pages/profile';
import EditEmailPage from './pages/edit-email';
import VerifieEmailPage from './pages/verifie-email';
import EditProfilePage from './pages/edit-profile';
import SecurityPage from './pages/edit-security';
import Login from './pages/login';
import LogoutPage from './pages/logout';
import OTP from './pages/otp';
import EditPassword from './pages/edit-password';
import RecoveryPassword from './pages/recovery-password';
import ResetPassword from './pages/reset-password';
import InsertPassword from './pages/insert-password';
import Registration from './pages/registration';
import PageNotFound from './components/error';
import CookieConsent from './legal/CookieConsent';
import ChatBot from './components/ChatBot';
import { CookiePolicy, PrivacyPolicy } from './legal/LegalPages';
import { useAuth } from './pages/context/AuthContext';
import api from './api';

// pagine per chi non ha fatto l'accesso: con una sessione attiva si torna alla home
const GUEST_ONLY = ['/login', '/registration', '/recovery-password', '/reset-password', '/verifie-email'];
// pagine aperte a tutti
const PUBLIC = ['/', '/OTP', '/privacy', '/cookie', ...GUEST_ONLY];

function App() {
  const { login, clear } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    api.post('/session/get-session-data', 0)
      .then((response) => {
        login(response.data);
        if (GUEST_ONLY.includes(location.pathname)) navigate('/');
      })
      .catch(() => {
        clear();
        if (!PUBLIC.includes(location.pathname) && location.pathname !== '/logout') navigate('/login');
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  // nuova pagina: si riparte dall'alto (i link alle sezioni della home scorrono fino alla sezione)
  useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(location.hash.slice(1));
      if (el) { el.scrollIntoView(); return; }
    }
    window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

  return (
    <div className="app-shell">
      <NavBar />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/edit-email" element={<EditEmailPage />} />
          <Route path="/verifie-email" element={<VerifieEmailPage />} />
          <Route path="/edit-profile" element={<EditProfilePage />} />
          <Route path="/edit-security" element={<SecurityPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/logout" element={<LogoutPage />} />
          <Route path="/OTP" element={<OTP />} />
          <Route path="/edit-password" element={<EditPassword />} />
          <Route path="/recovery-password" element={<RecoveryPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/insert-password" element={<InsertPassword />} />
          <Route path="/registration" element={<Registration />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/cookie" element={<CookiePolicy />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </main>
      <CookieConsent />
      <ChatBot />
      <Footer />
    </div>
  );
}

export default App;
