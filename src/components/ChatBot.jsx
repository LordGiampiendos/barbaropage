import { useEffect, useRef, useState } from 'react';
import { Button, Form, Spinner } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FiMessageCircle, FiSend, FiX } from 'react-icons/fi';
import { BOT_URL } from '../config';
import { t } from '../i18n';

// Assistente virtuale: risponde su Giampiero e sui suoi progetti con un modello che gira sul suo server.
// Le domande non vengono salvate; la conversazione resta solo in questa pagina.

const QUICK = ['Chi è Giampiero?', 'Di cosa si occupa?', 'Quali siti ha realizzato?', 'Come posso contattarlo?'];
const MAX_LEN = 500;

/** Invia la conversazione e chiama onText con il testo ricevuto finora, man mano che arriva. */
async function ask(messages, onText) {
  const res = await fetch(`${BOT_URL}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'omit',
    body: JSON.stringify({ messages }),
  });
  if (!res.ok) {
    // il server risponde in italiano: il messaggio si sceglie dal codice, così è tradotto
    let busy = false;
    try { busy = /occupato/.test((await res.json()).error); } catch { /* risposta non JSON */ }
    if (res.status === 429) throw new Error(t("Hai fatto molte domande: riprova tra qualche minuto."));
    if (res.status === 400) throw new Error(t("Scrivi una domanda (massimo 500 caratteri)."));
    throw new Error(busy ? t("L'assistente è occupato, riprova tra poco.") : t("L'assistente non è disponibile in questo momento."));
  }
  if (!res.body?.getReader) {
    onText((await res.text()).trim());
    return;
  }
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let text = '';
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    text += decoder.decode(value, { stream: true });
    onText(text.trimStart());
  }
  if (text.trim().startsWith("L'assistente")) throw new Error(t("L'assistente non è disponibile in questo momento."));
}

export default function ChatBot({ privacyPath = '/privacy' }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const list = useRef(null);

  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight });
  }, [messages, open]);

  const send = async (question) => {
    const q = question.trim().slice(0, MAX_LEN);
    if (!q || busy) return;
    setError('');
    setInput('');
    const history = [...messages, { role: 'user', content: q }];
    setMessages([...history, { role: 'assistant', content: '' }]);
    setBusy(true);
    try {
      await ask(history.slice(-8), (text) => setMessages([...history, { role: 'assistant', content: text }]));
    } catch (e) {
      setMessages(history);
      setError(e.message || t("L'assistente non è disponibile in questo momento."));
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      {open && (
        <div className="chatbot-panel page-card" role="dialog" aria-label={t("Assistente virtuale")}>
          <div className="chatbot-head">
            <span className="chatbot-avatar">GB</span>
            <div className="flex-grow-1">
              <div className="fw-bold">{t("Assistente virtuale")}</div>
              <div className="small opacity-75">{t("Chiedimi di Giampiero e dei suoi progetti")}</div>
            </div>
            <button type="button" className="btn btn-link text-white p-1" onClick={() => setOpen(false)} aria-label={t("Chiudi")}><FiX size={20} /></button>
          </div>

          <div className="chatbot-body" ref={list}>
            <div className="chatbot-msg bot">{t("Ciao! Sono l'assistente di Giampiero: puoi farmi domande sul suo lavoro, sulle sue competenze e sui siti che ha realizzato.")}</div>
            {messages.map((m, i) => (
              <div key={i} className={`chatbot-msg ${m.role === 'user' ? 'user' : 'bot'}`}>
                {m.content || <Spinner animation="grow" size="sm" />}
              </div>
            ))}
            {messages.length === 0 && (
              <div className="d-flex flex-wrap gap-2 mt-2">
                {QUICK.map((q) => (
                  <button key={q} type="button" className="chatbot-chip" onClick={() => send(t(q))}>{t(q)}</button>
                ))}
              </div>
            )}
            {error && <div className="chatbot-error">{error}</div>}
          </div>

          <Form className="chatbot-input" onSubmit={(e) => { e.preventDefault(); send(input); }}>
            <Form.Control value={input} onChange={(e) => setInput(e.target.value)} maxLength={MAX_LEN} disabled={busy}
              placeholder={t("Scrivi una domanda...")} aria-label={t("Scrivi una domanda...")} />
            <Button type="submit" disabled={busy || !input.trim()} aria-label={t("Invia")}>
              {busy ? <Spinner size="sm" animation="border" /> : <FiSend />}
            </Button>
          </Form>
          <div className="chatbot-note">
            {t("Risposte generate automaticamente: possono contenere errori. Non inserire dati personali.")}{' '}
            <Link to={privacyPath}>{t("Privacy")}</Link>
          </div>
        </div>
      )}
      <button type="button" className="chatbot-fab" onClick={() => setOpen(!open)} aria-label={t("Assistente virtuale")}>
        {open ? <FiX size={24} /> : <FiMessageCircle size={26} />}
      </button>
    </>
  );
}
