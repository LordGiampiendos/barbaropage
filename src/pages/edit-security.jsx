import React, { useEffect, useState } from 'react';
import { Badge, Button, Col, Container, Form, Modal, Row, Spinner } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { FiCheck, FiCopy, FiKey, FiShield, FiSmartphone } from 'react-icons/fi';
import { useAuth } from './context/AuthContext';
import api, { errorMessage } from '../api';
import { ErrorAlert, Loading, usePageTitle } from '../components/ui';
import { t } from '../i18n';

function SecurityPage() {
  usePageTitle(t("Sicurezza"));
  const navigate = useNavigate();
  const { user, login } = useAuth();
  const [loading, setLoading] = useState(true);
  const [isMFA, setIsMFA] = useState(false);
  const [setup, setSetup] = useState(null);
  const [mfaCode, setMfaCode] = useState('');
  const [copied, setCopied] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [confirmOff, setConfirmOff] = useState(false);

  useEffect(() => {
    if (!user?.email) return;
    api.post('/users/MFA', 0)
      .then(() => setIsMFA(true))
      .catch(() => setIsMFA(false))
      .finally(() => setLoading(false));
  }, [user?.email]);

  if (!user || loading) return <Loading />;
  const hasPassword = user.hasPassword !== false;

  const startSetup = () => {
    setError('');
    api.get('/mfa/generate-qr')
      .then((response) => {
        const url = response.data;
        setSetup({ url, secret: url.match(/[?&]secret=([^&]*)/)?.[1] || '' });
        setMfaCode('');
      })
      .catch(() => setError(t("Errore nel recupero del codice QR")));
  };

  const verify = (e) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(mfaCode)) {
      setError(t("Il codice è formato da 6 cifre"));
      return;
    }
    setBusy(true);
    setError('');
    api.post('/mfa/verify-code', { code: mfaCode })
      .then((response) => {
        login(response.data);
        setSetup(null);
        setIsMFA(true);
      })
      .catch((err) => setError(errorMessage(err, t("Codice non valido. Riprova."))))
      .finally(() => setBusy(false));
  };

  const turnOff = () => {
    setBusy(true);
    api.post('/mfa/off', 0)
      .then((response) => {
        login(response.data);
        setIsMFA(false);
        setConfirmOff(false);
      })
      .catch((err) => setError(errorMessage(err, t("Si è verificato un errore. Riprova."))))
      .finally(() => setBusy(false));
  };

  const copy = () => navigator.clipboard?.writeText(setup.secret).then(() => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  });

  return (
    <Container className="py-5" style={{ maxWidth: 960 }}>
      <div className="mb-4">
        <h1 className="h3 mb-1">{t("Sicurezza")}</h1>
        <p className="text-muted mb-0">{t("Gestisci la password e la verifica in due passaggi del tuo account.")}</p>
      </div>
      <Row className="g-4">
        <Col md={6}>
          <div className="page-card p-4 h-100">
            <div className="d-flex align-items-center gap-3 mb-3">
              <span className="icon-tile"><FiKey /></span>
              <div>
                <h2 className="h5 mb-0">{t("Password")}</h2>
                <small className="text-muted">{hasPassword ? t("Impostata") : t("Non impostata: accedi solo con Google")}</small>
              </div>
            </div>
            <p className="small text-muted">{hasPassword
              ? t("Usa una password lunga e diversa da quelle che usi altrove.")
              : t("Imposta una password per accedere anche con email e password e poter cambiare l'email.")}</p>
            <Button variant="outline-primary" onClick={() => navigate(hasPassword ? '/edit-password' : '/insert-password')}>
              {hasPassword ? t("Cambia password") : t("Imposta una password")}
            </Button>
          </div>
        </Col>
        <Col md={6}>
          <div className="page-card p-4 h-100">
            <div className="d-flex align-items-center gap-3 mb-3">
              <span className="icon-tile"><FiShield /></span>
              <div className="flex-grow-1">
                <h2 className="h5 mb-0">{t("Verifica in due passaggi")}</h2>
                <small className="text-muted">{t("Con un'app di autenticazione")}</small>
              </div>
              <Badge bg={isMFA ? 'success' : 'secondary'} pill>{isMFA ? t("Attivata") : t("Disattivata")}</Badge>
            </div>
            <p className="small text-muted">{t("A ogni accesso, dopo la password, ti verrà chiesto un codice generato da un'app come Google Authenticator o Microsoft Authenticator.")}</p>
            {isMFA
              ? <Button variant="outline-danger" onClick={() => setConfirmOff(true)}>{t("Disattiva")}</Button>
              : <Button onClick={startSetup}><FiSmartphone className="me-2" />{t("Attiva")}</Button>}
          </div>
        </Col>
      </Row>
      <ErrorAlert error={!setup ? error : ''} onClose={() => setError('')} />

      <Modal show={Boolean(setup)} onHide={() => setSetup(null)} centered>
        <Modal.Header closeButton><Modal.Title className="h5">{t("Attiva la verifica in due passaggi")}</Modal.Title></Modal.Header>
        <Modal.Body>
          <ol className="small ps-3">
            <li>{t("Inquadra il codice QR con la tua app di autenticazione, oppure copia la chiave.")}</li>
            <li>{t("Inserisci il codice a 6 cifre che compare nell'app.")}</li>
          </ol>
          {setup && (
            <>
              <div className="text-center my-3"><span className="d-inline-block bg-white p-3 rounded-4 border"><QRCodeSVG value={setup.url} size={200} /></span></div>
              <div className="d-flex gap-2 align-items-center bg-light rounded-3 p-2 mb-3">
                <code className="flex-grow-1 text-break small">{setup.secret}</code>
                <Button size="sm" variant={copied ? 'success' : 'outline-secondary'} onClick={copy} aria-label={t("Copia")}>{copied ? <FiCheck /> : <FiCopy />}</Button>
              </div>
            </>
          )}
          <Form onSubmit={verify}>
            <Form.Control className="text-center fs-4" style={{ letterSpacing: '.4em' }} inputMode="numeric" maxLength={6} placeholder="••••••"
              value={mfaCode} onChange={(e) => setMfaCode(e.target.value.replace(/\D/g, ''))} />
            <ErrorAlert error={setup ? error : ''} />
            <Button type="submit" className="w-100 mt-3" size="lg" disabled={busy}>{busy ? <Spinner size="sm" animation="border" /> : t("Verifica e attiva")}</Button>
          </Form>
        </Modal.Body>
      </Modal>

      <Modal show={confirmOff} onHide={() => setConfirmOff(false)} centered>
        <Modal.Body className="p-4 text-center">
          <div className="auth-icon mb-3" style={{ background: '#fef2f2', color: '#dc2626' }}><FiShield /></div>
          <h2 className="h5">{t("Disattivare la verifica in due passaggi?")}</h2>
          <p className="text-muted small">{t("Il tuo account sarà protetto solo dalla password.")}</p>
          <div className="d-flex gap-2">
            <Button variant="outline-secondary" className="flex-fill" onClick={() => setConfirmOff(false)}>{t("Annulla")}</Button>
            <Button variant="danger" className="flex-fill" onClick={turnOff} disabled={busy}>{busy ? <Spinner size="sm" animation="border" /> : t("Disattiva")}</Button>
          </div>
        </Modal.Body>
      </Modal>
    </Container>
  );
}

export default SecurityPage;
