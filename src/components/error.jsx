import React from 'react';
import { Button, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { usePageTitle } from './ui';
import { t } from '../i18n';

function PageNotFound() {
  usePageTitle(t("Pagina non trovata"));
  return (
    <Container className="py-5 text-center">
      <div className="display-1 fw-bold" style={{ color: '#2563eb' }}>404</div>
      <h1 className="h3">{t("Pagina non trovata")}</h1>
      <p className="text-muted">{t("La pagina che cerchi non esiste o è stata spostata.")}</p>
      <Button as={Link} to="/">{t("Torna alla home")}</Button>
    </Container>
  );
}

export default PageNotFound;
