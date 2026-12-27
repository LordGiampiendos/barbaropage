import React, { useState } from 'react';
import { Button, Col, Container, Row } from 'react-bootstrap';
import { QRCodeSVG } from 'qrcode.react';
import {
  FiAward, FiBookOpen, FiBriefcase, FiCode, FiCpu, FiDatabase, FiDownload, FiExternalLink, FiGlobe, FiMail,
  FiMonitor, FiPhone, FiPlay, FiServer, FiSettings, FiSmartphone, FiTerminal, FiUsers,
} from 'react-icons/fi';
import { useAuth } from './context/AuthContext';
import { CONTACTS, SOCIAL } from '../components/footer';
import { usePageTitle } from '../components/ui';
import { APP_DOWNLOAD_URL } from '../config';
import { currentLocale, t } from '../i18n';
import 'flag-icons/css/flag-icons.min.css';

// ---------------------------------------------------------------------------------------------
// Contenuti della pagina: modifica qui esperienze, formazione, competenze e progetti.
// ---------------------------------------------------------------------------------------------

const AREE = [
  { img: 'ImmagineCanvas1.png', icon: FiServer, titolo: 'Back-end', testo: 'Spring Boot - Express' },
  { img: 'ImmagineCanvas3.png', icon: FiCode, titolo: 'Front-end', testo: 'React - React Native' },
  { img: 'rpa.jpg', icon: FiSettings, titolo: 'Robotic Process Automation', testo: 'UiPath - Blue Prism - Power Automate' },
  { img: 'ImmagineCanvas2.png', icon: FiTerminal, titolo: 'Terminal', testo: 'Windows - Linux - Android' },
  { img: 'gpu.jpg', icon: FiCpu, titolo: 'Hardware', testo: 'Desktop - Mobile - Embedded' },
];

const NUMERI = [
  ['7', 'Siti Web Creati'],
  ['4', 'App Create'],
  ['5', 'Computer Assemblati'],
];

const ESPERIENZE = [
  {
    azienda: 'Lipari Consulting',
    luogo: 'Palermo, Sicilia, Italia · Ibrido',
    inizio: new Date(2025, 6),
    fine: null,
    descrizione: 'Attività di analisi, implementazione e ottimizzazione di soluzioni tecnologiche per aziende di diverse dimensioni e settori.',
    ruoli: [
      { titolo: 'Tech Consulting', tipo: 'Tempo pieno', inizio: new Date(2026, 3), fine: null, competenze: ['Robotic Process Automation (RPA)', 'UiPath'] },
      { titolo: 'Tech Junior Consulting', tipo: 'Tempo pieno', inizio: new Date(2025, 8), fine: new Date(2026, 3), competenze: ['UiPath', 'Lingua inglese'] },
      { titolo: 'Tech Junior Consulting', tipo: 'Stage', inizio: new Date(2025, 6), fine: new Date(2025, 7), competenze: ['Progettazione software', 'UiPath'] },
    ],
  },
  { azienda: 'BPER Banca', titolo: 'Collaboratore esterno', tipo: 'Part-time', luogo: 'Da remoto', inizio: new Date(2026, 0), fine: null, competenze: ['UiPath', 'Robotic Process Automation (RPA)'] },
  { azienda: 'Sprint Reply IT', titolo: 'Collaboratore esterno', tipo: 'Tempo pieno', luogo: 'Da remoto', inizio: new Date(2025, 8), fine: null, competenze: ['UiPath', 'Lingua inglese'] },
  { azienda: 'UniCredit', titolo: 'Collaboratore esterno', tipo: 'Tempo pieno', luogo: 'Da remoto', inizio: new Date(2025, 8), fine: null, competenze: ['UiPath', 'Robotic Process Automation (RPA)'] },
  {
    azienda: 'Università degli Studi di Palermo',
    titolo: 'Tutor per studenti diversamente abili e neurodiversi',
    tipo: 'A contratto',
    luogo: 'Palermo, Sicilia, Italia · In sede',
    inizio: new Date(2024, 0),
    fine: new Date(2025, 1),
    descrizione: 'Attività di supporto personalizzato per studenti con bisogni educativi speciali, contribuendo alla piena inclusione accademica.',
    competenze: ['Comunicazione', 'Lingua inglese'],
  },
];

