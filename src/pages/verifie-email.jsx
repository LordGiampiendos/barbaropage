import React, { useEffect, useState } from 'react';
import { Button } from 'react-bootstrap';
import { useLocation, useNavigate } from 'react-router-dom';
import { FiMail } from 'react-icons/fi';
import api, { errorMessage } from '../api';
import { AuthCard, ErrorAlert, Loading, usePageTitle } from '../components/ui';
import { t } from '../i18n';

function VerifieEmailPage() {
  usePageTitle(t("Verifica email"));
  const [error, setError] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  const token = new URLSearchParams(location.search).get('token');

  useEffect(() => {
    if (!token) {
      setError(t("Link mancante o non valido"));
      return;
    }
    const formData = new FormData();
    formData.append('token', token);
    api.post('/users/verifie-email', formData)
      .then(() => navigate('/login?success=ok'))
      .catch((err) => setError(errorMessage(err, t("Si è verificato un errore. Riprova."))));
  }, [token, navigate]);

  return (
    <AuthCard icon={<FiMail />} title={t("Verifica email")} width={5}>
      {error ? (
        <>
          <ErrorAlert error={error} />
          <div className="text-center mt-3"><Button onClick={() => navigate('/login')}>{t("Vai all'accesso")}</Button></div>
        </>
      ) : <Loading />}
    </AuthCard>
  );
}

export default VerifieEmailPage;
