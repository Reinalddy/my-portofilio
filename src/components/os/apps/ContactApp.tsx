import { useState, type FormEvent } from 'react';
import { PROFILE } from '../../../data/portfolio';

export function ContactApp() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'sent'>('idle');
  const [errorText, setErrorText] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus('error');
      setErrorText('Please fill in your name, email, and message.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setStatus('sent');
    setErrorText('');
  };

  return (
    <div className="space-y-5 p-5 text-[#f4efe6]">
      {/* Direct channels */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-[#2f2b27] bg-[#161513] p-4">
        <div>
          <p className="text-xs text-[#a9a095]">Direct Email</p>
          <p className="font-mono-tech mt-0.5 text-sm text-[#f4efe6]">
            {PROFILE.email}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="min-h-[34px] rounded-md border border-[#3d3833] bg-[#25221f] px-3 py-1.5 text-xs font-medium text-[#f4efe6] hover:border-[#d97742]"
          >
            {copied ? 'Copied' : 'Copy Email'}
          </button>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[34px] items-center rounded-md border border-[#3d3833] bg-[#25221f] px-3 py-1.5 text-xs font-medium text-[#f4efe6] hover:border-[#d97742]"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[34px] items-center rounded-md border border-[#3d3833] bg-[#25221f] px-3 py-1.5 text-xs font-medium text-[#f4efe6] hover:border-[#d97742]"
          >
            LinkedIn
          </a>
        </div>
      </div>

      {/* Message Form */}
      <form onSubmit={handleSubmit} className="space-y-3" noValidate>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="mb-1 block text-xs text-[#c7bfb4]">
              Your Name
            </label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name"
              className="w-full rounded-md border border-[#3a3530] bg-[#141311] px-3 py-2 text-xs text-[#f4efe6] placeholder-[#80786f] focus:border-[#d97742] focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="mb-1 block text-xs text-[#c7bfb4]">
              Email Address
            </label>
            <input
              id="contact-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="email@example.com"
              className="w-full rounded-md border border-[#3a3530] bg-[#141311] px-3 py-2 text-xs text-[#f4efe6] placeholder-[#80786f] focus:border-[#d97742] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label htmlFor="contact-message" className="mb-1 block text-xs text-[#c7bfb4]">
            Message
          </label>
          <textarea
            id="contact-message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write your message here..."
            className="w-full resize-none rounded-md border border-[#3a3530] bg-[#141311] px-3 py-2 text-xs text-[#f4efe6] placeholder-[#80786f] focus:border-[#d97742] focus:outline-none"
          />
        </div>

        {status === 'error' && (
          <p role="alert" className="text-xs text-[#f08a6c]">
            {errorText}
          </p>
        )}
        {status === 'sent' && (
          <p role="status" className="text-xs text-[#89c09b]">
            Opening your mail client with your draft message.
          </p>
        )}

        <button
          type="submit"
          className="min-h-[40px] rounded-md bg-[#d97742] px-4 py-2 text-xs font-semibold text-[#181614] transition-colors hover:bg-[#e58854]"
        >
          Compose Email
        </button>
      </form>
    </div>
  );
}
