import React, { useState } from 'react';
import { Form } from 'react-bootstrap';
import { useLocation, useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { FiKey } from 'react-icons/fi';
import api, { errorMessage } from '../api';
import { AuthCard, ErrorAlert, Field, SubmitButton, usePageTitle } from '../components/ui';
import { passwordRules } from './passwordRules';
import { t } from '../i18n';

function ResetPassword() {
  usePageTitle(t("Nuova password"));
  const navigate = useNavigate();
  const location = useLocation();
  const token = new URLSearchParams(location.search).get('token');
  const [error, setError] = useState(token ? '' : t("Link mancante o non valido"));
  const [done, setDone] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const formik = useFormik({
    initialValues: { newPassword: '', confirmPassword: '' },
    validationSchema: Yup.object(passwordRules('newPassword')),
    onSubmit: (values) => {
      setIsLoading(true);
      setError('');
      const formData = new FormData();
      formData.append('token', token);
      formData.append('newPassword', values.newPassword);
      api.post('/users/reset-password', formData)
        .then((response) => {
          setDone(response.data);
          setTimeout(() => navigate('/login'), 2000);
        })
        .catch((err) => setError(errorMessage(err, t("Errore nel recupero della password. Riprova."))))
        .finally(() => setIsLoading(false));
    },
  });

  return (
    <AuthCard icon={<FiKey />} title={t("Scegli una nuova password")} subtitle={t("Almeno 8 caratteri, con lettere e numeri.")} width={5}>
      {done ? <ErrorAlert variant="success" error={done} /> : (
        <Form noValidate onSubmit={formik.handleSubmit}>
          <Field formik={formik} name="newPassword" type="password" label={t("Nuova password")} autoComplete="new-password" />
          <Field formik={formik} name="confirmPassword" type="password" label={t("Conferma la password")} autoComplete="new-password" />
          <SubmitButton loading={isLoading} disabled={!token}>{t("Salva la password")}</SubmitButton>
        </Form>
      )}
      <ErrorAlert error={error} />
    </AuthCard>
  );
}

export default ResetPassword;
