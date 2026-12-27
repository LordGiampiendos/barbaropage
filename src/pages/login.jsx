import React, { useState } from 'react';
import { Form } from 'react-bootstrap';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { FiLogIn } from 'react-icons/fi';
import { useAuth } from './context/AuthContext';
import api, { errorMessage } from '../api';
import GoogleButton from '../components/GoogleButton';
import { AuthCard, Divider, ErrorAlert, Field, SubmitButton, usePageTitle } from '../components/ui';
import { IN_APP } from '../config';
import { t } from '../i18n';

function Login() {
  usePageTitle(t("Accedi"));
  const navigate = useNavigate();
  const location = useLocation();
  const success = new URLSearchParams(location.search).get('success');
  const SUCCESS = {
    ok: t("Email verificata: ora puoi accedere."),
    email: t("Email cambiata: accedi con il nuovo indirizzo."),
    password: t("Password aggiornata: accedi di nuovo."),
  };
  const { login, loginT } = useAuth();
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleResult = (promise) => promise
    .then((response) => {
      login(response.data);
      navigate('/');
    })
    .catch((err) => {
      if (err.response?.status === 403 && err.response.data !== 'Account temporaneamente bloccato. Riprova piu\' tardi.') {
        // verifica in due passaggi: il server risponde "MFA" (password) oppure l'email (Google)
        loginT(err.response.data === 'MFA' ? formik.values.email : err.response.data);
        navigate('/OTP');
      } else {
        setError(errorMessage(err, t("Accesso non riuscito. Riprova.")));
      }
    });

  const formik = useFormik({
    initialValues: { email: '', password: '' },
    validationSchema: Yup.object({
      email: Yup.string().email(t("Formato email non valido")).required(t("L'email è obbligatoria")),
      password: Yup.string().required(t("La password è obbligatoria")),
    }),
    onSubmit: (values) => {
      setIsLoading(true);
      setError('');
      handleResult(api.post('/users/login', values)).finally(() => setIsLoading(false));
    },
  });

  return (
    <AuthCard icon={<FiLogIn />} title={t("Bentornato")} subtitle={t("Accedi al tuo account")} width={5}>
      {SUCCESS[success] && <ErrorAlert variant="success" error={SUCCESS[success]} />}
      <Form noValidate onSubmit={formik.handleSubmit} className="mt-3">
        <Field formik={formik} name="email" type="email" label={t("Email")} placeholder={t("nome@esempio.it")} autoComplete="email" />
        <Field formik={formik} name="password" type="password" label={t("Password")} autoComplete="current-password" />
        <div className="text-end mb-3">
          <Link to="/recovery-password" className="small">{t("Password dimenticata?")}</Link>
        </div>
        <SubmitButton loading={isLoading}>{t("Accedi")}</SubmitButton>
      </Form>
      <ErrorAlert error={error} />
      {!IN_APP && (
        <>
          <Divider>{t("oppure")}</Divider>
          <GoogleButton text="signin_with" onError={setError}
            onCredential={(tokenId) => { setError(''); handleResult(api.post('/users/google-login', { tokenId })); }} />
        </>
      )}
      <p className="text-center text-muted mt-4 mb-0">
        {t("Non hai un account?")} <Link to="/registration">{t("Registrati")}</Link>
      </p>
    </AuthCard>
  );
}

export default Login;
