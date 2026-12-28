// Indirizzi e chiavi usati in tutto il sito. In locale si può cambiare il server con VITE_API_URL.
export const API_URL = import.meta.env.VITE_API_URL || 'https://serverbarbaropersonal.pagekite.me';
export const GOOGLE_CLIENT_ID = '608372132439-b6gpetv4i83u76qe3rho3u4t4dfmog24.apps.googleusercontent.com';
// Link per scaricare l'app Android (APK). Cambialo qui quando pubblichi una nuova versione.
export const APP_DOWNLOAD_URL = 'https://1drv.ms/u/c/da6287ece3612faf/EYZxV__JMTVKrMjKLwLsTqwBOXSh0c1V0ifWg-Axp0eC7g?e=Q3mPmF';
// La vecchia app apriva il sito dentro una WebView con questo user agent: lì l'accesso con Google non funziona.
export const IN_APP = typeof navigator !== 'undefined' && navigator.userAgent.includes('AppBarbaro');
// Assistente virtuale: è sul server di Barbaro Page (dove gira Ollama).
export const BOT_URL = import.meta.env.VITE_BOT_URL || API_URL;
