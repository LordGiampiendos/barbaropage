import React, { useState } from 'react';
import { Button, Col, Collapse, Form, Row } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { FiChevronDown, FiChevronUp, FiMail, FiUserPlus } from 'react-icons/fi';
import api, { errorMessage } from '../api';
import { useAuth } from './context/AuthContext';
import AvatarPicker from '../components/AvatarPicker';
import GoogleButton, { decodeGoogleToken } from '../components/GoogleButton';
import { AuthCard, Divider, ErrorAlert, Field, SubmitButton, usePageTitle } from '../components/ui';
import { passwordRules } from './passwordRules';
import { SITE } from '../legal/legalConfig';
import { IN_APP } from '../config';
import { t } from '../i18n';

/** Casella dell'informativa privacy, obbligatoria per registrarsi (anche con Google). */
function PrivacyCheck({ checked, onChange, invalid }) {
  return (
    <Form.Check id="privacy" className="mb-3">
      <Form.Check.Input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} isInvalid={invalid} />
      <Form.Check.Label className="small">
        {t("Ho letto l'")}<Link to={SITE.privacyPath} target="_blank" rel="noopener">{t("informativa privacy")}</Link>
        {t(" e voglio creare un account.")}
      </Form.Check.Label>
      <Form.Control.Feedback type="invalid">{t("Devi confermare di aver letto l'informativa privacy.")}</Form.Control.Feedback>
    </Form.Check>
  );
}

