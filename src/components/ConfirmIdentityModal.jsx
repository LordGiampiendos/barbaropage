import { useState } from 'react';
import { Alert, Button, Form, Modal, Spinner } from 'react-bootstrap';
import { FiShield } from 'react-icons/fi';
import GoogleButton from './GoogleButton';
import { t, translateServer } from '../i18n';

/**
 * Chiede di confermare l'identità prima di un'azione irreversibile: la password se l'account ne ha una,
 * oppure l'accesso con Google (con la stessa email del profilo).
 */
export default function ConfirmIdentityModal({ show, title, message, confirmLabel, hasPassword, loading, error, onCancel, onConfirm }) {
  const [password, setPassword] = useState('');
  const [googleError, setGoogleError] = useState('');

  const close = () => {
    setPassword('');
    setGoogleError('');
    onCancel();
  };

  return (
    <Modal show={show} onHide={loading ? undefined : close} centered>
      <Modal.Body className="p-4">
        <div className="text-center mb-3">
          <div className="auth-icon mb-3" style={{ background: '#fef2f2', color: '#dc2626' }}><FiShield /></div>
          <h2 className="h5 mb-2">{title}</h2>
          <p className="text-muted mb-0">{message}</p>
        </div>
        {(error || googleError) && <Alert variant="danger" className="small">{translateServer(error || googleError)}</Alert>}
        {hasPassword && (
          <Form onSubmit={(e) => { e.preventDefault(); if (password) onConfirm({ password }); }}>
            <Form.Group className="mb-3" controlId="confirm-password">
              <Form.Label>{t("Password attuale")}</Form.Label>
              <Form.Control type="password" autoComplete="current-password" value={password} autoFocus
                onChange={(e) => setPassword(e.target.value)} disabled={loading} />
            </Form.Group>
            <div className="d-flex gap-2">
              <Button variant="outline-secondary" className="flex-fill" onClick={close} disabled={loading}>{t("Annulla")}</Button>
              <Button type="submit" variant="danger" className="flex-fill" disabled={!password || loading}>
                {loading ? <Spinner size="sm" animation="border" /> : confirmLabel}
              </Button>
            </div>
            <div className="divider">{t("Oppure conferma con il tuo account Google")}</div>
          </Form>
        )}
        {!hasPassword && <p className="small text-center text-muted">{t("Il tuo account non ha una password: conferma con lo stesso account Google.")}</p>}
        <GoogleButton text="continue_with" onCredential={(googleToken) => onConfirm({ googleToken })} onError={setGoogleError} />
        {!hasPassword && (
          <div className="text-center mt-3">
            <Button variant="link" onClick={close} disabled={loading}>{t("Annulla")}</Button>
          </div>
        )}
      </Modal.Body>
    </Modal>
  );
}
