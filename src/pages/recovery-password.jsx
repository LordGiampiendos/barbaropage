import React, { useState } from 'react';
import { Form } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { FiKey } from 'react-icons/fi';
import api, { errorMessage } from '../api';
import { AuthCard, ErrorAlert, Field, SubmitButton, usePageTitle } from '../components/ui';
import { t } from '../i18n';

function RecoveryPassword() {
  usePageTitle(t("Recupera la password"));
  const [error, setError] = useState('');
  const [sent, setSent] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const formik = useFormik({
    initialValues: { email: '' },
    validationSchema: Yup.object({
      email: Yup.string().email(t("Formato email non valido")).required(t("L'email è obbligatoria")),
    }),
    onSubmit: (values) => {
      setIsLoading(true);
      setError('');
      api.post('/users/recovery-password', values)
        .then((response) => setSent(response.data))
        .catch((err) => setError(errorMessage(err, t("Si è verificato un errore. Riprova."))))
        .finally(() => setIsLoading(false));
    },
  });

  return (
    <AuthCard icon={<FiKey />} title={t("Password dimenticata?")} subtitle={t("Inserisci la tua email: ti invieremo un link per sceglierne una nuova.")} width={5}>
      {sent ? <ErrorAlert variant="success" error={sent} /> : (
        <Form noValidate onSubmit={formik.handleSubmit}>
          <Field formik={formik} name="email" type="email" label={t("Email")} autoComplete="email" />
          <SubmitButton loading={isLoading}>{t("Invia il link")}</SubmitButton>
        </Form>
      )}
      <ErrorAlert error={error} />
      <p className="text-center mt-4 mb-0"><Link to="/login">{t("Torna all'accesso")}</Link></p>
    </AuthCard>
  );
}

export default RecoveryPassword;