const FORMAZIONE = [
  { anno: '2025', titolo: 'Laurea Magistrale in Ingegneria Informatica', ente: 'Università di Palermo', voto: '110 e Lode', nota: '🏆 Grande soddisfazione inaspettata ma gradita' },
  { anno: '2022', titolo: 'Laurea Triennale in Ingegneria Informatica', ente: 'Università di Palermo', voto: '88/110', nota: '🎓 Primo ingegnere della mia famiglia' },
  { anno: '2018', titolo: 'Diploma di Maturità', ente: 'Liceo Scientifico Benedetto Croce', voto: '75/100', nota: '📌 Primo esame fallito della mia vita' },
];

const COMPETENZE = [
  { icon: FiCode, titolo: 'Linguaggi e framework', voci: ['Java / Java Enterprise / Jakarta (Jsp, Servlet, Spring Boot, Spring Security)', 'PHP / Javascript (React, React Native, Bootstrap)', 'Python (IA generativa (LLAMA, PHI, ecc...), Machine Learning, Deep Learning, Transformers, Reti Convoluzionali)', 'HTML / CSS', 'C / C++', 'Assembly', 'Forth'] },
  { icon: FiSettings, titolo: 'Automazione', voci: ['RPA / UiPath (Studio, Orchestrator, Assistant) / Power Automate / Blue Prism', 'Power Shell / Power Apps'] },
  { icon: FiMonitor, titolo: 'Sistemi operativi', voci: ['Microsoft Windows (Terminale, Registro, Gestione Avanzata Della Sicurezza (Liste di controllo degli accessi, Ruoli, ecc...), Backup, Rispristino, ecc...)', 'Linux (Idem Come Windows)', 'Android (Terminale, Modifica e Firma APK, Applicazione Web Mobile, Root, Sviluppo, ecc...)'] },
  { icon: FiDatabase, titolo: 'Dati e strumenti', voci: ['DBMS (MySQL, MongoDB)', 'GitHub', 'Office Suite (Word, Power Point, Excel)', 'Web Browser (Basic Browser, Tor Browser, Strumenti Di Sviluppo Web)', 'CAD'] },
  { icon: FiCpu, titolo: 'Hardware e metodo', voci: ['Hardware (Desktop, Laptop, Smartphone, Raspberry)', 'Scrum Fundamentals Certified (SFC™) (Livello Base)'] },
];

const LINGUE = [
  { nome: 'Inglese', paese: 'gb', livello: 'C1', valore: 85 },
  { nome: 'Spagnolo', paese: 'es', livello: 'B1', valore: 60 },
  { nome: 'Francese', paese: 'fr', livello: 'A2', valore: 40 },
  { nome: 'Tedesco', paese: 'de', livello: 'A1', valore: 22 },
  { nome: 'Cinese', paese: 'cn', livello: 'Livello base', valore: 12 },
];

const PROGETTI = [
  { nome: 'Corporation', tipo: 'Sito Web Aziendale', url: 'https://corporationpage.vercel.app', testo: 'E-commerce di servizi web con area clienti, carrello, pagamenti PayPal e app Android.', anteprima: true },
  { nome: 'Le idee di MeG', tipo: 'Negozio online', url: 'https://leideedimegpage.vercel.app', testo: 'Bomboniere e regali personalizzati: catalogo, carrello, preventivi e pannello di gestione.' },
  { nome: 'Autoscuola Barbaro', tipo: 'Sito e app per autoscuola', url: 'https://autoscuolabarbaropage.vercel.app', testo: 'Corsi, iscrizioni, agenda delle guide e quiz per la patente.' },
];

// ---------------------------------------------------------------------------------------------

const mese = (d) => d.toLocaleDateString(currentLocale(), { month: 'short', year: 'numeric' });

function durata(inizio, fine) {
  const f = fine ?? new Date();
  const tot = (f.getFullYear() - inizio.getFullYear()) * 12 + f.getMonth() - inizio.getMonth() + 1;
  const anni = Math.floor(tot / 12);
  const mesi = tot % 12;
  const parti = [];
  if (anni) parti.push(anni === 1 ? t("1 anno") : t("{{n}} anni", { n: anni }));
  if (mesi) parti.push(mesi === 1 ? t("1 mese") : t("{{n}} mesi", { n: mesi }));
  return parti.join(` ${t("e")} `);
}

