import { useState } from 'react';
import { Container, Nav, Navbar, NavDropdown } from 'react-bootstrap';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FiLogIn, FiLogOut, FiShield, FiUser, FiUserPlus } from 'react-icons/fi';
import { useAuth } from '../pages/context/AuthContext';
import LanguageSelector from './LanguageSelector';
import { initials } from './ui';
import { t } from '../i18n';

const SECTIONS = [
  ['chi-sono', 'Chi sono'],
  ['esperienze', 'Esperienze'],
  ['formazione', 'Formazione'],
  ['competenze', 'Competenze'],
  ['progetti', 'Progetti'],
  ['contatti', 'Contatti'],
];

function NavBar() {
  const { user } = useAuth();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const avatar = user?.image
    ? <img src={user.image} alt="" className="nav-avatar" referrerPolicy="no-referrer" />
    : <span className="nav-initials">{initials(user)}</span>;

  return (
    <Navbar expand="xl" sticky="top" variant="dark" className="navbar-bp py-2" expanded={open} onToggle={setOpen}>
      <Container>
        <Navbar.Brand as={Link} to="/" onClick={close}>
          <span className="brand-mark">GB</span> Giampiero Barbaro
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <Nav className="me-auto ms-lg-3">
            {SECTIONS.map(([id, label]) => (
              <Nav.Link key={id} href={pathname === '/' ? `#${id}` : `/#${id}`} onClick={close}>{t(label)}</Nav.Link>
            ))}
          </Nav>
          <Nav className="align-items-lg-center gap-lg-1">
            <LanguageSelector />
            {user ? (
              <NavDropdown align="end" className="no-caret" id="user-menu"
                title={<span className="d-inline-flex align-items-center gap-2">{avatar}<span className="d-lg-none">{user.firstName}</span></span>}>
                <NavDropdown.Header>{user.firstName} {user.lastName}<br /><small className="text-muted">{user.email}</small></NavDropdown.Header>
                <NavDropdown.Divider />
                <NavDropdown.Item as={Link} to="/profile" onClick={close}><FiUser className="me-2" />{t("Profilo")}</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/edit-security" onClick={close}><FiShield className="me-2" />{t("Sicurezza")}</NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item as={Link} to="/logout" onClick={close} className="text-danger"><FiLogOut className="me-2" />{t("Esci")}</NavDropdown.Item>
              </NavDropdown>
            ) : (
              <>
                <Nav.Link as={NavLink} to="/login" onClick={close}><FiLogIn className="me-1" />{t("Accedi")}</Nav.Link>
                <Nav.Link as={NavLink} to="/registration" onClick={close} className="btn btn-primary text-white px-3 ms-lg-2"><FiUserPlus className="me-1" />{t("Registrati")}</Nav.Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBar;
