import axios from 'axios';
import { API_URL } from './config';

// Tutte le chiamate al server: la sessione viaggia nel cookie, quindi servono le credenziali.
const api = axios.create({ baseURL: API_URL, withCredentials: true });

/** Messaggio d'errore leggibile da una risposta del server. */
export function errorMessage(error, fallback) {
  const data = error?.response?.data;
  if (typeof data === 'string' && data && data.length < 300 && !data.startsWith('<')) return data;
  if (data && typeof data.error === 'string') return data.error;
  return fallback;
}

export default api;
