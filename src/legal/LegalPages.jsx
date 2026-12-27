// Pagine legali generate dai testi in legalConfig.js e content/<lingua>.js: modifica quei file, non questo.
import { useState } from 'react';
import { Button, Container, Table } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { currentLanguage } from '../i18n';
import { CONTENT, LEGAL, OTHER_LANGUAGE_NOTE, SITE, defaultDocLanguage } from './legalConfig';

const markStyle = { background: '#fff3cd', padding: '0 .2em', borderRadius: 3 };

/** Sostituisce {{chiave}} con i dati di LEGAL; i valori ancora tra [parentesi] restano evidenziati. */
export function T({ children }) {
  const text = String(children ?? '');
  const parts = text.split(/(\{\{[a-zA-Z]+\}\}|\[[^\]]+\])/g);
  return parts.map((p, i) => {
    const key = p.match(/^\{\{([a-zA-Z]+)\}\}$/)?.[1];
    const value = key ? String(LEGAL[key] ?? SITE[key] ?? p) : p;
    return /^\[[^\]]+\]$/.test(value) ? <mark key={i} style={markStyle}>{value}</mark> : <span key={i}>{value}</span>;
  });
}

function Paragraphs({ items }) {
  return (items || []).map((p, i) => (Array.isArray(p)
    ? <ul key={i}>{p.map((li, j) => <li key={j}><T>{li}</T></li>)}</ul>
    : <p key={i}><T>{p}</T></p>));
}

function Grid({ head, rows }) {
  return (
    <Table responsive bordered size="sm" className="small align-top">
      <thead className="table-light"><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
      <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}><T>{c}</T></td>)}</tr>)}</tbody>
    </Table>
  );
}

/** Lingua del documento (italiano o inglese) e testi corrispondenti. */
function useDoc() {
  const [doc, setDoc] = useState(defaultDocLanguage);
  return { doc, setDoc, ...CONTENT[doc] };
}

function Page({ title, L, doc, setDoc, children }) {
  const other = OTHER_LANGUAGE_NOTE[currentLanguage()];
  return (
    <Container className="py-5 legal-page" style={{ maxWidth: 900 }} lang={doc}>
      <div className="page-card p-4 p-md-5">
      {other && (
        <div className="alert alert-light border d-flex flex-wrap align-items-center gap-2 small" lang={currentLanguage()}>
          <span className="me-auto">{other.text}</span>
          <Button size="sm" variant={doc === 'it' ? 'primary' : 'outline-primary'} onClick={() => setDoc('it')}>{other.it}</Button>
          <Button size="sm" variant={doc === 'en' ? 'primary' : 'outline-primary'} onClick={() => setDoc('en')}>{other.en}</Button>
        </div>
      )}
      <h1 className="h2 mb-2">{title}</h1>
      <p className="text-muted small mb-2"><T>{`${L.updated}: {{aggiornamento}}`}</T></p>
      {L.translationNote && <p className="small border-start border-3 ps-2 mb-4 text-muted">{L.translationNote}</p>}
      {children}
      </div>
    </Container>
  );
}

export function PrivacyPolicy() {
  const { doc, setDoc, LABELS: L, PRIVACY } = useDoc();
  const extra = PRIVACY.extra || [];
  return (
    <Page title={L.privacyTitle} L={L} doc={doc} setDoc={setDoc}>
      <p><T>{PRIVACY.intro}</T></p>

      <h2 className="h5 mt-4">1. {L.owner}</h2>
      <p className="mb-1"><T>{'{{titolare}}'}</T></p>
      {LEGAL.indirizzo && <p className="mb-1"><T>{`${L.address}: {{indirizzo}}`}</T></p>}
      <p className="mb-1"><T>{`${L.privacyEmail}: {{email}}`}</T></p>
      <p><T>{PRIVACY.dpo}</T></p>

      <h2 className="h5 mt-4">2. {L.dataTitle}</h2>
      <Grid head={L.dataHead} rows={PRIVACY.dati} />
      <Paragraphs items={PRIVACY.datiNote} />

      <h2 className="h5 mt-4">3. {L.purposesTitle}</h2>
      <Grid head={L.purposesHead} rows={PRIVACY.finalita} />
      <Paragraphs items={PRIVACY.finalitaNote} />

      <h2 className="h5 mt-4">4. {L.mandatoryTitle}</h2>
      <Paragraphs items={PRIVACY.conferimento} />

      <h2 className="h5 mt-4">5. {L.recipientsTitle}</h2>
      <p>{L.recipientsIntro}</p>
      <Grid head={L.recipientsHead} rows={PRIVACY.destinatari} />
      <p>{L.recipientsOutro}</p>

      <h2 className="h5 mt-4">6. {L.transfersTitle}</h2>
      <Paragraphs items={PRIVACY.estero} />

      <h2 className="h5 mt-4">7. {L.retentionTitle}</h2>
      <Grid head={L.retentionHead} rows={PRIVACY.conservazione} />
      <p>{L.retentionOutro}</p>

      <h2 className="h5 mt-4">8. {L.rightsTitle}</h2>
      <p>{L.rightsIntro}</p>
      <ul>{L.rights.map((r, i) => <li key={i}><T>{r}</T></li>)}</ul>
      <p><T>{L.rightsContact}</T></p>

      <h2 className="h5 mt-4">9. {L.securityTitle}</h2>
      <Paragraphs items={PRIVACY.sicurezza} />

      <h2 className="h5 mt-4">10. {L.minorsTitle}</h2>
      <Paragraphs items={PRIVACY.minori} />

      {extra.map((s, i) => (
        <div key={s.titolo}>
          <h2 className="h5 mt-4">{11 + i}. {s.titolo}</h2>
          <Paragraphs items={s.testo} />
        </div>
      ))}

      <h2 className="h5 mt-4">{11 + extra.length}. {L.changesTitle}</h2>
      <p>{L.changesBefore} <Link to={SITE.cookiePath}>{L.cookieLink}</Link>{L.changesAfter}</p>
      <p className="text-muted small"><T>{`${L.version} {{policyVersion}}`}</T></p>
    </Page>
  );
}

export function CookiePolicy() {
  const { doc, setDoc, LABELS: L, COOKIES } = useDoc();
  const open = () => window.dispatchEvent(new Event('open-cookie-preferences'));
  return (
    <Page title={L.cookieTitle} L={L} doc={doc} setDoc={setDoc}>
      <Paragraphs items={COOKIES.intro} />
      <h2 className="h5 mt-4">{L.techTitle}</h2>
      <p>{L.techIntro}</p>
      <Grid head={L.techHead} rows={COOKIES.tecnici} />
      <h2 className="h5 mt-4">{L.thirdTitle}</h2>
      <Grid head={L.thirdHead} rows={COOKIES.terzi} />
      <h2 className="h5 mt-4">{L.statsTitle}</h2>
      <p>{L.statsText}</p>
      <h2 className="h5 mt-4">{L.manageTitle}</h2>
      <p>{L.manageBefore} <button type="button" className="btn btn-link p-0 align-baseline" onClick={open}>{L.manageHere}</button>{L.manageAfter}</p>
      <p>{L.otherBefore}<Link to={SITE.privacyPath}>{L.privacyLink}</Link>{L.otherAfter}</p>
    </Page>
  );
}
