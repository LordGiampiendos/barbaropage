import React, { useState } from 'react';
import { Button, Form } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { FiKey } from 'react-icons/fi';
import { useAuth } from './context/AuthContext';
import api, { errorMessage } from '../api';
import { AuthCard, ErrorAlert, Field, SubmitButton, usePageTitle } from '../components/ui';
import { passwordRules } from './passwordRules';
import { t } from '../i18n';

function EditPassword() {
  usePageTitle(t("Cambia password"));
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const formik = useFormik({
    initialValues: { currentPassword: '', newPassword: '', confirmPassword: '' },
    validationSchema: Yup.object({
      currentPassword: Yup.string().required(t("Inserisci la password attuale")),
      ...passwordRules('newPassword'),
    }),
    onSubmit: (values) => {
      setIsLoading(true);
      setError('');
      const formData = new FormData();
      formData.append('password', values.currentPassword);
      formData.append('newPassword', values.newPassword);
      api.post('/users/edit-password', formData)
        .then(() => logout().then(() => navigate('/login?success=password')))
        .catch((err) => setError(errorMessage(err, t("Modifica non riuscita. Riprova."))))
        .finally(() => setIsLoading(false));
    },
  });

  return (
    <AuthCard icon={<FiKey />} title={t("Cambia password")} subtitle={t("Almeno 8 caratteri, con lettere e numeri.")} width={5}>
      <Form noValidate onSubmit={formik.handleSubmit}>
        <Field formik={formik} name="currentPassword" type="password" label={t("Password attuale")} autoComplete="current-password" />
        <Field formik={formik} name="newPassword" type="password" label={t("Nuova password")} autoComplete="new-password" />
        <Field formik={formik} name="confirmPassword" type="password" label={t("Conferma la password")} autoComplete="new-password" />
        <div className="d-flex gap-2">
          <Button variant="outline-secondary" size="lg" className="flex-fill" onClick={() => navigate('/edit-security')}>{t("Annulla")}</Button>
          <SubmitButton loading={isLoading} className="flex-fill">{t("Salva")}</SubmitButton>
        </div>
      </Form>
      <ErrorAlert error={error} />
    </AuthCard>
  );
}

export default EditPassword;
