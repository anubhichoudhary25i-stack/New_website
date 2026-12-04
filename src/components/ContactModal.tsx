import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Mail, Send, X } from 'lucide-react';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ open, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const studioEmail = 'anubhi@anubhi3d.studio';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(studioEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setName('');
      setEmail('');
      setMessage('');
      onClose();
    }, 1500);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative w-full max-w-lg rounded-[32px] border-2 border-[#D7E2EA]/30 bg-[#0C0C0C] p-6 sm:p-8 text-[#D7E2EA]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close contact dialog"
              className="absolute right-5 top-5 rounded-full p-2 text-[#D7E2EA]/70 hover:bg-[#D7E2EA]/10 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="hero-heading text-3xl sm:text-4xl font-black uppercase tracking-tight mb-2">
              Let&apos;s Talk
            </h3>
            <p className="text-sm sm:text-base font-light text-[#D7E2EA]/75 mb-6">
              Available for 360-degree marketing, social media growth, WhatsApp automation, and performance campaigns.
            </p>

            <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#D7E2EA]/20 bg-white/5 px-4 py-3 mb-6">
              <div className="flex items-center gap-3 min-w-0">
                <Mail className="w-4 h-4 text-[#BBCCD7] shrink-0" />
                <span className="text-sm truncate">{studioEmail}</span>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D7E2EA]/30 px-3 py-1 text-xs uppercase tracking-wider hover:bg-[#D7E2EA]/10 transition-colors shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>

            {sent ? (
              <div className="py-10 text-center">
                <Check className="w-10 h-10 mx-auto mb-3 text-emerald-400" />
                <p className="text-lg font-medium uppercase tracking-wider">
                  Message Received
                </p>
                <p className="text-sm font-light text-[#D7E2EA]/70 mt-1">
                  Anubhi will get back to you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#D7E2EA]/70 mb-1.5">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-[#D7E2EA]/20 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-[#D7E2EA]/40 focus:outline-none focus:border-[#BBCCD7]"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#D7E2EA]/70 mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-[#D7E2EA]/20 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-[#D7E2EA]/40 focus:outline-none focus:border-[#BBCCD7]"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#D7E2EA]/70 mb-1.5">
                    Project Details
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your project..."
                    className="w-full rounded-xl border border-[#D7E2EA]/20 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-[#D7E2EA]/40 focus:outline-none focus:border-[#BBCCD7] resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full py-3 text-sm font-medium uppercase tracking-widest text-white transition-transform active:scale-95"
                  style={{
                    background:
                      'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                    outline: '2px solid #FFFFFF',
                    outlineOffset: '-3px',
                  }}
                >
                  <Send className="w-4 h-4" />
                  Send Inquiry
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
