import React, { useState, useRef } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import emailjs from '@emailjs/browser';

const ContactForm = () => {
  const formRef = useRef(null);
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const sendEmail = async (e) => {
    e.preventDefault();
    if (status === 'sending' || !formRef.current) return;

    const formData = new FormData(formRef.current);
    const templateParams = {
      name: String(formData.get('name') || '').trim(),
      email: String(formData.get('email') || '').trim(),
      message: String(formData.get('message') || '').trim()
    };

    if (!templateParams.name || !templateParams.email || !templateParams.message) {
      return;
    }

    setStatus('sending');

    const SERVICE_ID = 'service_c8xntrp';
    const TEMPLATE_ID = 'template_vdb4s8l';
    const PUBLIC_KEY = '5vMRchHAOs6Ub7eJ6';

    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, {
        publicKey: PUBLIC_KEY
      });
      setStatus('success');
    } catch (err) {
      console.error('EmailJS submission failed:', err);
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="status-badge p-8 rounded-2xl"
      >
        <div className="flex items-start gap-4">
          <CheckCircle2
            className="w-6 h-6 shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div>
            <h3 className="text-lg font-semibold text-ink">
              Message sent
            </h3>
            <p className="text-sm mt-1 leading-relaxed">
              Thanks for getting in touch. I’ll respond as soon as possible.
            </p>
            <button
              type="button"
              onClick={() => setStatus('idle')}
              className="mt-4 text-sm font-medium underline underline-offset-4 hover:opacity-80 cursor-pointer"
            >
              Send another message
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      method="POST"
      onSubmit={sendEmail}
      className="space-y-5"
    >
      <div>
        <label
          htmlFor="contact-name"
          className="block text-sm font-medium text-ink mb-1.5"
        >
          Name <span aria-hidden="true" className="text-accent-cyan">*</span>
        </label>
        <input
          type="text"
          id="contact-name"
          name="name"
          required
          autoComplete="name"
          enterKeyHint="next"
          placeholder="Your full name"
          disabled={status === 'sending'}
          className="form-field w-full px-4 py-3 rounded-xl bg-canvas border border-hairline text-ink placeholder:text-ink-muted focus:border-accent-cyan focus:bg-surface outline-none transition-colors"
        />
      </div>

      <div>
        <label
          htmlFor="contact-email"
          className="block text-sm font-medium text-ink mb-1.5"
        >
          Email <span aria-hidden="true" className="text-accent-cyan">*</span>
        </label>
        <input
          type="email"
          id="contact-email"
          name="email"
          required
          autoComplete="email"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          enterKeyHint="next"
          placeholder="you@company.com"
          disabled={status === 'sending'}
          className="form-field w-full px-4 py-3 rounded-xl bg-canvas border border-hairline text-ink placeholder:text-ink-muted focus:border-accent-cyan focus:bg-surface outline-none transition-colors"
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium text-ink mb-1.5"
        >
          Message <span aria-hidden="true" className="text-accent-cyan">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={4}
          enterKeyHint="send"
          placeholder="Tell me about your team, design system challenge, or role..."
          disabled={status === 'sending'}
          className="form-field w-full px-4 py-3 rounded-xl bg-canvas border border-hairline text-ink placeholder:text-ink-muted focus:border-accent-cyan focus:bg-surface outline-none transition-colors resize-y"
        />
      </div>

      {status === 'error' && (
        <div
          role="alert"
          className="flex items-center gap-2.5 text-ink text-sm bg-red-500/12 border border-red-500/35 p-3.5 rounded-xl"
        >
          <AlertCircle className="w-4 h-4 shrink-0 text-red-500" aria-hidden="true" />
          <span>
            Unable to send right now. Please try again or email me directly.
          </span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 min-h-[48px] bg-btn-primary text-btn-primary-ink text-sm font-semibold rounded-full hover:bg-accent hover:text-white transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer shadow-md"
      >
        {status === 'sending' ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            <span>Sending…</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" aria-hidden="true" />
            <span>Send Message</span>
          </>
        )}
      </button>
    </form>
  );
};

export default ContactForm;
