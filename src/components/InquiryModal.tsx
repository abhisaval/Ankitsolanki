import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Loader2, MessageSquare, Send, X } from 'lucide-react';
import { ANKIT_PROFILE } from '../data/portfolioData';
import {
  buildWhatsAppUrl,
  validateInquiryForm,
  type InquiryFormInput,
  type InquiryService,
} from '../utils/portfolioLogic';

interface InquiryModalProps {
  open: boolean;
  initialService?: InquiryService;
  initialBudget?: string;
  onOpen: () => void;
  onClose: () => void;
}

const SERVICE_OPTIONS: InquiryService[] = [
  'Hospital Management',
  'Video Editing',
  'Website',
  'Other',
];

const BUDGET_OPTIONS = [
  'Under $500 (₹40k)',
  '$500 – $1,500',
  '$1,500 – $3,500',
  '$3,500+ Enterprise',
];

export function InquiryModal({
  open,
  initialService = 'Hospital Management',
  initialBudget = '$500 – $1,500',
  onOpen,
  onClose,
}: InquiryModalProps) {
  const [form, setForm] = useState<InquiryFormInput>({
    name: '',
    email: '',
    phone: '',
    service: initialService,
    budget: initialBudget,
    message: '',
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof InquiryFormInput, string>>
  >({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<InquiryFormInput | null>(null);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      service: initialService,
      budget: initialBudget || prev.budget,
    }));
  }, [initialService, initialBudget]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateInquiryForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    window.setTimeout(() => {
      setSubmitting(false);
      setSubmittedData({ ...form });
    }, 650);
  };

  const resetAndClose = () => {
    setSubmittedData(null);
    setErrors({});
    setForm({
      name: '',
      email: '',
      phone: '',
      service: initialService,
      budget: initialBudget,
      message: '',
    });
    onClose();
  };

  return (
    <>
      {/* Fixed Bottom-Right Floating "Let's Talk" CTA */}
      <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40">
        <button
          type="button"
          onClick={onOpen}
          aria-label="Let's Talk"
          className="relative group inline-flex items-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3.5 rounded-full text-xs sm:text-sm font-semibold text-white accent-gradient-bg shadow-xl shadow-violet-950/50 hover:scale-[1.03] active:scale-[0.98] transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <span
            aria-hidden="true"
            className="motion-safe-only absolute inset-0 rounded-full accent-gradient-bg opacity-45 animate-ping -z-10"
          />
          <MessageSquare className="w-4 h-4 shrink-0" />
          <span className="whitespace-nowrap">Let&apos;s Talk</span>
        </button>
      </div>

      {/* Slide-Up Inquiry Modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="inquiry-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="inquiry-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md"
            onClick={resetAndClose}
          >
            <motion.div
              initial={{ opacity: 0, y: 48, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 36, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-2xl bg-[#0B0C14] border border-white/15 shadow-2xl p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10">
                <div>
                  <h2
                    id="inquiry-modal-title"
                    className="font-display text-2xl font-bold text-white"
                  >
                    Let&apos;s build something sharp.
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-400 mt-1">
                    Replies typically within 2 hours via email or WhatsApp ({ANKIT_PROFILE.phoneDisplay}).
                  </p>
                </div>

                <button
                  type="button"
                  onClick={resetAndClose}
                  aria-label="Close inquiry modal"
                  className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {submittedData ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-8 text-center space-y-5"
                >
                  <div className="w-14 h-14 mx-auto rounded-full bg-cyan-500/15 border border-cyan-400/40 flex items-center justify-center text-cyan-300">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display text-2xl font-bold text-white">
                      Inquiry Received, {submittedData.name}!
                    </h3>
                    <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                      Your <span className="text-cyan-300 font-medium">{submittedData.service}</span> request ({submittedData.budget}) is ready. For instant priority response, send this brief straight to Ankit&apos;s WhatsApp.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={buildWhatsAppUrl(ANKIT_PROFILE.phoneDigits, submittedData)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-semibold text-white accent-gradient-bg hover:opacity-95 transition-opacity"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Send Directly on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={resetAndClose}
                      className="px-5 py-3 rounded-xl text-xs font-semibold text-slate-300 bg-white/[0.06] border border-white/10 hover:text-white transition-colors"
                    >
                      Done
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="pt-6 space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-xs font-medium text-slate-300 mb-1.5"
                      >
                        Name *
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        value={form.name}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, name: e.target.value }))
                        }
                        placeholder="Dr. Rohan Patel"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
                      />
                      {errors.name && (
                        <p role="alert" className="text-xs text-rose-400 mt-1">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block text-xs font-medium text-slate-300 mb-1.5"
                      >
                        Email *
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, email: e.target.value }))
                        }
                        placeholder="name@clinic.com"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
                      />
                      {errors.email && (
                        <p role="alert" className="text-xs text-rose-400 mt-1">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="inquiry-phone"
                        className="block text-xs font-medium text-slate-300 mb-1.5"
                      >
                        Phone / WhatsApp (optional)
                      </label>
                      <input
                        id="inquiry-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, phone: e.target.value }))
                        }
                        placeholder="+91 98765 43210"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
                      />
                      {errors.phone && (
                        <p role="alert" className="text-xs text-rose-400 mt-1">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-service"
                        className="block text-xs font-medium text-slate-300 mb-1.5"
                      >
                        Service Needed *
                      </label>
                      <select
                        id="inquiry-service"
                        value={form.service}
                        onChange={(e) =>
                          setForm((f) => ({
                            ...f,
                            service: e.target.value as InquiryService,
                          }))
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#111320] border border-white/15 text-sm text-white focus:outline-none focus:border-cyan-400"
                      >
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p role="alert" className="text-xs text-rose-400 mt-1">
                          {errors.service}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-budget"
                      className="block text-xs font-medium text-slate-300 mb-1.5"
                    >
                      Estimated Budget *
                    </label>
                    <select
                      id="inquiry-budget"
                      value={form.budget}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, budget: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#111320] border border-white/15 text-sm text-white focus:outline-none focus:border-cyan-400"
                    >
                      {BUDGET_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                      {!BUDGET_OPTIONS.includes(form.budget) && form.budget && (
                        <option value={form.budget}>{form.budget}</option>
                      )}
                    </select>
                    {errors.budget && (
                      <p role="alert" className="text-xs text-rose-400 mt-1">
                        {errors.budget}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="block text-xs font-medium text-slate-300 mb-1.5"
                    >
                      Project Details *
                    </label>
                    <textarea
                      id="inquiry-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, message: e.target.value }))
                      }
                      placeholder="Share your clinic workflow, monthly reel volume, or website launch goals..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 resize-none"
                    />
                    {errors.message && (
                      <p role="alert" className="text-xs text-rose-400 mt-1">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={resetAndClose}
                      className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-semibold text-white accent-gradient-bg hover:opacity-95 disabled:opacity-60 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Sending Brief...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit Inquiry</span>
                          <Send className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
