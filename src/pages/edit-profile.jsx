import React, { useState } from 'react';
import { Button, Col, Form, Row } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { FiUser } from 'react-icons/fi';
import { useAuth } from './context/AuthContext';
import api, { errorMessage } from '../api';
import AvatarPicker from '../components/AvatarPicker';
import { AuthCard, ErrorAlert, Field, Loading, SubmitButton, usePageTitle } from '../components/ui';
import { t } from '../i18n';

function EditProfilePage() {
  usePageTitle(t("Modifica profilo"));
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [preview, setPreview] = useState(user?.image || '');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      city: user?.city || '',
      birthDate: user?.birthDate || '',
      phoneNumber: user?.phoneNumber || '',
      addressResidence: user?.addressResidence || '',
      addressDomicile: user?.addressDomicile || '',
      image: user?.image || null,
    },
    validationSchema: Yup.object({
      firstName: Yup.string().trim().required(t("Il nome è obbligatorio")),
      lastName: Yup.string().trim().required(t("Il cognome è obbligatorio")),
      birthDate: Yup.date().nullable().max(new Date(), t("La data di nascita non può essere nel futuro")),
      phoneNumber: Yup.string().nullable().matches(/^\+?[0-9 ]{6,16}$/, { message: t("Numero di telefono non valido"), excludeEmptyString: true }),
    }),
    onSubmit: (values) => {
      setIsLoading(true);
      setError('');
      const formData = new FormData();
      formData.append('firstName', values.firstName.trim());
      formData.append('lastName', values.lastName.trim());
      formData.append('birthDate', values.birthDate || '');
      formData.append('phoneNumber', (values.phoneNumber || '').replace(/\s/g, ''));
      if (values.image && typeof values.image !== 'string') formData.append('image', values.image);
      else formData.append('imageURL', values.image || '');
      formData.append('addressDomicile', values.addressDomicile);
      formData.append('addressResidence', values.addressResidence);
      formData.append('city', values.city);
      api.post('/users/profile', formData)
        .then((response) => {
          login(response.data);
          navigate('/profile');
        })
        .catch((err) => setError(errorMessage(err, t("Salvataggio non riuscito. Riprova."))))
        .finally(() => setIsLoading(false));
    },
  });

  if (!user) return <Loading />;

  return (
    <AuthCard icon={<FiUser />} title={t("Modifica profilo")} subtitle={user.email} width={6}>
      <Form noValidate onSubmit={formik.handleSubmit}>
        <AvatarPicker preview={preview}
          onChange={(file, url) => { formik.setFieldValue('image', file); setPreview(url); }}
          onRemove={() => { formik.setFieldValue('image', null); setPreview(''); }} />
        <Row>
          <Col sm={6}><Field formik={formik} name="firstName" label={t("Nome")} autoComplete="given-name" /></Col>
          <Col sm={6}><Field formik={formik} name="lastName" label={t("Cognome")} autoComplete="family-name" /></Col>
        </Row>
        <Row>
          <Col sm={6}><Field formik={formik} name="birthDate" type="date" label={t("Data di nascita")} optional /></Col>
          <Col sm={6}><Field formik={formik} name="phoneNumber" type="tel" label={t("Telefono")} optional autoComplete="tel" /></Col>
        </Row>
        <Field formik={formik} name="city" label={t("Città")} optional />
        <Field formik={formik} name="addressResidence" label={t("Indirizzo di residenza")} optional />
        <Field formik={formik} name="addressDomicile" label={t("Indirizzo di domicilio")} optional />
        <div className="d-flex gap-2 mt-2">
          <Button variant="outline-secondary" size="lg" className="flex-fill" onClick={() => navigate('/profile')}>{t("Annulla")}</Button>
          <SubmitButton loading={isLoading} className="flex-fill">{t("Salva")}</SubmitButton>
        </div>
      </Form>
      <ErrorAlert error={error} />
    </AuthCard>
  );
}

export default EditProfilePage;
