import * as Yup from 'yup';
import { t } from '../i18n';

/** Regole per una nuova password e la sua conferma. */
export function passwordRules(field = 'newPassword') {
  return {
    [field]: Yup.string()
      .min(8, t("La password deve contenere almeno 8 caratteri"))
      .matches(/[A-Za-z]/, t("La password deve contenere almeno una lettera"))
      .matches(/\d/, t("La password deve contenere almeno un numero"))
      .required(t("La password è obbligatoria")),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref(field)], t("Le password non corrispondono"))
      .required(t("Conferma la password")),
  };
}
