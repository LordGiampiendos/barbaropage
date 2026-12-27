import { useEffect } from 'react';
import { Alert, Button, Col, Container, Form, Row, Spinner } from 'react-bootstrap';
import { t, translateServer } from '../i18n';

/** Titolo della scheda del browser. */
export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · Giampiero Barbaro` : 'Giampiero Barbaro';
  }, [title]);
}

export function Loading({ className = 'py-5' }) {
  return (
    <div className={`d-flex justify-content-center ${className}`}>
      <Spinner animation="border" variant="primary" role="status"><span className="visually-hidden">{t("Caricamento...")}</span></Spinner>
    </div>
  );
}

/** Scheda centrata per le pagine di accesso e dell'account. */
export function AuthCard({ icon, title, subtitle, children, width = 6 }) {
  return (
    <Container className="auth-wrap">
      <Row className="justify-content-center">
        <Col md={9} lg={width}>
          <div className="page-card p-4 p-md-5">
            <div className="text-center mb-4">
              {icon && <div className="auth-icon mb-3">{icon}</div>}
              <h1 className="h3 mb-1">{title}</h1>
              {subtitle && <p className="text-muted mb-0">{subtitle}</p>}
            </div>
            {children}
          </div>
        </Col>
      </Row>
    </Container>
  );
}

/** Campo di un modulo Formik con etichetta ed errore. */
export function Field({ formik, name, label, optional, type = 'text', placeholder, autoComplete, disabled, as, rows, help }) {
  const touched = formik.touched[name];
  const error = formik.errors[name];
  return (
    <Form.Group className="mb-3" controlId={`f-${name}`}>
      {label && <Form.Label>{label}{optional && <span className="optional"> · {t("facoltativo")}</span>}</Form.Label>}
      <Form.Control type={type} as={as} rows={rows} placeholder={placeholder} autoComplete={autoComplete} disabled={disabled}
        {...formik.getFieldProps(name)} value={formik.values[name] ?? ''} isInvalid={Boolean(touched && error)} />
      {help && <Form.Text className="text-muted">{help}</Form.Text>}
      <Form.Control.Feedback type="invalid">{error}</Form.Control.Feedback>
    </Form.Group>
  );
}

export function SubmitButton({ loading, children, variant = 'primary', className = 'w-100', ...rest }) {
  return (
    <Button type="submit" variant={variant} size="lg" className={className} disabled={loading} {...rest}>
      {loading ? <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" /> : children}
    </Button>
  );
}

export function ErrorAlert({ error, variant = 'danger', onClose }) {
  if (!error) return null;
  return <Alert variant={variant} className="mt-3 mb-0" dismissible={Boolean(onClose)} onClose={onClose}>{translateServer(error)}</Alert>;
}

export function Divider({ children }) {
  return <div className="divider">{children}</div>;
}

export function initials(user) {
  const s = `${user?.firstName?.[0] ?? ''}${user?.lastName?.[0] ?? ''}`.toUpperCase();
  return s || (user?.email?.[0] ?? '?').toUpperCase();
}