const periodo = (inizio, fine) => `${mese(inizio)} – ${fine ? mese(fine) : t("Presente")} · ${durata(inizio, fine)}`;

function SectionHead({ kicker, title, text }) {
  return (
    <div className="section-head">
      <div className="kicker">{kicker}</div>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

const Chips = ({ items }) => (
  <div className="d-flex flex-wrap gap-2 mt-2">{items.map((c) => <span key={c} className="chip">{t(c)}</span>)}</div>
);

function Experience({ exp }) {
  const current = !exp.fine;
  return (
    <div className={`timeline-item${current ? ' current' : ''}`}>
      <div className="page-card p-4">
        <div className="d-flex flex-wrap justify-content-between gap-2 align-items-start">
          <div>
            <h3 className="h5 mb-1">{exp.ruoli ? exp.azienda : t(exp.titolo)}</h3>
            <div className="meta">
              {exp.ruoli
                ? `${durata(exp.inizio, exp.fine)} · ${t(exp.luogo)}`
                : <><strong className="text-body">{exp.azienda}</strong> · {t(exp.tipo)} · {periodo(exp.inizio, exp.fine)} · {t(exp.luogo)}</>}
            </div>
          </div>
          {current && <span className="chip" style={{ background: '#dcfce7', color: '#166534' }}>{t("In corso")}</span>}
        </div>
        {exp.descrizione && <p className="mt-3 mb-0">{t(exp.descrizione)}</p>}
        {exp.ruoli && (
          <div className="mt-3 ps-3 border-start border-2 d-grid gap-3">
            {exp.ruoli.map((r) => (
              <div key={`${r.titolo}-${r.inizio.getTime()}`}>
                <div className="fw-semibold text-body">{t(r.titolo)}</div>
                <div className="meta">{t(r.tipo)} · {periodo(r.inizio, r.fine)}</div>
                <Chips items={r.competenze} />
              </div>
            ))}
          </div>
        )}
        {exp.competenze && <Chips items={exp.competenze} />}
      </div>
    </div>
  );
}

function ProjectCard({ p }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="page-card p-4 h-100 d-flex flex-column">
      <div className="d-flex align-items-center gap-3 mb-2">
        <span className="icon-tile"><FiGlobe /></span>
        <div>
          <h3 className="h5 mb-0">{p.nome}</h3>
          <div className="meta">{t(p.tipo)}</div>
        </div>
      </div>
      <p className="flex-grow-1">{t(p.testo)}</p>
      {p.anteprima && (open
        ? <iframe src={p.url} title={p.nome} className="preview-frame mb-3" loading="lazy"
            onLoad={(e) => { try { e.target.contentWindow?.postMessage({ type: 'HIDE_COOKIES_BANNER' }, new URL(p.url).origin); } catch { /* altra origine */ } }} />
        : (
          <div className="preview-placeholder mb-3">
            <FiMonitor size={32} className="text-primary mb-2" />
            <div className="small text-muted mb-3">{t("L'anteprima carica il sito {{site}} qui dentro.", { site: new URL(p.url).host })}</div>
            <Button size="sm" onClick={() => setOpen(true)}><FiPlay className="me-1" />{t("Apri l'anteprima")}</Button>
          </div>
        ))}
      <Button variant="outline-primary" href={p.url} target="_blank" rel="noopener noreferrer"><FiExternalLink className="me-2" />{t("Visita il sito")}</Button>
    </div>
  );
}

function Home() {
  usePageTitle(null);
  const { user } = useAuth();

  return (
    <>
      <section className="hero">
        <Container>
          <Row className="align-items-center g-5">
            <Col lg={7} className="order-2 order-lg-1">
              {user && <div className="d-inline-block rounded-pill px-3 py-1 mb-3 small" style={{ background: 'rgba(255,255,255,.1)' }}>👋 {t("Bentornato, {{name}}!", { name: user.firstName })}</div>}
              <div className="kicker mb-2">{t("Ingegnere informatico · Palermo")}</div>
              <h1 className="mb-3">Giampiero Barbaro</h1>
              <p className="lead">{t(
                "Laureato alla magistrale di ingegneria informatica dell'Università di Palermo, lavoro come Tech Consulting alla Lipari Consulting. Creo soluzioni innovative e personalizzate per ogni cliente."
              )}</p>
              <div className="hero-tags">
                {['Siti web', 'Mobile', 'RPA', 'Hardware', 'Embedded'].map((x) => <span key={x}>{t(x)}</span>)}
              </div>
              <div className="d-flex flex-wrap gap-2 justify-content-center justify-content-lg-start">
                <Button size="lg" href="#contatti"><FiMail className="me-2" />{t("Contattami")}</Button>
                <Button size="lg" variant="outline-light" href="#app"><FiSmartphone className="me-2" />{t("Scarica l'app")}</Button>
              </div>
              <div className="hero-stats">
                {NUMERI.map(([n, l]) => <div key={l}><div className="num">{n}</div><div className="lbl">{t(l)}</div></div>)}
              </div>
            </Col>
            <Col lg={5} className="order-1 order-lg-2 text-center">
              <img src="laurea.jpg" alt="Giampiero Barbaro" className="hero-photo" />
            </Col>
          </Row>
        </Container>
      </section>

      <section className="section" id="chi-sono">
        <Container>
          <SectionHead kicker={t("Chi sono")} title={t("Guadagnare, imparare, applicare e responsabilizzare")}
            text={t("Mi impegno costantemente per eccellere in ogni compito che mi viene affidato, cercando di superare le aspettative e affrontare le sfide con determinazione e creatività.")} />
          <Row className="g-4">
            {AREE.map((a) => (
              <Col key={a.titolo} sm={6} lg={a.titolo === 'Back-end' || a.titolo === 'Front-end' ? 6 : 4}>
                <div className="page-card area-card card-hover">
                  <img src={a.img} alt="" loading="lazy" />
                  <div className="p-3 d-flex align-items-center gap-3">
                    <span className="icon-tile"><a.icon /></span>
                    <div>
                      <h3 className="h6 mb-0">{t(a.titolo)}</h3>
                      <div className="meta">{a.testo}</div>
                    </div>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
          <Row className="g-4 mt-1">
            <Col md={6}>
              <div className="page-card p-4 h-100">
                <h3 className="h5"><FiAward className="me-2 text-primary" />{t("La Mia Missione")}</h3>
                <p className="mb-0">{t("Offrire soluzioni pratiche e avanzate, sempre al passo con le ultime tendenze del mercato.")}</p>
              </div>
            </Col>
            <Col md={6}>
              <div className="page-card p-4 h-100">
                <h3 className="h5"><FiUsers className="me-2 text-primary" />{t("In breve")}</h3>
                <ul className="list-unstyled mb-0 d-grid gap-1">
                  <li><strong>{t("Nato il")}</strong> {new Date(1999, 6, 29).toLocaleDateString(currentLocale(), { day: 'numeric', month: 'long', year: 'numeric' })}</li>
                  <li><strong>{t("Cittadinanza")}:</strong> {t("Italiana")}</li>
                  <li><strong>{t("Città")}:</strong> 90138 Palermo (PA)</li>
                  <li><strong>{t("Patente di Guida")}:</strong> {t("Patente B, valida su tutto il territorio nazionale ed europeo.")}</li>
                </ul>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="section section-alt" id="esperienze">
        <Container style={{ maxWidth: 960 }}>
          <SectionHead kicker={t("Esperienze")} title={t("Esperienze Lavorative")} />
          <div className="timeline">
            {ESPERIENZE.map((exp) => <Experience key={`${exp.azienda}-${exp.inizio.getTime()}`} exp={exp} />)}
          </div>
        </Container>
      </section>

      <section className="section" id="formazione">
        <Container>
          <SectionHead kicker={t("Formazione")} title={t("Percorso Accademico")} />
          <Row className="g-4">
            <Col lg={6}>
              <div className="timeline">
                {FORMAZIONE.map((f, i) => (
                  <div key={f.anno} className={`timeline-item${i === 0 ? ' current' : ''}`}>
                    <div className="page-card p-4">
                      <div className="meta fw-semibold text-primary">{f.anno}</div>
                      <h3 className="h5 mb-1">{t(f.titolo)}</h3>
                      <div className="meta mb-2">{t(f.ente)}</div>
                      <div><span className="chip chip-muted">🎯 {t("Voto")}: <strong>{t(f.voto)}</strong></span></div>
                      <div className="small mt-2">{t(f.nota)}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Col>
            <Col lg={6}>
              <div className="page-card overflow-hidden h-100">
                <Row className="g-0 h-100">
                  <Col sm={5}><img src="tesi.jpg" alt="" className="w-100 h-100" style={{ objectFit: 'cover', minHeight: 260 }} loading="lazy" /></Col>
                  <Col sm={7} className="p-4">
                    <div className="kicker text-primary small fw-bold text-uppercase" style={{ letterSpacing: '.12em' }}><FiBookOpen className="me-1" />{t("Tesi di Laurea")}</div>
                    <h3 className="h5 mt-2">{t("Analisi comparativa e fine-tuning di Large Language Models per il Question-Answering in italiano sull'offerta formativa di Ateneo")}</h3>
                    <div className="meta mb-3">{t("Materia")}: BIG-DATA · {t("Relatore")}: PIRRONE ROBERTO</div>
                    <p className="small mb-0">{t(
                      "La tesi mi ha consentito di approfondire il campo del deep learning, con particolare attenzione ai Large Language Models, concentrandomi sulle tecniche di inferenza (in-context learning) e fine-tuning (PEFT, LoRA, QLoRA, ecc.)."
                    )}</p>
                  </Col>
                </Row>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="section section-alt" id="competenze">
        <Container>
          <SectionHead kicker={t("Competenze")} title={t("Le Mie Competenze")} />
          <Row className="g-4">
            {COMPETENZE.map((g) => (
              <Col key={g.titolo} md={6} lg={4}>
                <div className="page-card p-4 h-100">
                  <div className="d-flex align-items-center gap-3 mb-3">
                    <span className="icon-tile"><g.icon /></span>
                    <h3 className="h6 mb-0">{t(g.titolo)}</h3>
                  </div>
                  <ul className="small mb-0 ps-3 d-grid gap-2">{g.voci.map((v) => <li key={v}>{t(v)}</li>)}</ul>
                </div>
              </Col>
            ))}
            <Col md={6} lg={4}>
              <div className="page-card p-4 h-100">
                <div className="d-flex align-items-center gap-3 mb-2">
                  <span className="icon-tile"><FiGlobe /></span>
                  <h3 className="h6 mb-0">{t("Le Mie Lingue")}</h3>
                </div>
                {LINGUE.map((l) => (
                  <div key={l.nome} className="lang-row">
                    <span className={`fi fi-${l.paese} fs-5 rounded-1`} aria-hidden="true" />
                    <span style={{ minWidth: 80 }}>{t(l.nome)}</span>
                    <span className="lang-bar"><span style={{ width: `${l.valore}%` }} /></span>
                    <strong className="small text-nowrap">{t(l.livello)}</strong>
                  </div>
                ))}
              </div>
            </Col>
          </Row>
          <div className="page-card p-4 mt-4">
            <Row className="g-4 align-items-center">
              <Col md={8}>
                <h3 className="h5">🏋️‍♂️ {t("Attività Sportive")}</h3>
                <p>{t(
                  "Mi dedico con passione all'allenamento con i pesi, seguendo uno stile amatoriale di powerlifting e streetlifting. L'obiettivo è migliorare la forza, la resistenza e la tecnica, con un focus particolare sullo sviluppo di un fisico equilibrato e funzionale."
                )}</p>
                <div className="d-flex flex-wrap gap-2">
                  <span className="chip chip-muted">{t("Powerlifting & Streetlifting")}</span>
                  <span className="chip chip-muted">⏰ {t("3/4 giorni a settimana")}</span>
                  <span className="chip chip-muted">📊 {t("Focus su forza e miglioramento continuo nelle alzate principali")}</span>
                </div>
              </Col>
              <Col md={4}>
                <blockquote className="mb-0 fst-italic text-muted border-start border-3 border-primary ps-3">{t(
                  "Lo sport non è solo una passione, ma un modo per mettermi alla prova ogni giorno, superando limiti fisici e mentali, cercando sempre di eccellere."
                )}</blockquote>
              </Col>
            </Row>
          </div>
        </Container>
      </section>

      <section className="section" id="progetti">
        <Container>
          <SectionHead kicker={t("Progetti")} title={t("Alcuni miei lavori")} text={t("Siti e app che ho progettato e sviluppato, dal back-end in Spring Boot alle app Android.")} />
          <Row className="g-4">
            {PROGETTI.map((p) => <Col key={p.nome} lg={p.anteprima ? 12 : 6}><ProjectCard p={p} /></Col>)}
          </Row>
          <Row className="g-4 mt-1 gallery">
            <Col md={6}><div className="page-card p-2"><img src="raspberry.jpg" alt={t("Progetto con Raspberry")} loading="lazy" /></div></Col>
            <Col md={6}><div className="page-card p-2"><img src="latenza.jpg" alt={t("Progetto hardware")} loading="lazy" style={{ objectPosition: 'center 35%' }} /></div></Col>
          </Row>
        </Container>
      </section>

      <section className="section section-alt" id="app">
        <Container>
          <div className="page-card overflow-hidden">
            <Row className="g-0 align-items-center">
              <Col md={7} className="p-4 p-md-5 text-center text-md-start">
                <span className="icon-tile mb-3"><FiSmartphone /></span>
                <h2 className="h3">{t("Scarica la mia app Android")}</h2>
                <p className="text-muted" style={{ maxWidth: 520 }}>{t("Inquadra il codice QR con il telefono per scaricare l'app e avere il mio profilo sempre a portata di mano.")}</p>
                <Button size="lg" href={APP_DOWNLOAD_URL} target="_blank" rel="noopener noreferrer"><FiDownload className="me-2" />{t("Scarica l'app")}</Button>
                <p className="small text-muted mt-3 mb-0">{t("Al primo avvio Android potrebbe chiederti di consentire l'installazione da questa fonte.")}</p>
              </Col>
              <Col md={5} className="p-4 p-md-5 text-center" style={{ background: '#0f172a' }}>
                <a href={APP_DOWNLOAD_URL} target="_blank" rel="noopener noreferrer" className="d-inline-block bg-white p-3 rounded-4" aria-label={t("Scarica l'app")}>
                  <QRCodeSVG value={APP_DOWNLOAD_URL} size={190} marginSize={0} />
                </a>
                <div className="fw-semibold text-white mt-3">{t("Inquadra per scaricare")}</div>
              </Col>
            </Row>
          </div>
        </Container>
      </section>

      <section className="section" id="contatti">
        <Container style={{ maxWidth: 960 }}>
          <SectionHead kicker={t("Contatti")} title={t("Lavoriamo insieme")} text={t("Hai un progetto in mente o vuoi semplicemente conoscermi? Scrivimi o chiamami.")} />
          <Row className="g-3">
            <Col md={4}><a className="page-card card-hover p-4 d-block h-100 text-body" href={CONTACTS.phoneHref}><span className="icon-tile mb-3"><FiPhone /></span><div className="meta">{t("Telefono")}</div><div className="fw-semibold">{CONTACTS.phone}</div></a></Col>
            <Col md={4}><a className="page-card card-hover p-4 d-block h-100 text-body" href={`mailto:${CONTACTS.email}`}><span className="icon-tile mb-3"><FiMail /></span><div className="meta">{t("Email principale")}</div><div className="fw-semibold text-break">{CONTACTS.email}</div></a></Col>
            <Col md={4}><a className="page-card card-hover p-4 d-block h-100 text-body" href={`mailto:${CONTACTS.email2}`}><span className="icon-tile mb-3"><FiBriefcase /></span><div className="meta">{t("Email secondaria")}</div><div className="fw-semibold text-break">{CONTACTS.email2}</div></a></Col>
          </Row>
          <div className="d-flex flex-wrap justify-content-center gap-2 mt-4">
            {SOCIAL.map(([name, href, Icon]) => (
              <Button key={name} variant="outline-secondary" href={href} target="_blank" rel="noopener noreferrer"><Icon className="me-2" />{name}</Button>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

export default Home;
