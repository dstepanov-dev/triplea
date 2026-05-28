'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type ContactModalProps = {
  open: boolean;
  onClose: () => void;
};

type FormState = {
  name: string;
  email: string;
  company: string;
  message: string;
};

const initialForm: FormState = { name: '', email: '', company: '', message: '' };

export default function ContactModal({ open, onClose }: ContactModalProps) {
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!open) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = original;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) {
      // Reset state after close animation
      const t = setTimeout(() => {
        setSent(false);
        setForm(initialForm);
        setSubmitting(false);
      }, 400);
      return () => clearTimeout(t);
    }
  }, [open]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    // Simulated submission — no actual network call (static export)
    await new Promise((r) => setTimeout(r, 900));
    setSubmitting(false);
    setSent(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto"
          initial="hidden"
          animate="show"
          exit="hidden"
          variants={{ hidden: {}, show: {} }}
        >
          {/* Backdrop */}
          <motion.button
            type="button"
            aria-label="Close contact modal"
            onClick={onClose}
            className="absolute inset-0 bg-base-950/70 backdrop-blur-md"
            variants={{
              hidden: { opacity: 0 },
              show: { opacity: 1, transition: { duration: 0.3 } },
            }}
          />

          {/* Modal */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-title"
            className="relative w-full max-w-lg my-auto"
            variants={{
              hidden: { opacity: 0, y: 24, scale: 0.96 },
              show: {
                opacity: 1,
                y: 0,
                scale: 1,
                transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
              },
            }}
          >
            <div className="relative glass-strong rounded-2xl sm:rounded-3xl overflow-hidden">
              {/* Ambient glows */}
              <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -top-24 -left-12 h-64 w-64 rounded-full bg-brand-purple/25 blur-3xl" />
                <div className="absolute -bottom-24 -right-12 h-64 w-64 rounded-full bg-brand-magenta/30 blur-3xl" />
              </div>

              {/* Close */}
              <button
                type="button"
                onClick={onClose}
                className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 h-8 w-8 sm:h-9 sm:w-9 rounded-full bg-white/5 border border-white/10 text-ink-muted hover:text-ink hover:bg-white/10 transition-all flex items-center justify-center"
                aria-label="Close"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 3l8 8M11 3l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </button>

              <div className="relative p-5 sm:p-7 md:p-9">
                <AnimatePresence mode="wait" initial={false}>
                  {!sent ? (
                    <motion.div
                      key="form"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <span className="eyebrow">
                        <span className="h-1.5 w-1.5 rounded-full bg-brand-magenta shadow-[0_0_8px_rgba(229,214,176,0.85)]" />
                        Contact
                      </span>
                      <h3 id="contact-modal-title" className="heading-md mt-2 sm:mt-3 pr-8">
                        Tell us about your <span className="text-gradient">project</span>
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-ink-muted">
                        Drop a few details and we'll get back within one business day.
                      </p>

                      <form onSubmit={handleSubmit} className="mt-5 sm:mt-7 space-y-3.5 sm:space-y-4">
                        <Field
                          id="name"
                          label="Name"
                          value={form.name}
                          onChange={(v) => setForm((f) => ({ ...f, name: v }))}
                          required
                          autoComplete="name"
                        />
                        <Field
                          id="email"
                          type="email"
                          label="Email"
                          value={form.email}
                          onChange={(v) => setForm((f) => ({ ...f, email: v }))}
                          required
                          autoComplete="email"
                        />
                        <Field
                          id="company"
                          label="Studio / Company"
                          value={form.company}
                          onChange={(v) => setForm((f) => ({ ...f, company: v }))}
                          autoComplete="organization"
                        />
                        <FieldTextArea
                          id="message"
                          label="Project brief"
                          value={form.message}
                          onChange={(v) => setForm((f) => ({ ...f, message: v }))}
                          required
                        />

                        <button
                          type="submit"
                          disabled={submitting}
                          className="btn-primary w-full justify-center mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                          {submitting ? (
                            <>
                              <Spinner />
                              <span>Sending…</span>
                            </>
                          ) : (
                            <>
                              <span>Send Message</span>
                              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                                <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            </>
                          )}
                        </button>
                      </form>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="py-2 sm:py-4 text-center"
                    >
                      <div className="mx-auto h-14 w-14 sm:h-16 sm:w-16 rounded-2xl relative overflow-hidden">
                        <div className="absolute inset-0 bg-brand-gradient opacity-90" />
                        <div className="absolute inset-[1.5px] rounded-[14px] bg-base-900/80 flex items-center justify-center">
                          <motion.svg
                            viewBox="0 0 24 24"
                            fill="none"
                            className="h-6 w-6 sm:h-7 sm:w-7 text-gradient"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.6, delay: 0.15, ease: 'easeInOut' }}
                          >
                            <motion.path
                              d="M5 12.5l4 4 10-10"
                              stroke="url(#g1)"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              fill="none"
                              initial={{ pathLength: 0 }}
                              animate={{ pathLength: 1 }}
                              transition={{ duration: 0.55, delay: 0.15, ease: 'easeInOut' }}
                            />
                            <defs>
                              <linearGradient id="g1" x1="0" y1="0" x2="24" y2="24">
                                <stop offset="0%" stopColor="#E5D6B0" />
                                <stop offset="50%" stopColor="#C9B894" />
                                <stop offset="100%" stopColor="#655F54" />
                              </linearGradient>
                            </defs>
                          </motion.svg>
                        </div>
                      </div>

                      <h3 className="heading-md mt-5 sm:mt-6">
                        Successfully <span className="text-gradient">sent</span>
                      </h3>
                      <p className="mt-2.5 sm:mt-3 text-sm text-ink-muted max-w-sm mx-auto leading-relaxed">
                        Thanks for reaching out — we'll review your brief and reply within one business day.
                      </p>

                      <button
                        type="button"
                        onClick={onClose}
                        className="btn-accent mt-6 sm:mt-8"
                      >
                        Close
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

type FieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  autoComplete?: string;
};

function Field({ id, label, value, onChange, type = 'text', required, autoComplete }: FieldProps) {
  return (
    <label htmlFor={id} className="block">
      <span className="font-display text-[10px] uppercase tracking-widest-2 text-ink-dim">
        {label} {required && <span className="text-brand-magenta">*</span>}
      </span>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        autoComplete={autoComplete}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1.5 w-full bg-white/5 border border-white/10 rounded-xl px-3.5 sm:px-4 py-2.5 sm:py-3 text-sm text-ink placeholder:text-ink-dim focus:outline-none focus:border-metal-champagne/50 focus:bg-white/[0.07] transition-all"
      />
    </label>
  );
}

type FieldTextAreaProps = Omit<FieldProps, 'type' | 'autoComplete'>;

function FieldTextArea({ id, label, value, onChange, required }: FieldTextAreaProps) {
  return (
    <label htmlFor={id} className="block">
      <span className="font-display text-[10px] uppercase tracking-widest-2 text-ink-dim">
        {label} {required && <span className="text-brand-magenta">*</span>}
      </span>
      <textarea
        id={id}
        name={id}
        required={required}
        rows={4}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1.5 w-full resize-none bg-white/5 border border-white/10 rounded-xl px-3.5 sm:px-4 py-2.5 sm:py-3 text-sm text-ink placeholder:text-ink-dim focus:outline-none focus:border-metal-champagne/50 focus:bg-white/[0.07] transition-all"
        placeholder="Genre, platform, timeline, scope…"
      />
    </label>
  );
}

function Spinner() {
  return (
    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" aria-hidden>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2.5" opacity="0.25" fill="none" />
      <path d="M21 12a9 9 0 00-9-9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    </svg>
  );
}
