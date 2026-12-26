import { wedding } from './config';

/** `id` is what goes in the link; `format` builds the name shown to the guest. */
export const PREFIXES = [
  { id: 'mr', label: 'Mr.', format: (name: string) => `Mr. ${name}` },
  { id: 'mrs', label: 'Mrs.', format: (name: string) => `Mrs. ${name}` },
  { id: 'miss', label: 'Miss', format: (name: string) => `Miss ${name}` },
  { id: 'mr-mrs', label: 'Mr. & Mrs.', format: (name: string) => `Mr. & Mrs. ${name}` },
  { id: 'family', label: 'Family', format: (name: string) => `${name} and Family` },
  // "Dear" adds nothing to the name: every greeting already starts with it.
  { id: 'dear', label: 'Dear', format: (name: string) => name },
];

export const cleanName = (name: string) => name.trim().replace(/\s+/g, ' ');

export const getDisplayName = (prefixId: string | null, name: string) =>
  PREFIXES.find((p) => p.id === prefixId)?.format(name) ?? name;

export const getGreeting = (displayName: string) => `Dear ${displayName}`;

/** Also escapes characters that chat apps tend to cut off the end of a link. */
const encodeName = (name: string) =>
  encodeURIComponent(name).replace(
    /[!'()*]|\.$/g,
    (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase(),
  );

/** {baseURL}/{guestName}, plus ?prefix= when the invitation has a title to show. */
export const buildGuestLink = (baseUrl: string, prefixId: string, name: string) =>
  `${baseUrl}/${encodeName(name)}${prefixId === 'dear' ? '' : `?prefix=${prefixId}`}`;

/** Reads the guest's display name from the current URL; null on the plain home page. */
export const getGuestFromUrl = (): string | null => {
  const segment = window.location.pathname.replace(/^\/+|\/+$/g, '');
  let name = segment;
  try {
    name = decodeURIComponent(segment);
  } catch {
    // Malformed encoding: show the text as it is rather than breaking the page.
  }
  name = cleanName(name);
  if (!name) return null;
  return getDisplayName(new URLSearchParams(window.location.search).get('prefix'), name);
};

export const buildInvitationMessage = (displayName: string, link: string) =>
  `${getGreeting(displayName)} ❤️

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${link}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${wedding.groom} & ${wedding.bride}`;
