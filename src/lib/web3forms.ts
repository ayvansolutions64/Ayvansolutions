export const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
export const DEFAULT_HCAPTCHA_SITE_KEY = '50b2fe65-b00b-4b9e-ad62-3ba471098be2';

export const SERVICE_OPTIONS = [
  'Workflow Automation',
  'WhatsApp & Email Automation',
  'Lead Management',
  'AI-Powered Systems',
  'Full Operations Review',
] as const;

export type ServiceOption = (typeof SERVICE_OPTIONS)[number];

export interface ContactFormValues {
  name: string;
  email: string;
  company: string;
  service: ServiceOption;
  message: string;
  botcheck: boolean;
}

export interface ContactFieldErrors {
  name?: string;
  email?: string;
  company?: string;
  message?: string;
  captcha?: string;
}

export interface Web3FormsResponse {
  success?: boolean;
  message?: string;
  body?: {
    message?: string;
  };
  error?: {
    code?: string;
    message?: string;
  };
}

export type SubmitOutcome =
  | { ok: true }
  | { ok: false; errorMessage: string; shouldResetCaptcha: boolean };

export const EMAIL_REGEX =
  /^[^\s@<>()[\]\\,;:\s@"]+@[^\s@<>()[\]\\,;:\s@"]+\.[^\s@<>()[\]\\,;:\s@"]{2,}$/;

export const MAX_NAME_LENGTH = 100;
export const MAX_EMAIL_LENGTH = 160;
export const MAX_COMPANY_LENGTH = 120;
export const MIN_MESSAGE_LENGTH = 10;
export const MAX_MESSAGE_LENGTH = 2000;

export function normalizeService(value?: string): ServiceOption {
  if (value && (SERVICE_OPTIONS as readonly string[]).includes(value)) {
    return value as ServiceOption;
  }
  return 'Workflow Automation';
}

export function hasControlChars(value: string): boolean {
  return /[\r\n]/.test(value);
}

export function isAccessKeyConfigured(accessKey: string): boolean {
  const trimmed = accessKey.trim();
  return trimmed.length > 0 && trimmed !== 'your_web3forms_access_key_here';
}

export function validateContactForm(
  formData: ContactFormValues,
  captchaToken: string
): ContactFieldErrors {
  const errors: ContactFieldErrors = {};
  const trimmedName = formData.name.trim();
  const trimmedEmail = formData.email.trim();
  const trimmedCompany = formData.company.trim();
  const trimmedMessage = formData.message.trim();

  if (!trimmedName) {
    errors.name = 'Please enter your full name.';
  } else if (trimmedName.length < 2) {
    errors.name = 'Full name must be at least 2 characters.';
  } else if (trimmedName.length > MAX_NAME_LENGTH || hasControlChars(trimmedName)) {
    errors.name = `Full name must be ${MAX_NAME_LENGTH} characters or fewer on a single line.`;
  }

  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (
    trimmedEmail.length > MAX_EMAIL_LENGTH ||
    hasControlChars(trimmedEmail) ||
    !EMAIL_REGEX.test(trimmedEmail)
  ) {
    errors.email = 'Please enter a valid email address (for example, name@company.com).';
  }

  if (trimmedCompany.length > MAX_COMPANY_LENGTH || hasControlChars(trimmedCompany)) {
    errors.company = `Business name must be ${MAX_COMPANY_LENGTH} characters or fewer.`;
  }

  if (!trimmedMessage) {
    errors.message = 'Please tell us briefly what you would like to automate.';
  } else if (trimmedMessage.length < MIN_MESSAGE_LENGTH) {
    errors.message = `Please provide at least ${MIN_MESSAGE_LENGTH} characters so we understand your enquiry.`;
  } else if (trimmedMessage.length > MAX_MESSAGE_LENGTH) {
    errors.message = `Message must be ${MAX_MESSAGE_LENGTH} characters or fewer.`;
  }

  if (!captchaToken.trim()) {
    errors.captcha = 'Please complete the spam verification check before submitting.';
  }

  return errors;
}

export function buildWeb3FormsPayload(
  formData: ContactFormValues,
  accessKey: string,
  captchaToken: string
) {
  const safeService = normalizeService(formData.service);
  const trimmedEmail = formData.email.trim();

  return {
    access_key: accessKey.trim(),
    subject: `New AYVAN SOLUTIONS Enquiry — ${safeService}`,
    from_name: 'AYVAN SOLUTIONS Website',
    name: formData.name.trim(),
    email: trimmedEmail,
    replyto: trimmedEmail,
    company: formData.company.trim() || 'Not provided',
    service: safeService,
    message: formData.message.trim(),
    botcheck: false,
    'h-captcha-response': captchaToken,
  };
}

export async function submitWeb3FormsEnquiry(
  formData: ContactFormValues,
  accessKey: string,
  captchaToken: string,
  fetchImpl: typeof fetch = fetch
): Promise<SubmitOutcome> {
  const payload = buildWeb3FormsPayload(formData, accessKey, captchaToken);

  try {
    const response = await fetchImpl(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    let result: Web3FormsResponse | null = null;
    try {
      result = (await response.json()) as Web3FormsResponse;
    } catch {
      result = null;
    }

    if (response.ok && result?.success === true) {
      return { ok: true };
    }

    if (response.status === 429 || result?.error?.code === 'rate_limit_exceeded') {
      const retryAfter = response.headers.get('Retry-After');
      return {
        ok: false,
        shouldResetCaptcha: true,
        errorMessage: retryAfter
          ? `Too many enquiries were sent recently. Please wait ${retryAfter} seconds and try again, or email hello@ayvansolutions.com directly.`
          : 'Too many enquiries were sent recently. Please wait a moment and try again, or email hello@ayvansolutions.com directly.',
      };
    }

    if (response.status === 401 || response.status === 403) {
      return {
        ok: false,
        shouldResetCaptcha: true,
        errorMessage:
          'The enquiry service could not authorize this request. Please email us directly at hello@ayvansolutions.com.',
      };
    }

    const providerMessage =
      (typeof result?.error?.message === 'string' && result.error.message.trim()) ||
      (typeof result?.message === 'string' && result.message.trim()) ||
      (typeof result?.body?.message === 'string' && result.body.message.trim()) ||
      '';

    return {
      ok: false,
      shouldResetCaptcha: true,
      errorMessage: providerMessage
        ? `Submission could not be completed (${providerMessage}). Please try again or email hello@ayvansolutions.com directly.`
        : 'Submission could not be completed right now. Please try again or email hello@ayvansolutions.com directly.',
    };
  } catch {
    return {
      ok: false,
      shouldResetCaptcha: true,
      errorMessage:
        'Network error while sending your enquiry. Please check your internet connection and try again, or email hello@ayvansolutions.com directly.',
    };
  }
}
