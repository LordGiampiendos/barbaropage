import React, { useState } from 'react';
import { Button, Form } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { FiShield } from 'react-icons/fi';
import { useAuth } from './context/AuthContext';
import api, { errorMessage } from '../api';
import { AuthCard, ErrorAlert, Field, SubmitButton, usePageTitle } from '../components/ui';
import { t } from '../i18n';

function OTP() {
  usePageTitle(t("Verifica in due passaggi"));
  const navigate = useNavigate();
  const { login, email } = useAuth();
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const formik = useFormik({
    initialValues: { OTP: '' },
    validationSchema: Yup.object({
      OTP: Yup.string().matches(/^\d{6}$/, t("Il codice è formato da 6 cifre")).required(t("Inserisci il codice")),
    }),
    onSubmit: (values) => {
      setIsLoading(true);
      setError('');
      api.post('/mfa/verify-code-login', { code: values.OTP, email })
        .then((response) => {
          login(response.data);
          navigate('/');
        })
        .catch((err) => setError(errorMessage(err, t("Codice non valido. Riprova."))))
        .finally(() => setIsLoading(false));
    },
  });

  return (
    <AuthCard icon={<FiShield />} title={t("Verifica in due passaggi")} subtitle={t("Inserisci il codice a 6 cifre generato dalla tua app di autenticazione.")} width={5}>
      {email && <p className="text-center small text-muted">{email}</p>}
      <Form noValidate onSubmit={formik.handleSubmit}>
        <Form.Group className="mb-3" controlId="f-otp">
          <Form.Control className="text-center fs-3" style={{ letterSpacing: '.5em' }} inputMode="numeric" maxLength={6} autoComplete="one-time-code"
            placeholder="••••••" {...formik.getFieldProps('OTP')} isInvalid={Boolean(formik.touched.OTP && formik.errors.OTP)} autoFocus />
          <Form.Control.Feedback type="invalid">{formik.errors.OTP}</Form.Control.Feedback>
        </Form.Group>
        <SubmitButton loading={isLoading}>{t("Verifica")}</SubmitButton>
      </Form>
      <ErrorAlert error={error} />
      <div className="text-center mt-3"><Button variant="link" onClick={() => navigate('/login')}>{t("Torna all'accesso")}</Button></div>
    </AuthCard>
  );
}

export default OTP;
