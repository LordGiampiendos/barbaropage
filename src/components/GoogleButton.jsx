import { GoogleLogin, GoogleOAuthProvider } from '@react-oauth/google';
import { GOOGLE_CLIENT_ID, IN_APP } from '../config';
import { currentLanguage, t } from '../i18n';

/** Leggi i dati pubblici (nome, email, foto) contenuti nel token che Google restituisce. */
export function decodeGoogleToken(credential) {
  try {
    const part = credential.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const json = decodeURIComponent(atob(part).split('').map((c) => `%${`00${c.charCodeAt(0).toString(16)}`.slice(-2)}`).join(''));
    return JSON.parse(json);
  } catch {
    return {};
  }
}

/** Pulsante «Continua con Google»: restituisce il token di Google a onCredential. */
export default function GoogleButton({ onCredential, onError, text = 'continue_with' }) {
  if (IN_APP) return null;
  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <div className="d-flex justify-content-center">
        <GoogleLogin
          onSuccess={(r) => r.credential && onCredential(r.credential)}
          onError={() => onError?.(t("Accesso con Google non riuscito. Riprova."))}
          text={text}
          shape="pill"
          width="320"
          locale={currentLanguage()}
        />
      </div>
    </GoogleOAuthProvider>
  );
}
