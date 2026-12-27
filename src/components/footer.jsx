import { Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaGithub, FaInstagram, FaLinkedin, FaTiktok, FaYoutube } from 'react-icons/fa';
import { FiMail, FiPhone } from 'react-icons/fi';
import { openCookiePreferences } from '../legal/cookieConsent';
import { SITE } from '../legal/legalConfig';
import { t } from '../i18n';

export const SOCIAL = [
  ['LinkedIn', 'https://it.linkedin.com/in/giampiero-barbaro-8368162b1', FaLinkedin],
  ['GitHub', 'https://github.com/LordGiampiendos', FaGithub],
  ['Instagram', 'https://www.instagram.com/giampierobarbaro', FaInstagram],
  ['YouTube', 'https://www.youtube.com/@giampierobarbaro2152', FaYoutube],
  ['TikTok', 'https://www.tiktok.com/@giampiero385', FaTiktok],
];

export const CONTACTS = {
  phone: '+39 327 267 5374',
  phoneHref: 'tel:+393272675374',
  email: 'giampiero12345678@hotmail.it',
  email2: 'giampierobarbaro81@gmail.com',
};

function Footer() {
  return (
    <footer className="footer-bp">
      <Container>
        <Row className="g-4">
          <Col md={5}>
            <div className="d-flex align-items-center gap-2 mb-3">
              <span className="brand-mark" style={{ width: 34, height: 34, borderRadius: 10, background: 'linear-gradient(135deg,#2563eb,#06b6d4)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 800, fontSize: '.95rem' }}>GB</span>
              <strong className="text-white">Giampiero Barbaro</strong>
            </div>
            <p className="small mb-3" style={{ maxWidth: 360 }}>{t("Ingegnere informatico. Web, mobile, RPA, hardware ed embedded.")}</p>
            <div className="social d-flex gap-2">
              {SOCIAL.map(([name, href, Icon]) => (
                <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name} title={name}><Icon /></a>
              ))}
            </div>
          </Col>
          <Col sm={6} md={4}>
            <h6>{t("Contatti")}</h6>
            <ul className="list-unstyled small d-grid gap-2 mb-0">
              <li><a href={CONTACTS.phoneHref}><FiPhone className="me-2" />{CONTACTS.phone}</a></li>
              <li><a href={`mailto:${CONTACTS.email}`}><FiMail className="me-2" />{CONTACTS.email}</a></li>
              <li><a href={`mailto:${CONTACTS.email2}`}><FiMail className="me-2" />{CONTACTS.email2}</a></li>
            </ul>
          </Col>
          <Col sm={6} md={3}>
            <h6>{t("Informazioni")}</h6>
            <ul className="list-unstyled small d-grid gap-2 mb-0">
              <li><Link to={SITE.privacyPath}>{t("Informativa privacy")}</Link></li>
              <li><Link to={SITE.cookiePath}>{t("Cookie policy")}</Link></li>
              <li><button type="button" className="btn btn-link p-0 text-decoration-none" style={{ fontSize: 'inherit' }} onClick={openCookiePreferences}>{t("Preferenze cookie")}</button></li>
            </ul>
          </Col>
        </Row>
        <div className="footer-bottom d-flex flex-wrap justify-content-between gap-2">
          <span>© {new Date().getFullYear()} Giampiero Barbaro</span>
          <span>{t("Palermo, Italia")}</span>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
