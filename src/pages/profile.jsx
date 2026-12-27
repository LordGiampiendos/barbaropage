import React, { useState } from 'react';
import { Alert, Button, Col, Container, Row } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { FiCalendar, FiChevronRight, FiDownload, FiEdit2, FiHome, FiKey, FiMail, FiMapPin, FiPhone, FiShield, FiTrash2, FiUser } from 'react-icons/fi';
import { useAuth } from './context/AuthContext';
import api, { errorMessage } from '../api';
import ConfirmIdentityModal from '../components/ConfirmIdentityModal';
import { AuthCard, Loading, initials, usePageTitle } from '../components/ui';
import { downloadMyData } from '../legal/downloadMyData';
import { SITE } from '../legal/legalConfig';
import { currentLocale, t } from '../i18n';

function InfoRow({ icon, label, value }) {
  return (
    <div className="info-row">
      <span className="icon-tile" style={{ width: 36, height: 36, fontSize: '1rem' }}>{icon}</span>
      <span className="lbl">{label}</span>
      <span className={value ? 'val' : 'val text-muted fw-normal'}>{value || t("Non indicato")}</span>
    </div>
  );
}

function ActionRow({ icon, label, onClick, danger }) {
  return (
    <button type="button" className={`action-row${danger ? ' danger' : ''}`} onClick={onClick}>
      <span className="icon-tile" style={{ width: 36, height: 36, fontSize: '1rem', ...(danger ? { background: '#fef2f2', color: '#dc2626' } : {}) }}>{icon}</span>
      <span className="flex-grow-1 fw-semibold">{label}</span>
      <FiChevronRight className="text-muted" />
    </button>
  );
}

function ProfilePage() {
  usePageTitle(t("Profilo"));
  const { user, clear } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [exporting, setExporting] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');
  const [deleted, setDeleted] = useState(false);

  if (deleted) {
    return (
      <AuthCard icon={<FiTrash2 />} title={t("Account eliminato")} subtitle={t("Il tuo account e tutti i dati collegati sono stati cancellati.")} width={5}>
        <div className="d-grid"><Button size="lg" onClick={() => navigate('/')}>{t("Torna alla home")}</Button></div>
      </AuthCard>
    );
  }
  if (!user) return <Loading />;

  const hasPassword = user.hasPassword !== false;
  const birth = user.birthDate ? new Date(`${user.birthDate}T00:00:00`).toLocaleDateString(currentLocale(), { day: 'numeric', month: 'long', year: 'numeric' }) : '';

  const editEmail = () => {
    setError('');
    api.post('/users/edit-email-google', 0)
      .then(() => navigate('/edit-email'))
      .catch((err) => setError(errorMessage(err, t("Si è verificato un errore. Riprova."))));
  };

  const exportData = () => {
    setExporting(true);
    setError('');
    downloadMyData(api, '/users/export-data')
      .catch(() => setError(t("Non è stato possibile scaricare i dati. Riprova.")))
      .finally(() => setExporting(false));
  };

  const deleteAccount = (proof) => {
    setDeleting(true);
    setDeleteError('');
    api.post('/users/delete-account', proof)
      .then(() => {
        clear();
        setConfirm(false);
        setDeleted(true);
      })
      .catch((err) => setDeleteError(errorMessage(err, t("Eliminazione non riuscita. Riprova."))))
      .finally(() => setDeleting(false));
  };

  return (
    <Container className="py-5">
      <div className="profile-hero d-flex flex-column flex-md-row align-items-center gap-4 mb-4 text-center text-md-start">
        {user.image
          ? <img src={user.image} alt="" className="profile-avatar" referrerPolicy="no-referrer" />
          : <span className="profile-avatar">{initials(user)}</span>}
        <div className="flex-grow-1">
          <h1 className="h3 mb-1">{user.firstName} {user.lastName}</h1>
          <div className="opacity-75">{user.email}</div>
        </div>
        <Button variant="light" onClick={() => navigate('/edit-profile')}><FiEdit2 className="me-2" />{t("Modifica profilo")}</Button>
      </div>

      {error && <Alert variant="warning" dismissible onClose={() => setError('')}>
        {t(error)}{!hasPassword && <> <Link to="/insert-password">{t("Imposta una password")}</Link></>}
      </Alert>}

      <Row className="g-4">
        <Col lg={7}>
          <div className="page-card p-4 h-100">
            <h2 className="h5 mb-3">{t("I tuoi dati")}</h2>
            <InfoRow icon={<FiMail />} label={t("Email")} value={user.email} />
            <InfoRow icon={<FiCalendar />} label={t("Data di nascita")} value={birth} />
            <InfoRow icon={<FiPhone />} label={t("Telefono")} value={user.phoneNumber} />
            <InfoRow icon={<FiMapPin />} label={t("Città")} value={user.city} />
            <InfoRow icon={<FiHome />} label={t("Residenza")} value={user.addressResidence} />
            <InfoRow icon={<FiHome />} label={t("Domicilio")} value={user.addressDomicile} />
          </div>
        </Col>
        <Col lg={5}>
          <div className="page-card p-4 mb-4">
            <h2 className="h5 mb-2">{t("Account")}</h2>
            <ActionRow icon={<FiUser />} label={t("Modifica profilo")} onClick={() => navigate('/edit-profile')} />
            {hasPassword
              ? <ActionRow icon={<FiMail />} label={t("Cambia email")} onClick={editEmail} />
              : <ActionRow icon={<FiKey />} label={t("Imposta una password")} onClick={() => navigate('/insert-password')} />}
            <ActionRow icon={<FiShield />} label={t("Password e verifica in due passaggi")} onClick={() => navigate('/edit-security')} />
          </div>
          <div className="page-card p-4 mb-4">
            <h2 className="h5 mb-2">{t("Privacy")}</h2>
            <p className="small text-muted">{t("Scarica una copia dei tuoi dati in formato JSON, da conservare o portare altrove.")}</p>
            <Button variant="outline-primary" className="w-100" onClick={exportData} disabled={exporting}>
              <FiDownload className="me-2" />{exporting ? t("Preparazione...") : t("Scarica i miei dati")}
            </Button>
            <div className="d-flex gap-3 small mt-3">
              <Link to={SITE.privacyPath}>{t("Informativa privacy")}</Link>
              <Link to={SITE.cookiePath}>{t("Cookie policy")}</Link>
            </div>
          </div>
          <div className="page-card danger-zone p-4">
            <h2 className="h5 mb-2 text-danger">{t("Elimina account")}</h2>
            <p className="small text-muted">{t("L'account e tutti i dati collegati vengono cancellati subito e non si possono recuperare.")}</p>
            <Button variant="outline-danger" className="w-100" onClick={() => { setDeleteError(''); setConfirm(true); }}>
              <FiTrash2 className="me-2" />{t("Elimina il mio account")}
            </Button>
          </div>
        </Col>
      </Row>

      <ConfirmIdentityModal
        show={confirm}
        title={t("Eliminare l'account?")}
        message={t("Conferma la tua identità per eliminare definitivamente l'account e tutti i dati collegati.")}
        confirmLabel={t("Elimina")}
        hasPassword={hasPassword}
        loading={deleting}
        error={deleteError}
        onCancel={() => setConfirm(false)}
        onConfirm={deleteAccount}
      />
    </Container>
  );
}

export default ProfilePage;
