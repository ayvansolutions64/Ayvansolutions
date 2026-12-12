import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import HCaptcha from '@hcaptcha/react-hcaptcha';
import { AlertCircle, ArrowRight, Check, CheckCircle2, Copy, Instagram, Linkedin, Mail, Youtube } from 'lucide-react';
import { itemReveal, sectionReveal, softViewport } from '../lib/motion';
import {
  DEFAULT_HCAPTCHA_SITE_KEY,
  MAX_COMPANY_LENGTH,
  MAX_EMAIL_LENGTH,
  MAX_MESSAGE_LENGTH,
  MAX_NAME_LENGTH,
  SERVICE_OPTIONS,
  isAccessKeyConfigured,
  normalizeService,
  submitWeb3FormsEnquiry,
  validateContactForm,
  type ContactFieldErrors,
  type ContactFormValues,
} from '../lib/web3forms';

interface ContactProps {
  selectedService?: string;
  onClearService?: () => void;
}

function XIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export default function Contact({ selectedService = '', onClearService }: ContactProps) {
  const accessKey = (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ?? '').trim();
  const isConfigured = isAccessKeyConfigured(accessKey);
  const hcaptchaSiteKey =
    (import.meta.env.VITE_HCAPTCHA_SITE_KEY ?? '').trim() || DEFAULT_HCAPTCHA_SITE_KEY;

  const [formData, setFormData] = useState<ContactFormValues>({
    name: '',
    email: '',
    company: '',
    service: normalizeService(selectedService),
    message: '',
    botcheck: false,
  });

  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [captchaToken, setCaptchaToken] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const submittingRef = useRef(false);
  const captchaRef = useRef<HCaptcha | null>(null);

  useEffect(() => {
    if (selectedService) {
      setFormData((prev) => ({
        ...prev,
        service: normalizeService(selectedService),
      }));
      setIsSuccess(false);
      setSubmitError('');
    }
  }, [selectedService]);

  const mailtoFallbackHref = useMemo(() => {
    const safeService = normalizeService(formData.service);
    const subject = encodeURIComponent(`New AYVAN SOLUTIONS Enquiry — ${safeService}`);
    const body = encodeURIComponent(
      [
        `Full Name: ${formData.name.trim() || ''}`,
        `Email Address: ${formData.email.trim() || ''}`,
        `Business Name: ${formData.company.trim() || 'Not provided'}`,
        `Service of Interest: ${safeService}`,
        '',
        'Message:',
        formData.message.trim() || '',
      ].join('\n')
    );
    return `mailto:hello@ayvansolutions.com?subject=${subject}&body=${body}`;
  }, [formData.company, formData.email, formData.message, formData.name, formData.service]);

  const clearFieldError = (field: keyof ContactFieldErrors) => {
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setSubmitError('');
    clearFieldError(name as keyof ContactFieldErrors);

    if (name === 'service') {
      setFormData((prev) => ({ ...prev, service: normalizeService(value) }));
      return;
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const resetCaptcha = () => {
    setCaptchaToken('');
    try {
      captchaRef.current?.resetCaptcha();
    } catch {
      // Ignore widget reset errors if unmounted
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (submittingRef.current) {
      return;
    }

    if (formData.botcheck) {
      setSubmitError('Submission could not be processed. Please email hello@ayvansolutions.com directly.');
      return;
    }

    const errors = validateContactForm(formData, captchaToken);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setSubmitError('Please review the highlighted fields before submitting.');
      return;
    }

    if (!isConfigured) {
      setSubmitError(
        'Direct website submission is not active in this environment yet (missing VITE_WEB3FORMS_ACCESS_KEY). Please use the direct email fallback below.'
      );
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);
    setSubmitError('');
    setFieldErrors({});

    try {
      const outcome = await submitWeb3FormsEnquiry(formData, accessKey, captchaToken);

      if (outcome.ok) {
        setIsSuccess(true);
        setFormData({
          name: '',
          email: '',
          company: '',
          service: 'Workflow Automation',
          message: '',
          botcheck: false,
        });
        resetCaptcha();
        onClearService?.();
        return;
      }

      if (outcome.shouldResetCaptcha) {
        resetCaptcha();
      }
      setSubmitError(outcome.errorMessage);
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('hello@ayvansolutions.com');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSendAnother = () => {
    setIsSuccess(false);
    setSubmitError('');
    setFieldErrors({});
    resetCaptcha();
    onClearService?.();
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 scroll-mt-20 border-t border-white/10">
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          variants={itemReveal}
          initial="hidden"
          whileInView="show"
          viewport={softViewport}
          className="mb-4"
        >
          <span className="text-xs tracking-[0.35em] uppercase text-gray-400 font-sans">
            09 — Contact
          </span>
        </motion.div>

        <motion.h2
          className="font-serif text-[clamp(2.5rem,7vw,5.5rem)] font-light text-white leading-[0.95] mb-14 md:mb-20"
          variants={sectionReveal}
          initial="hidden"
          whileInView="show"
          viewport={softViewport}
        >
          Let&rsquo;s Build<br />Smarter Systems
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20">
          <motion.div
            variants={itemReveal}
            initial="hidden"
            whileInView="show"
            viewport={softViewport}
            className="flex flex-col justify-between gap-12"
          >
            <div>
              <p className="font-sans text-base text-gray-300 leading-relaxed mb-8 max-w-md">
                Ready to reclaim your time? Tell us where manual work is slowing your business down, and we will review your enquiry and follow up with a practical automation plan.
              </p>

              <div className="border border-white/10 p-5 sm:p-6 space-y-5 max-w-md">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <a
                    href="mailto:hello@ayvansolutions.com"
                    className="flex items-center gap-3.5 group min-w-0"
                  >
                    <div className="p-2.5 border border-white/15 group-hover:border-white/40 transition-colors shrink-0">
                      <Mail size={15} className="text-white" strokeWidth={1.5} />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[11px] tracking-[0.2em] uppercase text-gray-400 font-sans block">
                        Direct Email
                      </span>
                      <span className="text-sm text-white group-hover:underline font-sans break-all">
                        hello@ayvansolutions.com
                      </span>
                    </div>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.18em] uppercase text-gray-400 hover:text-white border border-white/15 px-3 py-1.5 transition-colors font-sans shrink-0"
                    aria-label="Copy hello@ayvansolutions.com email address"
                  >
                    {copiedEmail ? <Check size={12} /> : <Copy size={12} />}
                    {copiedEmail ? 'Copied' : 'Copy'}
                  </button>
                </div>

                <div className="pt-4 border-t border-white/10 space-y-4">
                  <a
                    href="https://www.instagram.com/ayvansolutions"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow Ayvan solutions on Instagram (@ayvansolutions)"
                    className="flex items-center gap-3.5 group w-fit"
                  >
                    <div className="p-2.5 border border-white/15 group-hover:border-white/40 transition-colors shrink-0">
                      <Instagram size={15} className="text-white" strokeWidth={1.5} />
                    </div>
                    <div>
                      <span className="text-[11px] tracking-[0.2em] uppercase text-gray-400 font-sans block">
                        Instagram
                      </span>
                      <span className="text-sm text-white group-hover:underline font-sans">
                        Ayvan solutions (@ayvansolutions)
                      </span>
                    </div>
                  </a>

                  <a
                    href="https://www.linkedin.com/in/ayvan-solutions-483b8b413/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Connect with Ayvan Solutions on LinkedIn"
                    className="flex items-center gap-3.5 group w-fit"
                  >
                    <div className="p-2.5 border border-white/15 group-hover:border-white/40 transition-colors shrink-0">
                      <Linkedin size={15} className="text-white" strokeWidth={1.5} />
                    </div>
                    <div>
                      <span className="text-[11px] tracking-[0.2em] uppercase text-gray-400 font-sans block">
                        LinkedIn
                      </span>
                      <span className="text-sm text-white group-hover:underline font-sans">
                        LinkedIn
                      </span>
                    </div>
                  </a>

                  <a
                    href="https://x.com/ayvan_solutions"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow Ayvan Solutions on X (@ayvan_solutions)"
                    className="flex items-center gap-3.5 group w-fit"
                  >
                    <div className="p-2.5 border border-white/15 group-hover:border-white/40 transition-colors shrink-0">
                      <XIcon className="w-[15px] h-[15px] text-white" />
                    </div>
                    <div>
                      <span className="text-[11px] tracking-[0.2em] uppercase text-gray-400 font-sans block">
                        X
                      </span>
                      <span className="text-sm text-white group-hover:underline font-sans">
                        X (@ayvan_solutions)
                      </span>
                    </div>
                  </a>

                  <a
                    href="https://www.youtube.com/@AyvanSolutions"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Subscribe to Ayvan Solutions on YouTube (@AyvanSolutions)"
                    className="flex items-center gap-3.5 group w-fit"
                  >
                    <div className="p-2.5 border border-white/15 group-hover:border-white/40 transition-colors shrink-0">
                      <Youtube size={15} className="text-white" strokeWidth={1.5} />
                    </div>
                    <div>
                      <span className="text-[11px] tracking-[0.2em] uppercase text-gray-400 font-sans block">
                        YouTube
                      </span>
                      <span className="text-sm text-white group-hover:underline font-sans">
                        YouTube (@AyvanSolutions)
                      </span>
                    </div>
                  </a>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <span className="text-[11px] tracking-[0.2em] uppercase text-gray-400 font-sans block mb-1.5">
                    What Happens Next
                  </span>
                  <p className="font-sans text-xs text-gray-400 leading-relaxed">
                    We review your current tools and operational bottleneck, then follow up by email to arrange a focused discovery conversation.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={itemReveal}
            initial="hidden"
            whileInView="show"
            viewport={softViewport}
          >
            {isSuccess ? (
              <div
                role="status"
                aria-live="polite"
                className="border border-white/25 p-8 sm:p-10 space-y-6 bg-white/[0.02]"
              >
                <div className="w-11 h-11 border border-white/30 flex items-center justify-center">
                  <CheckCircle2 size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="font-serif text-3xl text-white font-light mb-3">
                    Enquiry Submitted
                  </h3>
                  <p className="font-sans text-sm text-gray-200 leading-relaxed">
                    Thank you for contacting AYVAN SOLUTIONS. Your enquiry has been submitted successfully. We appreciate your interest and will review your message.
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={handleSendAnother}
                    className="inline-flex items-center gap-2 border border-white/25 hover:border-white text-white px-5 py-2.5 text-xs tracking-[0.18em] uppercase font-sans transition-colors"
                  >
                    Send Another Enquiry
                  </button>
                  <a
                    href="mailto:hello@ayvansolutions.com"
                    className="text-xs text-gray-400 hover:text-white underline font-sans"
                  >
                    hello@ayvansolutions.com
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <input
                  type="checkbox"
                  name="botcheck"
                  checked={formData.botcheck}
                  onChange={(e) => setFormData((prev) => ({ ...prev, botcheck: e.target.checked }))}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="text-xs tracking-[0.2em] uppercase text-gray-400 font-sans block mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      maxLength={MAX_NAME_LENGTH}
                      autoComplete="name"
                      required
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
                      className={`w-full bg-black border text-white placeholder:text-gray-500 font-sans text-sm px-4 py-3 outline-none transition-colors ${
                        fieldErrors.name
                          ? 'border-white/70 focus:border-white'
                          : 'border-white/15 focus:border-white'
                      }`}
                    />
                    {fieldErrors.name && (
                      <p id="contact-name-error" role="alert" className="text-xs text-white/90 mt-1.5 font-sans">
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="text-xs tracking-[0.2em] uppercase text-gray-400 font-sans block mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      maxLength={MAX_EMAIL_LENGTH}
                      autoComplete="email"
                      required
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
                      className={`w-full bg-black border text-white placeholder:text-gray-500 font-sans text-sm px-4 py-3 outline-none transition-colors ${
                        fieldErrors.email
                          ? 'border-white/70 focus:border-white'
                          : 'border-white/15 focus:border-white'
                      }`}
                    />
                    {fieldErrors.email && (
                      <p id="contact-email-error" role="alert" className="text-xs text-white/90 mt-1.5 font-sans">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="text-xs tracking-[0.2em] uppercase text-gray-400 font-sans block mb-2"
                    >
                      Business Name (Optional)
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Your business name"
                      maxLength={MAX_COMPANY_LENGTH}
                      autoComplete="organization"
                      aria-invalid={Boolean(fieldErrors.company)}
                      aria-describedby={fieldErrors.company ? 'contact-company-error' : undefined}
                      className={`w-full bg-black border text-white placeholder:text-gray-500 font-sans text-sm px-4 py-3 outline-none transition-colors ${
                        fieldErrors.company
                          ? 'border-white/70 focus:border-white'
                          : 'border-white/15 focus:border-white'
                      }`}
                    />
                    {fieldErrors.company && (
                      <p id="contact-company-error" role="alert" className="text-xs text-white/90 mt-1.5 font-sans">
                        {fieldErrors.company}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="text-xs tracking-[0.2em] uppercase text-gray-400 font-sans block mb-2"
                    >
                      Service of Interest
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full bg-black border border-white/15 focus:border-white text-white font-sans text-sm px-4 py-3 outline-none transition-colors"
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option} className="bg-black text-white">
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label
                      htmlFor="contact-message"
                      className="text-xs tracking-[0.2em] uppercase text-gray-400 font-sans block"
                    >
                      Message *
                    </label>
                    <span className="text-[11px] text-gray-500 font-sans">
                      {formData.message.length} / {MAX_MESSAGE_LENGTH}
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us which repetitive workflow, WhatsApp/email sequence, or lead process you would like to automate..."
                    rows={4}
                    maxLength={MAX_MESSAGE_LENGTH}
                    required
                    aria-invalid={Boolean(fieldErrors.message)}
                    aria-describedby={fieldErrors.message ? 'contact-message-error' : undefined}
                    className={`w-full bg-black border text-white placeholder:text-gray-500 font-sans text-sm px-4 py-3 outline-none transition-colors resize-none ${
                      fieldErrors.message
                        ? 'border-white/70 focus:border-white'
                        : 'border-white/15 focus:border-white'
                    }`}
                  />
                  {fieldErrors.message && (
                    <p id="contact-message-error" role="alert" className="text-xs text-white/90 mt-1.5 font-sans">
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                <div className="pt-1">
                  <span className="text-xs tracking-[0.2em] uppercase text-gray-400 font-sans block mb-2">
                    Spam Verification *
                  </span>
                  <div className="overflow-x-auto">
                    <HCaptcha
                      ref={captchaRef}
                      sitekey={hcaptchaSiteKey}
                      reCaptchaCompat={false}
                      theme="dark"
                      onVerify={(token) => {
                        setCaptchaToken(token);
                        clearFieldError('captcha');
                        setSubmitError('');
                      }}
                      onExpire={() => {
                        setCaptchaToken('');
                      }}
                      onError={() => {
                        setCaptchaToken('');
                        setFieldErrors((prev) => ({
                          ...prev,
                          captcha:
                            'Verification widget could not load. Please retry or email hello@ayvansolutions.com directly.',
                        }));
                      }}
                    />
                  </div>
                  {fieldErrors.captcha && (
                    <p role="alert" className="text-xs text-white/90 mt-2 font-sans">
                      {fieldErrors.captcha}
                    </p>
                  )}
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="border border-white/30 bg-white/5 p-4 flex items-start gap-3 text-xs text-white font-sans leading-relaxed"
                  >
                    <AlertCircle size={15} className="shrink-0 mt-0.5 text-white" />
                    <div className="space-y-2">
                      <p>{submitError}</p>
                      <a
                        href={mailtoFallbackHref}
                        className="inline-flex items-center gap-1.5 text-white underline hover:text-gray-200"
                      >
                        Email hello@ayvansolutions.com directly instead
                      </a>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  aria-busy={isSubmitting}
                  className="group w-full flex items-center justify-center gap-3 bg-white text-black py-4 text-xs tracking-[0.2em] uppercase font-medium font-sans hover:bg-gray-200 transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed mt-2"
                >
                  {isSubmitting ? (
                    <>
                      <span
                        className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin"
                        aria-hidden="true"
                      />
                      Sending Enquiry...
                    </>
                  ) : (
                    <>
                      Submit Enquiry
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>

                <p className="text-[11px] text-gray-400 leading-relaxed font-sans pt-1">
                  Your enquiry details are processed through Web3Forms (a third-party form delivery provider) and forwarded directly to{' '}
                  <a href="mailto:hello@ayvansolutions.com" className="text-gray-300 underline hover:text-white">
                    hello@ayvansolutions.com
                  </a>{' '}
                  solely to respond to your request. Prefer your own email app?{' '}
                  <a href={mailtoFallbackHref} className="text-gray-300 underline hover:text-white">
                    Send via email client
                  </a>
                  .
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
