import React, { useState } from 'react';
import { Button, Form } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { FiMail } from 'react-icons/fi';
import { useAuth } from './context/AuthContext';
import api, { errorMessage } from '../api';
import { AuthCard, ErrorAlert, Field, SubmitButton, usePageTitle } from '../components/ui';
import { t } from '../i18n';

function EditEmailPage() {
  usePageTitle(t("Cambia email"));
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const formik = useFormik({
    initialValues: { email: '', password: '' },
    validationSchema: Yup.object({
      email: Yup.string().email(t("Formato email non valido")).required(t("L'email è obbligatoria")),
      password: Yup.string().required(t("La password è obbligatoria")),
    }),
    onSubmit: (values) => {
      setIsLoading(true);
      setError('');
      api.post('/users/edit-email', values)
        // la sessione è legata al vecchio indirizzo: si accede di nuovo con quello nuovo
        .then(() => logout().then(() => navigate('/login?success=email')))
        .catch((err) => setError(errorMessage(err, t("Modifica non riuscita. Riprova."))))
        .finally(() => setIsLoading(false));
    },
  });

  return (
    <AuthCard icon={<FiMail />} title={t("Cambia email")} subtitle={user?.email && `${t("Email attuale")}: ${user.email}`} width={5}>
      <Form noValidate onSubmit={formik.handleSubmit}>
        <Field formik={formik} name="email" type="email" label={t("Nuova email")} autoComplete="email" />
        <Field formik={formik} name="password" type="password" label={t("Password attuale")} autoComplete="current-password"
          help={t("Riceverai un avviso sia al vecchio sia al nuovo indirizzo.")} />
        <div className="d-flex gap-2">
          <Button variant="outline-secondary" size="lg" className="flex-fill" onClick={() => navigate('/profile')}>{t("Annulla")}</Button>
          <SubmitButton loading={isLoading} className="flex-fill">{t("Salva")}</SubmitButton>
        </div>
      </Form>
      <ErrorAlert error={error} />
    </AuthCard>
  );
}

export default EditEmailPage;
