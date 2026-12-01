import type { ContactFormErrors, ContactFormValues } from '../types/home.types';

export interface ContactValidationMessages {
  name: string;
  emailRequired: string;
  emailInvalid: string;
  message: string;
}

const DEFAULT_ERROR_MESSAGES: ContactValidationMessages = {
  name: 'Please enter at least 2 characters for your name.',
  emailRequired: 'Please provide your email address.',
  emailInvalid: 'Please enter a valid email address.',
  message: 'Please include a short note (at least 10 characters).',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(
  values: ContactFormValues,
  errorMessages: ContactValidationMessages = DEFAULT_ERROR_MESSAGES,
): ContactFormErrors {
  const errors: ContactFormErrors = {};

  const trimmedName = values.name.trim();
  if (trimmedName.length < 2) {
    errors.name = errorMessages.name;
  }

  const trimmedEmail = values.email.trim();
  if (!trimmedEmail) {
    errors.email = errorMessages.emailRequired;
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = errorMessages.emailInvalid;
  }

  const trimmedMessage = values.message.trim();
  if (trimmedMessage.length < 10) {
    errors.message = errorMessages.message;
  }

  return errors;
}

export function hasContactErrors(errors: ContactFormErrors): boolean {
  return Boolean(errors.name || errors.email || errors.message);
}
