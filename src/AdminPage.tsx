import React, { useState } from 'react';
import { Copy, Link as LinkIcon, MessageCircle } from 'lucide-react';
import { Toaster, toast } from 'sonner';
import { wedding } from './config';
import {
  PREFIXES,
  buildGuestLink,
  buildInvitationMessage,
  cleanName,
  getDisplayName,
  getGreeting,
} from './guest';

const fieldClass =
  'w-full px-4 py-3 rounded-lg border border-brand-beige/50 focus:ring-2 focus:ring-brand-beige-deep focus:border-transparent outline-none transition-all bg-white';
const copyButtonClass =
  'flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-full border border-brand-beige-deep text-brand-beige-deep text-sm font-medium hover:bg-brand-beige-deep hover:text-white transition-colors disabled:opacity-40 disabled:pointer-events-none';

export function AdminPage() {
  const [prefix, setPrefix] = useState('mr');
  const [guestName, setGuestName] = useState('');
  const [link, setLink] = useState('');

  const name = cleanName(guestName);
  const displayName = getDisplayName(prefix, name);
  const message = link ? buildInvitationMessage(displayName, link) : '';

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (name) setLink(buildGuestLink(window.location.origin, prefix, name));
  };

  const copy = async (text: string, success: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(success);
    } catch {
      toast.error('Could not copy. Please select the text and copy it manually.');
    }
  };

  return (
    <div className="min-h-screen bg-brand-ivory py-10 px-4 font-sans text-stone-800 flex items-center justify-center">
      <Toaster position="top-center" />
      <main className="w-full max-w-lg bg-white rounded-2xl shadow-[0_8px_30px_rgba(114,47,55,0.12)] border border-brand-beige/20 px-6 py-8 sm:px-8">
        <header className="text-center mb-8">
          <p className="font-display text-4xl text-brand-beige-deep mb-2">
            {wedding.bride} & {wedding.groom}
          </p>
          <h1 className="text-sm text-stone-600">Invitation Link Generator</h1>
        </header>

        <form onSubmit={handleGenerate} className="space-y-5">
          <div>
            <label htmlFor="prefix" className="block text-sm font-medium mb-1">Select Prefix</label>
            <select
              id="prefix"
              value={prefix}
              // Any change makes the generated link out of date, so clear it.
              onChange={(e) => { setPrefix(e.target.value); setLink(''); }}
              className={fieldClass}
            >
              {PREFIXES.map((p) => (
                <option key={p.id} value={p.id}>{p.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="guestName" className="block text-sm font-medium mb-1">Guest Name</label>
            <input
              id="guestName"
              type="text"
              autoComplete="off"
              value={guestName}
              onChange={(e) => { setGuestName(e.target.value); setLink(''); }}
              placeholder="e.g. Sanjaya"
              className={fieldClass}
            />
          </div>

          {name && (
            <p className="text-sm text-stone-600" aria-live="polite">
              Greeting: <strong className="text-brand-beige-deep">{getGreeting(displayName)} ❤️</strong>
            </p>
          )}

          <button
            type="submit"
            disabled={!name}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-brand-beige-deep text-white font-medium hover:bg-brand-mocha transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <LinkIcon className="w-4 h-4" />
            Generate Link
          </button>
        </form>

        {link && (
          <section className="mt-6 space-y-4">
            <div>
              <h2 className="text-sm font-medium mb-1">Generated Link</h2>
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="block break-all rounded-lg bg-brand-ivory border border-brand-beige/20 px-4 py-3 text-sm text-brand-beige underline underline-offset-2"
              >
                {link}
              </a>
            </div>
            <div>
              <h2 className="text-sm font-medium mb-1">Message Preview</h2>
              <p className="whitespace-pre-wrap break-words rounded-lg bg-brand-ivory border border-brand-beige/20 px-4 py-3 text-sm leading-relaxed">
                {message}
              </p>
            </div>
          </section>
        )}

        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <button type="button" disabled={!link} onClick={() => copy(link, 'Link copied!')} className={copyButtonClass}>
            <Copy className="w-4 h-4" />
            Copy Link Only
          </button>
          <button type="button" disabled={!link} onClick={() => copy(message, 'Message copied!')} className={copyButtonClass}>
            <MessageCircle className="w-4 h-4" />
            Copy Full Message
          </button>
        </div>
      </main>
    </div>
  );
}