function Registration() {
  usePageTitle(t("Registrati"));
  const navigate = useNavigate();
  const { login } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [preview, setPreview] = useState('');
  const [error, setError] = useState('');
  const [sentTo, setSentTo] = useState('');
  const [privacy, setPrivacy] = useState(false);
  const [privacyTouched, setPrivacyTouched] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [sameAddress, setSameAddress] = useState(false);

  const phone = Yup.string().matches(/^\+?[0-9 ]{6,16}$/, t("Numero di telefono non valido"));

  const formik = useFormik({
    initialValues: {
      firstName: '', lastName: '', email: '', newPassword: '', confirmPassword: '',
      birthDate: '', phoneNumber: '', image: null, addressDomicile: '', addressResidence: '', city: '',
    },
    validationSchema: Yup.object({
      firstName: Yup.string().trim().required(t("Il nome è obbligatorio")),
      lastName: Yup.string().trim().required(t("Il cognome è obbligatorio")),
      email: Yup.string().email(t("Formato email non valido")).required(t("L'email è obbligatoria")),
      ...passwordRules('newPassword'),
      birthDate: Yup.date().max(new Date(), t("La data di nascita non può essere nel futuro")),
      phoneNumber: phone,
    }),
    onSubmit: (values) => {
      setPrivacyTouched(true);
      if (!privacy) return;
      setIsLoading(true);
      setError('');
      const formData = new FormData();
      formData.append('firstName', values.firstName.trim());
      formData.append('lastName', values.lastName.trim());
      formData.append('email', values.email.trim());
      formData.append('password', values.newPassword);
      formData.append('birthDate', values.birthDate || '');
      formData.append('phoneNumber', (values.phoneNumber || '').replace(/\s/g, ''));
      if (values.image) formData.append('image', values.image);
      formData.append('addressResidence', values.addressResidence);
      formData.append('addressDomicile', sameAddress ? values.addressResidence : values.addressDomicile);
      formData.append('city', values.city);
      formData.append('privacyAccepted', 'true');
      formData.append('source', 'registrazione-web');
      api.post('/users/register', formData)
        .then(() => setSentTo(values.email.trim()))
        .catch((err) => setError(errorMessage(err, t("Registrazione non riuscita. Riprova."))))
        .finally(() => setIsLoading(false));
    },
  });

  const registerWithGoogle = (tokenId) => {
    setPrivacyTouched(true);
    if (!privacy) {
      setError(t("Prima di continuare con Google, conferma di aver letto l'informativa privacy."));
      return;
    }
    const g = decodeGoogleToken(tokenId);
    setError('');
    api.post('/users/registerE', {
      tokenId, email: g.email, firstName: g.given_name || g.name || '', lastName: g.family_name || '', image: g.picture || null,
      privacyAccepted: true, source: 'google-web',
    })
      // il token di Google vale ancora qualche minuto: si entra subito senza ripetere l'accesso
      .then(() => api.post('/users/google-login', { tokenId }).then((r) => { login(r.data); navigate('/'); }).catch(() => navigate('/login')))
      .catch((err) => setError(errorMessage(err, t("Registrazione non riuscita. Riprova."))));
  };

  if (sentTo) {
    return (
      <AuthCard icon={<FiMail />} title={t("Controlla la tua email")} width={5}>
        <p className="text-center">{t("Ti abbiamo inviato un link di conferma a")} <strong>{sentTo}</strong>.</p>
        <p className="text-center text-muted small">{t("Apri il link per attivare l'account. Se non lo confermi entro 7 giorni, l'account viene cancellato.")}</p>
        <div className="d-grid mt-3"><Button size="lg" onClick={() => navigate('/login')}>{t("Vai all'accesso")}</Button></div>
      </AuthCard>
    );
  }

  return (
    <AuthCard icon={<FiUserPlus />} title={t("Crea il tuo account")} subtitle={t("Ti bastano nome, email e password: il resto è facoltativo.")} width={6}>
      <Form noValidate onSubmit={formik.handleSubmit}>
        <AvatarPicker preview={preview}
          onChange={(file, url) => { formik.setFieldValue('image', file); setPreview(url); }}
          onRemove={() => { formik.setFieldValue('image', null); setPreview(''); }} />
        <Row>
          <Col sm={6}><Field formik={formik} name="firstName" label={t("Nome")} autoComplete="given-name" /></Col>
          <Col sm={6}><Field formik={formik} name="lastName" label={t("Cognome")} autoComplete="family-name" /></Col>
        </Row>
        <Field formik={formik} name="email" type="email" label={t("Email")} autoComplete="email" />
        <Row>
          <Col sm={6}><Field formik={formik} name="newPassword" type="password" label={t("Password")} autoComplete="new-password" /></Col>
          <Col sm={6}><Field formik={formik} name="confirmPassword" type="password" label={t("Conferma la password")} autoComplete="new-password" /></Col>
        </Row>

        <Button variant="link" className="px-0 mb-2" onClick={() => setMoreOpen(!moreOpen)} aria-expanded={moreOpen}>
          {moreOpen ? <FiChevronUp className="me-1" /> : <FiChevronDown className="me-1" />}{t("Altri dati (facoltativi)")}
        </Button>
        <Collapse in={moreOpen}>
          <div>
            <Row>
              <Col sm={6}><Field formik={formik} name="birthDate" type="date" label={t("Data di nascita")} optional /></Col>
              <Col sm={6}><Field formik={formik} name="phoneNumber" type="tel" label={t("Telefono")} optional autoComplete="tel" /></Col>
            </Row>
            <Field formik={formik} name="city" label={t("Città")} optional autoComplete="address-level2" />
            <Field formik={formik} name="addressResidence" label={t("Indirizzo di residenza")} optional autoComplete="street-address" />
            <Form.Check className="mb-3" id="same-address" label={t("Il domicilio è uguale alla residenza")} checked={sameAddress} onChange={() => setSameAddress(!sameAddress)} />
            {!sameAddress && <Field formik={formik} name="addressDomicile" label={t("Indirizzo di domicilio")} optional />}
          </div>
        </Collapse>

        <PrivacyCheck checked={privacy} onChange={setPrivacy} invalid={privacyTouched && !privacy} />
        <SubmitButton loading={isLoading}>{t("Registrati")}</SubmitButton>
      </Form>
      <ErrorAlert error={error} />
      {!IN_APP && (
        <>
          <Divider>{t("oppure")}</Divider>
          <GoogleButton text="signup_with" onCredential={registerWithGoogle} onError={setError} />
        </>
      )}
      <p className="text-center text-muted mt-4 mb-0">{t("Hai già un account?")} <Link to="/login">{t("Accedi")}</Link></p>
    </AuthCard>
  );
}

export default Registration;
