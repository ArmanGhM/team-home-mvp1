import type { ContactFormErrors, ContactFormValues, Language } from '../types';
import { translations } from '../data/translations';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(
  values: ContactFormValues,
  language: Language = 'en',
): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const copy = translations[language].contact.form.errors;

  const trimmedName = values.name.trim();
  if (trimmedName.length < 2) {
    errors.name = copy.name;
  }

  const trimmedEmail = values.email.trim();
  if (!trimmedEmail) {
    errors.email = copy.emailRequired;
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = copy.emailInvalid;
  }

  const trimmedMessage = values.message.trim();
  if (trimmedMessage.length < 10) {
    errors.message = copy.message;
  }

  return errors;
}

export function hasContactErrors(errors: ContactFormErrors): boolean {
  return Boolean(errors.name || errors.email || errors.message);
}
