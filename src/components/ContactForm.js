'use client';

import { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

const WEB3FORMS_KEY = 'f3175226-7228-4669-ad80-8295a3978e55';

export default function ContactForm() {
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [errorMessage, setErrorMessage] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    const form = e.currentTarget;
    const formData = new FormData(form);

    // Honeypot: real people never tick this hidden box, bots usually do
    if (formData.get('botcheck')) {
      setStatus('success');
      form.reset();
      return;
    }

    // Web3Forms access keys are designed to be public. Override via env if you rotate it.
    formData.append('access_key', process.env.NEXT_PUBLIC_WEB3FORMS_KEY || WEB3FORMS_KEY);
    formData.append('subject', 'New message from your portfolio');
    formData.append('from_name', 'Portfolio Contact Form');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
        setErrorMessage(data.message || 'Something went wrong. Please try again.');
      }
    } catch {
      setStatus('error');
      setErrorMessage('Network error. Please check your connection.');
    }
  }

  return (
    <div className="max-w-xl mx-auto text-left bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8">
      {status === 'success' ? (
        <div className="text-center py-8 space-y-3">
          <CheckCircle2 className="w-12 h-12 text-brand-400 mx-auto" />
          <h3 className="text-xl font-bold text-white">Message Sent!</h3>
          <p className="text-slate-400 text-sm">
            Thanks for reaching out, James will get back to you shortly.
          </p>
          <button
            onClick={() => setStatus('idle')}
            className="mt-4 text-xs text-brand-400 underline hover:text-brand-300"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Spam honeypot (Web3Forms botcheck) - hidden from people and screen readers */}
          <input
            type="checkbox"
            name="botcheck"
            className="hidden"
            style={{ display: 'none' }}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />
          <div>
            <label htmlFor="name" className="block text-xs font-mono text-slate-300 mb-2">
              Your Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              placeholder="e.g. Alex Smith"
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-brand-500 transition-colors"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-xs font-mono text-slate-300 mb-2">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              placeholder="alex@example.com"
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-brand-500 transition-colors"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-xs font-mono text-slate-300 mb-2">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              placeholder="Tell me about your project or opportunity..."
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-brand-500 transition-colors resize-none"
            />
          </div>

          {status === 'error' && (
            <div className="flex items-center gap-2 text-xs text-red-400 bg-red-500/10 border border-red-500/20 p-3 rounded-lg">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full inline-flex items-center justify-center gap-2 bg-brand-500 hover:bg-brand-400 disabled:bg-brand-500/50 text-slate-950 font-semibold px-6 py-3 rounded-lg transition-all text-sm"
          >
            {status === 'loading' ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                Send Message
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}