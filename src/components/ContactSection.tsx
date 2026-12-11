import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { PROFILE_CONFIG } from '../data/portfolioData';

interface ContactSectionProps {
  linkedinUrl: string;
  onOpenLinkedinEditor: () => void;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function isSafeHttpUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function ContactSection({
  linkedinUrl,
  onOpenLinkedinEditor,
}: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error';
    message: string;
    referenceId?: string;
  } | null>(null);

  const validLinkedin = linkedinUrl.trim() && isSafeHttpUrl(linkedinUrl.trim());

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_PATTERN.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) {
      next.subject = 'Please provide a brief subject.';
    }
    if (form.message.trim().length < 10) {
      next.message = 'Please write a message of at least 10 characters.';
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitStatus(null);

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        id?: string;
        message?: string;
        error?: string;
        fieldErrors?: FormErrors;
      };

      if (!response.ok) {
        if (data.fieldErrors) {
          setErrors(data.fieldErrors);
        }
        setSubmitStatus({
          type: 'error',
          message:
            data.error ??
            'Unable to send your message right now. Please try emailing directly.',
        });
        return;
      }

      setSubmitStatus({
        type: 'success',
        message:
          data.message ??
          'Your message has been submitted successfully. Thank you for getting in touch.',
        referenceId: data.id,
      });
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setSubmitStatus({
        type: 'error',
        message:
          'Network connection issue while sending your inquiry. You can also use the Email Me button directly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-white py-16 sm:py-20 dark:bg-[#071120]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-300">
            08. Get in Touch
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0B1F3A] sm:text-4xl dark:text-white">
            Contact &amp; Collaboration
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Available for academic library consultation, digital repository initiatives,
            information literacy workshops, and professional collaborations.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct Contact Card */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-6 sm:p-8 lg:col-span-5 dark:border-slate-800 dark:bg-[#0D1B31]">
            <h3 className="font-serif text-2xl font-semibold text-[#0B1F3A] dark:text-white">
              {PROFILE_CONFIG.name}
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Junior Assistant Librarian · ULAB Library
            </p>

            <dl className="mt-6 space-y-5 border-t border-slate-200 pt-6 dark:border-slate-800">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#1D4ED8] dark:border-slate-700 dark:bg-[#13294B] dark:text-amber-300">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Email Address
                  </dt>
                  <dd className="mt-0.5 text-sm font-semibold text-[#0B1F3A] dark:text-slate-100">
                    <a
                      href={`mailto:${PROFILE_CONFIG.email}`}
                      className="hover:text-[#1D4ED8] hover:underline dark:hover:text-blue-300"
                    >
                      {PROFILE_CONFIG.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#1D4ED8] dark:border-slate-700 dark:bg-[#13294B] dark:text-amber-300">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Mobile
                  </dt>
                  <dd className="mt-0.5 font-mono-tabular text-sm font-semibold text-[#0B1F3A] dark:text-slate-100">
                    <a
                      href={`tel:${PROFILE_CONFIG.mobile}`}
                      className="hover:text-[#1D4ED8] hover:underline dark:hover:text-blue-300"
                    >
                      {PROFILE_CONFIG.mobile}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#1D4ED8] dark:border-slate-700 dark:bg-[#13294B] dark:text-amber-300">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Location
                  </dt>
                  <dd className="mt-0.5 text-sm font-semibold text-[#0B1F3A] dark:text-slate-100">
                    {PROFILE_CONFIG.location}
                  </dd>
                </div>
              </div>
            </dl>

            {/* Quick Contact Buttons */}
            <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-200 pt-6 dark:border-slate-800">
              <a
                href={`mailto:${PROFILE_CONFIG.email}`}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#0B1F3A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#15345E] dark:bg-[#1D4ED8] dark:hover:bg-blue-600"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email Me</span>
              </a>

              <a
                href={`tel:${PROFILE_CONFIG.mobile}`}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1F3A] transition-colors hover:border-[#0B1F3A] hover:bg-slate-100 dark:border-slate-700 dark:bg-[#071120] dark:text-slate-100 dark:hover:border-slate-500"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call Me</span>
              </a>

              {validLinkedin ? (
                <a
                  href={linkedinUrl.trim()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8] dark:border-slate-700 dark:bg-[#071120] dark:text-slate-200 dark:hover:border-blue-400"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn Profile</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onOpenLinkedinEditor}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-dashed border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:border-[#C59B27] hover:text-[#0B1F3A] dark:border-slate-700 dark:bg-[#071120] dark:text-slate-300 dark:hover:border-amber-400"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn Profile Placeholder (Configure URL)</span>
                </button>
              )}
            </div>
          </div>

          {/* Contact Inquiry Form */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7 dark:border-slate-800 dark:bg-[#0D1B31]">
            <h3 className="font-serif text-2xl font-semibold text-[#0B1F3A] dark:text-white">
              Send a Direct Message
            </h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Complete the form below and your inquiry will be validated and recorded securely.
            </p>

            {submitStatus && (
              <div
                role="status"
                className={`mt-5 flex items-start gap-3 rounded-xl border p-4 text-sm ${
                  submitStatus.type === 'success'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-200'
                    : 'border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200'
                }`}
              >
                {submitStatus.type === 'success' ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
                )}
                <div>
                  <p className="font-semibold">
                    {submitStatus.type === 'success' ? 'Message Sent' : 'Submission Error'}
                  </p>
                  <p className="mt-0.5">{submitStatus.message}</p>
                  {submitStatus.referenceId && (
                    <p className="mt-1 font-mono-tabular text-xs opacity-80">
                      Reference ID: {submitStatus.referenceId}
                    </p>
                  )}
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[#0B1F3A] dark:text-slate-200"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Dr. / Mr. / Ms. Full Name"
                    aria-invalid={Boolean(errors.name)}
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#071120] dark:text-slate-100"
                  />
                  {errors.name && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-600 dark:text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-[#0B1F3A] dark:text-slate-200"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="name@institution.edu"
                    aria-invalid={Boolean(errors.email)}
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#071120] dark:text-slate-100"
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-600 dark:text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-[#0B1F3A] dark:text-slate-200"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Research support inquiry, workshop invitation, or collaboration"
                  aria-invalid={Boolean(errors.subject)}
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#071120] dark:text-slate-100"
                />
                {errors.subject && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-600 dark:text-rose-400">
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[#0B1F3A] dark:text-slate-200"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share details regarding your inquiry..."
                  aria-invalid={Boolean(errors.message)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white p-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#071120] dark:text-slate-100"
                />
                {errors.message && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-600 dark:text-rose-400">
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Direct email: {PROFILE_CONFIG.email}
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0B1F3A] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#15345E] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#1D4ED8] dark:hover:bg-blue-600"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{submitting ? 'Sending Message...' : 'Send Message'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
