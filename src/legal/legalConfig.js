// =====================================================================================
// TESTI LEGALI DEL SITO — Barbaro Page
// Qui ci sono i dati del titolare (uguali per tutte le lingue); i testi sono in content/it.js (versione valida)
// e content/en.js (traduzione inglese). Nelle altre lingue del sito le pagine legali si mostrano in italiano,
// con un avviso tradotto e il pulsante per leggerle in inglese.
// Sono un ESEMPIO: i valori tra [parentesi quadre] vanno sostituiti con quelli reali (finché restano tra
// parentesi sul sito compaiono evidenziati in giallo); fai verificare il contenuto da un consulente.
// Quando cambi i testi aggiorna "aggiornamento" e "policyVersion", e la stessa versione nel server
// (app.privacy.policy-version in application.properties, oggi 2026-12).
// =====================================================================================

import { currentLanguage } from '../i18n';
import * as it from './content/it';
import * as en from './content/en';

export const LEGAL = {
  titolare: 'Giampiero Barbaro',
  // facoltativo per una persona fisica: puoi indicare solo la città oppure lasciare la stringa vuota
  indirizzo: '[INDIRIZZO, oppure solo: Palermo (PA)]',
  email: 'giampierobarbaro81@gmail.com',
  aggiornamento: '[GG/MM/AAAA]',
  policyVersion: '2026-12',
};

export const SITE = {
  name: 'Barbaro Page',
  url: 'https://barbaropage.vercel.app',
  privacyPath: '/privacy',
  cookiePath: '/cookie',
};

export const CONTENT = { it, en };

/** Lingua in cui mostrare i documenti legali: italiano o inglese; le altre lingue partono dall'italiano. */
export const defaultDocLanguage = () => (currentLanguage() === 'en' ? 'en' : 'it');

/** Avviso per le lingue senza traduzione dei documenti legali. */
export const OTHER_LANGUAGE_NOTE = {
  es: { text: 'Este documento está disponible en italiano (versión válida) y en inglés.', it: 'Leer en italiano', en: 'Leer en inglés' },
  fr: { text: 'Ce document est disponible en italien (version faisant foi) et en anglais.', it: 'Lire en italien', en: 'Lire en anglais' },
  ru: { text: 'Этот документ доступен на итальянском (действующая версия) и английском языках.', it: 'Читать на итальянском', en: 'Читать на английском' },
  zh: { text: '本文件提供意大利语(有效版本)和英语版本。', it: '阅读意大利语版', en: '阅读英语版' },
  de: { text: 'Dieses Dokument ist auf Italienisch (maßgebliche Fassung) und Englisch verfügbar.', it: 'Auf Italienisch lesen', en: 'Auf Englisch lesen' },
};

// Avviso e preferenze cookie: in italiano per chi usa l'italiano, in inglese per tutte le altre lingue.
const cookieContent = currentLanguage() === 'it' ? it : en;
export const COOKIE_LABELS = cookieContent.LABELS;
export const COOKIES = {
  version: '1.0',
  storageKey: 'bp_cookie_consent',
  // il sito può essere mostrato in anteprima dentro Corporation: lì il banner si nasconde
  embedOrigins: ['https://corporationpage.vercel.app'],
  ...cookieContent.COOKIES,
};
