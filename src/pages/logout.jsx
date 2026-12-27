import React, { useEffect } from 'react';
import { Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { FiLogOut } from 'react-icons/fi';
import { useAuth } from './context/AuthContext';
import { AuthCard, usePageTitle } from '../components/ui';
import { t } from '../i18n';

function LogoutPage() {
  usePageTitle(t("Disconnessione"));
  const navigate = useNavigate();
  const { logout } = useAuth();

  useEffect(() => {
    logout();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AuthCard icon={<FiLogOut />} title={t("Sei uscito dal tuo account")} subtitle={t("A presto!")} width={5}>
      <div className="d-grid gap-2">
        <Button size="lg" onClick={() => navigate('/login')}>{t("Accedi di nuovo")}</Button>
        <Button variant="outline-secondary" onClick={() => navigate('/')}>{t("Torna alla home")}</Button>
      </div>
    </AuthCard>
  );
}

export default LogoutPage;
